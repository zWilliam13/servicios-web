import "server-only";
import nodemailer from "nodemailer";
import { logError, logInfo } from "@/lib/logger";
import type { SolicitudCotizacion } from "@/generated/prisma/client";

function getTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

export async function enviarNotificacionNuevaSolicitud(
  solicitud: SolicitudCotizacion,
  correoNotificaciones: string
) {
  try {
    const transporte = getTransport();
    await transporte.sendMail({
      from: process.env.SMTP_FROM,
      to: correoNotificaciones,
      subject: `Nueva solicitud de cotización — ${solicitud.numero}`,
      text: [
        `Número de solicitud: ${solicitud.numero}`,
        `Nombre: ${solicitud.nombre}`,
        `Empresa: ${solicitud.empresa ?? "—"}`,
        `Teléfono: ${solicitud.telefono}`,
        `Correo: ${solicitud.correo}`,
        `Tipo de servicio: ${solicitud.tipoServicio}`,
        `Presupuesto aproximado: ${solicitud.presupuestoAprox ?? "—"}`,
        `Fecha estimada de inicio: ${solicitud.fechaEstimadaInicio ?? "—"}`,
        `Medio de contacto preferido: ${solicitud.medioContactoPreferido ?? "—"}`,
        "",
        "Descripción de la necesidad:",
        solicitud.descripcionNecesidad,
      ].join("\n"),
    });
    logInfo("notificacion_email_enviada", { numero: solicitud.numero });
  } catch (error) {
    // No se relanza el error: la solicitud ya quedó guardada en base de datos,
    // no queremos perder el lead solo porque falló el envío del correo.
    logError("notificacion_email_fallida", error, { numero: solicitud.numero });
  }
}
