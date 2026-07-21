import "server-only";
import { prisma } from "@/data/prisma";
import type { CotizacionInput } from "@/lib/validation/cotizacion";
import { Prisma } from "@/generated/prisma/client";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

async function generarNumeroSolicitud(
  tx: Prisma.TransactionClient,
  intento: number
): Promise<string> {
  const anio = new Date().getFullYear();
  const prefijo = `COT-${anio}-`;
  const total = await tx.solicitudCotizacion.count({
    where: { numero: { startsWith: prefijo } },
  });
  const correlativo = total + 1 + intento;
  return `${prefijo}${String(correlativo).padStart(4, "0")}`;
}

const MAX_INTENTOS_NUMERO = 5;

export async function crearSolicitudCotizacion(
  datos: Omit<CotizacionInput, "turnstileToken" | "sitioWeb">
) {
  for (let intento = 0; intento < MAX_INTENTOS_NUMERO; intento++) {
    try {
      return await prisma.$transaction(async (tx) => {
        const numero = await generarNumeroSolicitud(tx, intento);

        const solicitud = await tx.solicitudCotizacion.create({
          data: {
            numero,
            nombre: datos.nombre,
            empresa: datos.empresa || null,
            telefono: datos.telefono,
            correo: datos.correo,
            tipoServicio: datos.tipoServicio,
            descripcionNecesidad: datos.descripcionNecesidad,
            presupuestoAprox: datos.presupuestoAprox || null,
            fechaEstimadaInicio: datos.fechaEstimadaInicio || null,
            medioContactoPreferido: datos.medioContactoPreferido || null,
          },
        });

        await tx.historialEstado.create({
          data: {
            solicitudId: solicitud.id,
            estadoAnterior: null,
            estadoNuevo: "NUEVA",
            usuarioAdminId: null,
            comentario: "Solicitud creada desde el formulario público.",
          },
        });

        return solicitud;
      });
    } catch (error) {
      const esConflictoNumero =
        error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!esConflictoNumero || intento === MAX_INTENTOS_NUMERO - 1) {
        throw error;
      }
      // Colisión de número (dos solicitudes casi simultáneas) — reintentar con el siguiente correlativo.
    }
  }

  throw new Error("No se pudo generar un número de solicitud único.");
}

export async function cambiarEstadoSolicitud({
  solicitudId,
  nuevoEstado,
  usuarioAdminId,
  comentario,
}: {
  solicitudId: string;
  nuevoEstado: EstadoSolicitud;
  usuarioAdminId: string;
  comentario?: string;
}) {
  return prisma.$transaction(async (tx) => {
    const actual = await tx.solicitudCotizacion.findUniqueOrThrow({
      where: { id: solicitudId },
    });

    const actualizada = await tx.solicitudCotizacion.update({
      where: { id: solicitudId },
      data: { estado: nuevoEstado },
    });

    await tx.historialEstado.create({
      data: {
        solicitudId,
        estadoAnterior: actual.estado,
        estadoNuevo: nuevoEstado,
        usuarioAdminId,
        comentario: comentario || null,
      },
    });

    return actualizada;
  });
}

export async function agregarNotaSeguimiento({
  solicitudId,
  usuarioAdminId,
  nota,
  fechaSeguimiento,
}: {
  solicitudId: string;
  usuarioAdminId: string;
  nota: string;
  fechaSeguimiento?: Date | null;
}) {
  return prisma.notaSeguimiento.create({
    data: { solicitudId, usuarioAdminId, nota, fechaSeguimiento: fechaSeguimiento ?? null },
  });
}
