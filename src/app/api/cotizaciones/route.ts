import { NextResponse, after } from "next/server";
import { cotizacionSchema } from "@/lib/validation/cotizacion";
import { verifyTurnstileToken } from "@/lib/captcha";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { crearSolicitudCotizacion } from "@/modules/cotizaciones/service";
import { getConfiguracionValor } from "@/modules/configuracion/queries";
import { enviarNotificacionNuevaSolicitud } from "@/lib/email";
import { logError, logInfo, logWarn } from "@/lib/logger";

const COTIZACION_RATE_LIMIT = { limit: 5, windowMs: 15 * 60 * 1000 };

export async function POST(request: Request) {
  const ip = await getClientIp();

  const rateLimit = checkRateLimit(`cotizacion:${ip}`, COTIZACION_RATE_LIMIT);
  if (!rateLimit.allowed) {
    logWarn("cotizacion_rate_limited", { ip });
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Intenta de nuevo en unos minutos." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const validated = cotizacionSchema.safeParse(body);
  if (!validated.success) {
    return NextResponse.json(
      { error: "Revisa los datos del formulario.", detalles: validated.error.flatten() },
      { status: 400 }
    );
  }

  const { turnstileToken, sitioWeb, ...datos } = validated.data;

  // Honeypot: si el campo oculto viene con contenido, es un bot. Respondemos
  // como si todo hubiera ido bien para no delatar la trampa.
  if (sitioWeb) {
    logWarn("cotizacion_honeypot_activado", { ip });
    return NextResponse.json({ numero: "COT-0000-0000" }, { status: 201 });
  }

  const captchaValido = await verifyTurnstileToken(turnstileToken, ip);
  if (!captchaValido) {
    logWarn("cotizacion_captcha_invalido", { ip });
    return NextResponse.json(
      { error: "No pudimos verificar que no eres un robot. Intenta de nuevo." },
      { status: 400 }
    );
  }

  try {
    const solicitud = await crearSolicitudCotizacion(datos);
    logInfo("cotizacion_creada", { ip, numero: solicitud.numero });

    // El correo se envía después de responder al visitante: no debe hacerle
    // esperar, y si falla no debe afectar la solicitud ya guardada.
    after(async () => {
      const correoNotificaciones = await getConfiguracionValor(
        "correo_notificaciones",
        "contacto@example.com"
      );
      await enviarNotificacionNuevaSolicitud(solicitud, correoNotificaciones);
    });

    return NextResponse.json({ numero: solicitud.numero }, { status: 201 });
  } catch (error) {
    logError("cotizacion_error", error, { ip });
    return NextResponse.json(
      { error: "No pudimos guardar tu solicitud. Intenta de nuevo en unos minutos." },
      { status: 500 }
    );
  }
}
