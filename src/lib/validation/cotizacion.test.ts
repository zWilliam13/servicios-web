import { describe, it, expect } from "vitest";
import { cotizacionSchema } from "./cotizacion";

const datosValidos = {
  nombre: "María Test",
  empresa: "Bodega María",
  telefono: "987654321",
  correo: "maria@example.com",
  tipoServicio: "Landing page",
  descripcionNecesidad: "Necesito una landing page para mi bodega.",
  presupuestoAprox: "Menos de S/ 500",
  fechaEstimadaInicio: "Lo antes posible",
  medioContactoPreferido: "WhatsApp",
  turnstileToken: "token-valido",
  sitioWeb: "",
};

describe("cotizacionSchema", () => {
  it("acepta datos válidos completos", () => {
    const resultado = cotizacionSchema.safeParse(datosValidos);
    expect(resultado.success).toBe(true);
  });

  it("acepta campos opcionales vacíos", () => {
    const resultado = cotizacionSchema.safeParse({
      ...datosValidos,
      empresa: "",
      presupuestoAprox: "",
      fechaEstimadaInicio: "",
      medioContactoPreferido: "",
    });
    expect(resultado.success).toBe(true);
  });

  it("rechaza sin nombre", () => {
    const resultado = cotizacionSchema.safeParse({ ...datosValidos, nombre: "" });
    expect(resultado.success).toBe(false);
  });

  it("rechaza correo inválido", () => {
    const resultado = cotizacionSchema.safeParse({ ...datosValidos, correo: "no-es-un-correo" });
    expect(resultado.success).toBe(false);
  });

  it("rechaza descripción demasiado corta", () => {
    const resultado = cotizacionSchema.safeParse({ ...datosValidos, descripcionNecesidad: "hola" });
    expect(resultado.success).toBe(false);
  });

  it("rechaza sin token de captcha", () => {
    const resultado = cotizacionSchema.safeParse({ ...datosValidos, turnstileToken: "" });
    expect(resultado.success).toBe(false);
  });

  it("permite parsear el honeypot con contenido (la decisión de bloquear es del route handler)", () => {
    const resultado = cotizacionSchema.safeParse({ ...datosValidos, sitioWeb: "http://spam.com" });
    expect(resultado.success).toBe(true);
    if (resultado.success) {
      expect(resultado.data.sitioWeb).toBe("http://spam.com");
    }
  });
});
