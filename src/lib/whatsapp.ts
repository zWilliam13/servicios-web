export function buildWhatsAppLink(numero: string, mensaje: string) {
  const numeroLimpio = numero.replace(/[^\d]/g, "");
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${numeroLimpio}?text=${texto}`;
}

const MENSAJE_GENERICO = "Hola, quisiera conversar sobre un proyecto para mi negocio.";
const MENSAJE_SERVICIOS = "Hola, quisiera más información sobre sus servicios.";
const MENSAJE_PORTAFOLIO = "Hola, vi su portafolio y quisiera conversar sobre un proyecto.";

type ItemConNombre = { slug: string; nombre: string };

/** Arma un mensaje de WhatsApp contextual según la página en la que está el visitante. */
export function mensajeWhatsAppParaRuta(
  pathname: string,
  servicios: ItemConNombre[] = [],
  portafolio: ItemConNombre[] = []
): string {
  const segmentos = pathname.split("/").filter(Boolean);

  if (segmentos[0] === "servicios" && segmentos[1]) {
    const servicio = servicios.find((item) => item.slug === segmentos[1]);
    if (servicio) {
      return `Hola, quisiera cotizar el servicio de "${servicio.nombre}".`;
    }
    return MENSAJE_SERVICIOS;
  }
  if (segmentos[0] === "servicios") {
    return MENSAJE_SERVICIOS;
  }
  if (segmentos[0] === "paquetes") {
    return "Hola, quisiera más información sobre los paquetes.";
  }
  if (segmentos[0] === "portafolio" && segmentos[1]) {
    const proyecto = portafolio.find((item) => item.slug === segmentos[1]);
    if (proyecto) {
      return `Hola, vi el proyecto "${proyecto.nombre}" en su portafolio y quisiera conversar sobre algo similar.`;
    }
    return MENSAJE_PORTAFOLIO;
  }
  if (segmentos[0] === "portafolio") {
    return MENSAJE_PORTAFOLIO;
  }
  if (segmentos[0] === "como-trabajamos") {
    return "Hola, leí cómo trabajan y quisiera conversar sobre un proyecto.";
  }

  return MENSAJE_GENERICO;
}
