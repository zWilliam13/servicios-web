import { z } from "zod";

export const PRESUPUESTO_OPCIONES = [
  "Menos de S/ 500",
  "Entre S/ 500 y S/ 1,500",
  "Entre S/ 1,500 y S/ 4,000",
  "Más de S/ 4,000",
  "Prefiero conversarlo",
] as const;

export const FECHA_INICIO_OPCIONES = [
  "Lo antes posible",
  "En las próximas semanas",
  "En 1 a 3 meses",
  "Todavía no tengo fecha",
] as const;

export const MEDIO_CONTACTO_OPCIONES = ["WhatsApp", "Correo electrónico", "Llamada telefónica"] as const;

export const MINIMOS = {
  nombre: 2,
  telefono: 6,
  descripcionNecesidad: 10,
};

export const cotizacionSchema = z.object({
  nombre: z.string().trim().min(MINIMOS.nombre, "Cuéntanos tu nombre.").max(150),
  empresa: z.string().trim().max(150).optional().or(z.literal("")),
  telefono: z.string().trim().min(MINIMOS.telefono, "Ingresa un teléfono de contacto.").max(30),
  correo: z.string().trim().min(1, "Ingresa tu correo.").email("Correo inválido."),
  tipoServicio: z.string().trim().min(2, "Selecciona qué tipo de servicio buscas."),
  descripcionNecesidad: z
    .string()
    .trim()
    .min(MINIMOS.descripcionNecesidad, "Cuéntanos un poco más sobre lo que necesitas.")
    .max(4000),
  presupuestoAprox: z.string().trim().max(100).optional().or(z.literal("")),
  fechaEstimadaInicio: z.string().trim().max(100).optional().or(z.literal("")),
  medioContactoPreferido: z.string().trim().max(50).optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Confirma que no eres un robot."),
  // Honeypot: campo oculto que un humano nunca completa. No se valida el
  // contenido aquí — el route handler decide qué hacer si llega con texto.
  sitioWeb: z.string().max(500).optional().or(z.literal("")),
});

export type CotizacionInput = z.infer<typeof cotizacionSchema>;
