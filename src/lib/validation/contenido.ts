import { z } from "zod";

function listaDesdeTexto(texto: string) {
  return texto
    .split("\n")
    .map((linea) => linea.trim())
    .filter(Boolean);
}

const slugSchema = z
  .string()
  .trim()
  .min(2, "El slug es muy corto.")
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Usa solo minúsculas, números y guiones.");

export const servicioSchema = z.object({
  nombre: z.string().trim().min(2).max(150),
  slug: slugSchema,
  descripcion: z.string().trim().min(5).max(2000),
  problemaResuelve: z.string().trim().min(5).max(2000),
  incluye: z.string().trim().transform(listaDesdeTexto),
  precioReferencial: z.string().trim().max(100).optional().or(z.literal("")),
  ordenVisual: z.coerce.number().int().min(0).default(0),
  activo: z.coerce.boolean().default(true),
});

export const paqueteSchema = z.object({
  nombre: z.string().trim().min(2).max(150),
  slug: slugSchema,
  dirigidoA: z.string().trim().min(5).max(300),
  descripcion: z.string().trim().min(5).max(2000),
  incluye: z.string().trim().transform(listaDesdeTexto),
  precioReferencial: z.string().trim().max(100).optional().or(z.literal("")),
  ordenVisual: z.coerce.number().int().min(0).default(0),
  activo: z.coerce.boolean().default(true),
});

export const faqSchema = z.object({
  pregunta: z.string().trim().min(5).max(300),
  respuesta: z.string().trim().min(5).max(2000),
  categoria: z.string().trim().max(100).optional().or(z.literal("")),
  ordenVisual: z.coerce.number().int().min(0).default(0),
  activo: z.coerce.boolean().default(true),
});

export const proyectoPortafolioSchema = z.object({
  nombre: z.string().trim().min(2).max(150),
  slug: slugSchema,
  tipoSolucion: z.string().trim().min(2).max(200),
  problemaIdentificado: z.string().trim().min(5).max(2000),
  solucionDesarrollada: z.string().trim().min(5).max(2000),
  tecnologias: z.string().trim().transform(listaDesdeTexto),
  capturas: z.string().trim().transform(listaDesdeTexto),
  estadoProyecto: z.enum(["DEMO_INTERNO", "EN_PROGRESO", "COMPLETADO"]),
  ordenVisual: z.coerce.number().int().min(0).default(0),
  activo: z.coerce.boolean().default(true),
});

export const configuracionSitioSchema = z.object({
  whatsapp_numero: z.string().trim().min(6).max(20),
  correo_contacto: z.string().trim().email(),
  correo_notificaciones: z.string().trim().email(),
});
