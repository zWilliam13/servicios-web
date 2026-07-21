import { EstadoSolicitud } from "@/generated/prisma/enums";

export const ORDEN_ESTADOS: EstadoSolicitud[] = [
  EstadoSolicitud.NUEVA,
  EstadoSolicitud.CONTACTADA,
  EstadoSolicitud.EN_EVALUACION,
  EstadoSolicitud.COTIZACION_ENVIADA,
  EstadoSolicitud.EN_NEGOCIACION,
  EstadoSolicitud.APROBADA,
  EstadoSolicitud.EN_DESARROLLO,
  EstadoSolicitud.FINALIZADA,
  EstadoSolicitud.NO_CONCRETADA,
];

export const ETIQUETA_ESTADO: Record<EstadoSolicitud, string> = {
  NUEVA: "Nueva",
  CONTACTADA: "Contactada",
  EN_EVALUACION: "En evaluación",
  COTIZACION_ENVIADA: "Cotización enviada",
  EN_NEGOCIACION: "En negociación",
  APROBADA: "Aprobada",
  EN_DESARROLLO: "En desarrollo",
  FINALIZADA: "Finalizada",
  NO_CONCRETADA: "No concretada",
};

export const COLOR_ESTADO: Record<EstadoSolicitud, string> = {
  NUEVA: "bg-blue-100 text-blue-700",
  CONTACTADA: "bg-indigo-100 text-indigo-700",
  EN_EVALUACION: "bg-amber-100 text-amber-700",
  COTIZACION_ENVIADA: "bg-purple-100 text-purple-700",
  EN_NEGOCIACION: "bg-orange-100 text-orange-700",
  APROBADA: "bg-teal-100 text-teal-700",
  EN_DESARROLLO: "bg-cyan-100 text-cyan-700",
  FINALIZADA: "bg-green-100 text-green-700",
  NO_CONCRETADA: "bg-stone-200 text-stone-600",
};
