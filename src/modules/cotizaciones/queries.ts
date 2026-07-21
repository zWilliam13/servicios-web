import "server-only";
import { prisma } from "@/data/prisma";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

export type FiltrosSolicitudes = {
  estado?: EstadoSolicitud;
  tipoServicio?: string;
  busqueda?: string;
};

export type OrdenSolicitudes = "createdAt" | "nombre" | "estado";

const ORDENES_VALIDOS: OrdenSolicitudes[] = ["createdAt", "nombre", "estado"];

export function esOrdenSolicitudesValido(valor: string | undefined): valor is OrdenSolicitudes {
  return !!valor && (ORDENES_VALIDOS as string[]).includes(valor);
}

export type OpcionesListaSolicitudes = {
  page?: number;
  pageSize?: number;
  orden?: OrdenSolicitudes;
  dir?: "asc" | "desc";
};

export async function listSolicitudes(
  filtros: FiltrosSolicitudes = {},
  opciones: OpcionesListaSolicitudes = {}
) {
  const { estado, tipoServicio, busqueda } = filtros;
  const { page = 1, pageSize, orden = "createdAt", dir = "desc" } = opciones;

  const where = {
    ...(estado ? { estado } : {}),
    ...(tipoServicio ? { tipoServicio } : {}),
    ...(busqueda
      ? {
          OR: [
            { numero: { contains: busqueda, mode: "insensitive" as const } },
            { nombre: { contains: busqueda, mode: "insensitive" as const } },
            { correo: { contains: busqueda, mode: "insensitive" as const } },
            { empresa: { contains: busqueda, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [solicitudes, total] = await prisma.$transaction([
    prisma.solicitudCotizacion.findMany({
      where,
      orderBy: { [orden]: dir },
      ...(pageSize ? { take: pageSize, skip: (page - 1) * pageSize } : {}),
    }),
    prisma.solicitudCotizacion.count({ where }),
  ]);

  return { solicitudes, total };
}

export async function getSolicitudPorId(id: string) {
  return prisma.solicitudCotizacion.findUnique({
    where: { id },
    include: {
      historial: { orderBy: { createdAt: "asc" }, include: { usuarioAdmin: true } },
      notas: { orderBy: { createdAt: "desc" }, include: { usuarioAdmin: true } },
    },
  });
}

export async function countSolicitudesPorEstado() {
  const grupos = await prisma.solicitudCotizacion.groupBy({
    by: ["estado"],
    _count: { estado: true },
  });

  return Object.fromEntries(grupos.map((g) => [g.estado, g._count.estado])) as Record<
    EstadoSolicitud,
    number
  >;
}

export async function listSolicitudesRecientes(limite = 5) {
  return prisma.solicitudCotizacion.findMany({
    orderBy: { createdAt: "desc" },
    take: limite,
  });
}

export async function listTiposServicioUsados() {
  const filas = await prisma.solicitudCotizacion.findMany({
    distinct: ["tipoServicio"],
    select: { tipoServicio: true },
    orderBy: { tipoServicio: "asc" },
  });
  return filas.map((f) => f.tipoServicio);
}

const ESTADOS_CERRADOS: EstadoSolicitud[] = ["FINALIZADA", "NO_CONCRETADA"];

export async function listSeguimientosPendientes(diasHaciaAdelante = 7) {
  const limite = new Date();
  limite.setDate(limite.getDate() + diasHaciaAdelante);

  return prisma.notaSeguimiento.findMany({
    where: {
      fechaSeguimiento: { lte: limite },
      solicitud: { estado: { notIn: ESTADOS_CERRADOS } },
    },
    include: {
      solicitud: { select: { id: true, numero: true, nombre: true } },
    },
    orderBy: { fechaSeguimiento: "asc" },
  });
}
