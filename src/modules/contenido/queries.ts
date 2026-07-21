import "server-only";
import { prisma } from "@/data/prisma";

export async function listServiciosActivos() {
  return prisma.servicio.findMany({
    where: { activo: true },
    orderBy: { ordenVisual: "asc" },
  });
}

export async function getServicioPorSlug(slug: string) {
  return prisma.servicio.findFirst({ where: { slug, activo: true } });
}

export async function listPaquetesActivos() {
  return prisma.paquete.findMany({
    where: { activo: true },
    orderBy: { ordenVisual: "asc" },
  });
}

export async function listFaqsActivas() {
  return prisma.preguntaFrecuente.findMany({
    where: { activo: true },
    orderBy: { ordenVisual: "asc" },
  });
}

export async function listPortafolioActivo() {
  return prisma.proyectoPortafolio.findMany({
    where: { activo: true },
    orderBy: { ordenVisual: "asc" },
  });
}

export async function getProyectoPortafolioPorSlug(slug: string) {
  return prisma.proyectoPortafolio.findFirst({ where: { slug, activo: true } });
}

// --- Consultas de administración (incluyen inactivos) ---

export async function listServiciosAdmin() {
  return prisma.servicio.findMany({ orderBy: { ordenVisual: "asc" } });
}

export async function getServicioPorId(id: string) {
  return prisma.servicio.findUnique({ where: { id } });
}

export async function listPaquetesAdmin() {
  return prisma.paquete.findMany({ orderBy: { ordenVisual: "asc" } });
}

export async function getPaquetePorId(id: string) {
  return prisma.paquete.findUnique({ where: { id } });
}

export async function listFaqsAdmin() {
  return prisma.preguntaFrecuente.findMany({ orderBy: { ordenVisual: "asc" } });
}

export async function getFaqPorId(id: string) {
  return prisma.preguntaFrecuente.findUnique({ where: { id } });
}

export async function listPortafolioAdmin() {
  return prisma.proyectoPortafolio.findMany({ orderBy: { ordenVisual: "asc" } });
}

export async function getProyectoPortafolioPorId(id: string) {
  return prisma.proyectoPortafolio.findUnique({ where: { id } });
}
