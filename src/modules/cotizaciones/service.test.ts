// @vitest-environment node
//
// service.ts importa "server-only", que revienta bajo el entorno jsdom por
// defecto de este proyecto; en Node no hace nada.
import { describe, it, expect, vi, beforeEach } from "vitest";

type FakeSolicitud = {
  id: string;
  numero: string;
  estado: string;
  createdAt: Date;
  updatedAt: Date;
  [key: string]: unknown;
};

const state: { solicitudes: FakeSolicitud[]; historial: Record<string, unknown>[] } = {
  solicitudes: [],
  historial: [],
};
let idCounter = 0;

vi.mock("@/data/prisma", () => {
  const tx = {
    solicitudCotizacion: {
      count: async ({ where }: { where: { numero: { startsWith: string } } }) =>
        state.solicitudes.filter((s) => s.numero.startsWith(where.numero.startsWith)).length,
      create: async ({ data }: { data: Record<string, unknown> }) => {
        const solicitud: FakeSolicitud = {
          id: `sol-${++idCounter}`,
          estado: "NUEVA",
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        } as FakeSolicitud;
        state.solicitudes.push(solicitud);
        return solicitud;
      },
      findUniqueOrThrow: async ({ where }: { where: { id: string } }) => {
        const found = state.solicitudes.find((s) => s.id === where.id);
        if (!found) throw new Error("No encontrado");
        // Copia: Prisma real devuelve una foto del momento, no una referencia
        // viva — si no clonamos, una `update()` posterior "reescribe" este
        // resultado ya leído.
        return { ...found };
      },
      update: async ({ where, data }: { where: { id: string }; data: Record<string, unknown> }) => {
        const found = state.solicitudes.find((s) => s.id === where.id);
        if (!found) throw new Error("No encontrado");
        Object.assign(found, data);
        return found;
      },
    },
    historialEstado: {
      create: async ({ data }: { data: Record<string, unknown> }) => {
        const entry = { id: `hist-${++idCounter}`, createdAt: new Date(), ...data };
        state.historial.push(entry);
        return entry;
      },
    },
  };

  return {
    prisma: {
      $transaction: async (fn: (tx: unknown) => unknown) => fn(tx),
    },
  };
});

const { crearSolicitudCotizacion, cambiarEstadoSolicitud } = await import("./service");

const datosBase = {
  nombre: "Cliente de prueba",
  empresa: "",
  telefono: "999999999",
  correo: "cliente@example.com",
  tipoServicio: "Landing page",
  descripcionNecesidad: "Necesito una landing page para mi negocio.",
  presupuestoAprox: "",
  fechaEstimadaInicio: "",
  medioContactoPreferido: "",
};

describe("crearSolicitudCotizacion", () => {
  beforeEach(() => {
    state.solicitudes = [];
    state.historial = [];
  });

  it("genera un número de solicitud con el formato COT-AAAA-NNNN", async () => {
    const solicitud = await crearSolicitudCotizacion(datosBase);
    expect(solicitud.numero).toMatch(/^COT-\d{4}-0001$/);
  });

  it("genera números correlativos para solicitudes sucesivas", async () => {
    const primera = await crearSolicitudCotizacion(datosBase);
    const segunda = await crearSolicitudCotizacion(datosBase);
    const anio = new Date().getFullYear();
    expect(primera.numero).toBe(`COT-${anio}-0001`);
    expect(segunda.numero).toBe(`COT-${anio}-0002`);
  });

  it("crea un historial inicial con estado NUEVA", async () => {
    const solicitud = await crearSolicitudCotizacion(datosBase);
    const historial = state.historial.filter((h) => h.solicitudId === solicitud.id);
    expect(historial).toHaveLength(1);
    expect(historial[0]).toMatchObject({ estadoAnterior: null, estadoNuevo: "NUEVA" });
  });

  it("guarda los campos opcionales vacíos como null", async () => {
    const solicitud = await crearSolicitudCotizacion(datosBase);
    expect(solicitud.empresa).toBeNull();
    expect(solicitud.presupuestoAprox).toBeNull();
  });
});

describe("cambiarEstadoSolicitud", () => {
  beforeEach(() => {
    state.solicitudes = [];
    state.historial = [];
  });

  it("actualiza el estado y registra el historial con el estado anterior y el nuevo", async () => {
    const solicitud = await crearSolicitudCotizacion(datosBase);

    const actualizada = await cambiarEstadoSolicitud({
      solicitudId: solicitud.id,
      nuevoEstado: "CONTACTADA",
      usuarioAdminId: "admin-1",
      comentario: "Se contactó por WhatsApp.",
    });

    expect(actualizada.estado).toBe("CONTACTADA");

    const historialCambio = state.historial.find(
      (h) => h.solicitudId === solicitud.id && h.estadoNuevo === "CONTACTADA"
    );
    expect(historialCambio).toMatchObject({
      estadoAnterior: "NUEVA",
      estadoNuevo: "CONTACTADA",
      usuarioAdminId: "admin-1",
      comentario: "Se contactó por WhatsApp.",
    });
  });

  it("acumula múltiples cambios de estado en el historial en orden", async () => {
    const solicitud = await crearSolicitudCotizacion(datosBase);

    await cambiarEstadoSolicitud({
      solicitudId: solicitud.id,
      nuevoEstado: "CONTACTADA",
      usuarioAdminId: "admin-1",
    });
    await cambiarEstadoSolicitud({
      solicitudId: solicitud.id,
      nuevoEstado: "EN_EVALUACION",
      usuarioAdminId: "admin-1",
    });

    const historial = state.historial.filter((h) => h.solicitudId === solicitud.id);
    expect(historial.map((h) => h.estadoNuevo)).toEqual(["NUEVA", "CONTACTADA", "EN_EVALUACION"]);
  });
});
