import "server-only";
import { prisma } from "@/data/prisma";
import type {
  servicioSchema,
  paqueteSchema,
  faqSchema,
  proyectoPortafolioSchema,
} from "@/lib/validation/contenido";
import type { z } from "zod";

type ServicioInput = z.infer<typeof servicioSchema>;
type PaqueteInput = z.infer<typeof paqueteSchema>;
type FaqInput = z.infer<typeof faqSchema>;
type ProyectoInput = z.infer<typeof proyectoPortafolioSchema>;

function limpiarOpcional(valor: string | undefined) {
  return valor && valor.length > 0 ? valor : null;
}

// --- Servicios ---

export async function crearServicio(datos: ServicioInput) {
  return prisma.servicio.create({
    data: { ...datos, precioReferencial: limpiarOpcional(datos.precioReferencial) },
  });
}

export async function actualizarServicio(id: string, datos: ServicioInput) {
  return prisma.servicio.update({
    where: { id },
    data: { ...datos, precioReferencial: limpiarOpcional(datos.precioReferencial) },
  });
}

export async function toggleActivoServicio(id: string) {
  const actual = await prisma.servicio.findUniqueOrThrow({ where: { id } });
  return prisma.servicio.update({ where: { id }, data: { activo: !actual.activo } });
}

export async function eliminarServicio(id: string) {
  return prisma.servicio.delete({ where: { id } });
}

// --- Paquetes ---

export async function crearPaquete(datos: PaqueteInput) {
  return prisma.paquete.create({
    data: { ...datos, precioReferencial: limpiarOpcional(datos.precioReferencial) },
  });
}

export async function actualizarPaquete(id: string, datos: PaqueteInput) {
  return prisma.paquete.update({
    where: { id },
    data: { ...datos, precioReferencial: limpiarOpcional(datos.precioReferencial) },
  });
}

export async function toggleActivoPaquete(id: string) {
  const actual = await prisma.paquete.findUniqueOrThrow({ where: { id } });
  return prisma.paquete.update({ where: { id }, data: { activo: !actual.activo } });
}

export async function eliminarPaquete(id: string) {
  return prisma.paquete.delete({ where: { id } });
}

// --- FAQ ---

export async function crearFaq(datos: FaqInput) {
  return prisma.preguntaFrecuente.create({
    data: { ...datos, categoria: limpiarOpcional(datos.categoria) },
  });
}

export async function actualizarFaq(id: string, datos: FaqInput) {
  return prisma.preguntaFrecuente.update({
    where: { id },
    data: { ...datos, categoria: limpiarOpcional(datos.categoria) },
  });
}

export async function toggleActivoFaq(id: string) {
  const actual = await prisma.preguntaFrecuente.findUniqueOrThrow({ where: { id } });
  return prisma.preguntaFrecuente.update({ where: { id }, data: { activo: !actual.activo } });
}

export async function eliminarFaq(id: string) {
  return prisma.preguntaFrecuente.delete({ where: { id } });
}

// --- Portafolio ---

export async function crearProyectoPortafolio(datos: ProyectoInput) {
  return prisma.proyectoPortafolio.create({ data: datos });
}

export async function actualizarProyectoPortafolio(id: string, datos: ProyectoInput) {
  return prisma.proyectoPortafolio.update({ where: { id }, data: datos });
}

export async function toggleActivoProyecto(id: string) {
  const actual = await prisma.proyectoPortafolio.findUniqueOrThrow({ where: { id } });
  return prisma.proyectoPortafolio.update({ where: { id }, data: { activo: !actual.activo } });
}

export async function eliminarProyectoPortafolio(id: string) {
  return prisma.proyectoPortafolio.delete({ where: { id } });
}

// --- Configuración del sitio ---

export async function actualizarConfiguracionSitio(valores: Record<string, string>) {
  await Promise.all(
    Object.entries(valores).map(([clave, valor]) =>
      prisma.configuracionSitio.upsert({
        where: { clave },
        update: { valor },
        create: { clave, valor },
      })
    )
  );
}
