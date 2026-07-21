import { describe, it, expect } from "vitest";
import { buildWhatsAppLink, mensajeWhatsAppParaRuta } from "./whatsapp";

describe("buildWhatsAppLink", () => {
  it("arma el link wa.me con el número y el mensaje codificado", () => {
    const link = buildWhatsAppLink("51999999999", "Hola, quisiera cotizar");
    expect(link).toBe("https://wa.me/51999999999?text=Hola%2C%20quisiera%20cotizar");
  });

  it("elimina caracteres no numéricos del número (+, espacios, guiones)", () => {
    const link = buildWhatsAppLink("+51 999-999-999", "Hola");
    expect(link).toBe("https://wa.me/51999999999?text=Hola");
  });
});

describe("mensajeWhatsAppParaRuta", () => {
  const servicios = [{ slug: "landing-page", nombre: "Landing page" }];
  const portafolio = [{ slug: "catalogo-digital-demo", nombre: "Catálogo digital (demo)" }];

  it("usa el mensaje genérico en la home y páginas sin caso especial", () => {
    expect(mensajeWhatsAppParaRuta("/")).toMatch(/proyecto para mi negocio/);
    expect(mensajeWhatsAppParaRuta("/nosotros")).toMatch(/proyecto para mi negocio/);
  });

  it("menciona el servicio específico en /servicios/[slug] usando el nombre real", () => {
    expect(mensajeWhatsAppParaRuta("/servicios/landing-page", servicios)).toBe(
      'Hola, quisiera cotizar el servicio de "Landing page".'
    );
  });

  it("cae al mensaje genérico de servicios si el slug no está en la lista", () => {
    expect(mensajeWhatsAppParaRuta("/servicios/otro-servicio", servicios)).toMatch(
      /información sobre sus servicios/
    );
  });

  it("usa mensaje de lista para /servicios sin slug", () => {
    expect(mensajeWhatsAppParaRuta("/servicios")).toMatch(/información sobre sus servicios/);
  });

  it("menciona el proyecto específico en /portafolio/[slug] usando el nombre real", () => {
    expect(mensajeWhatsAppParaRuta("/portafolio/catalogo-digital-demo", [], portafolio)).toBe(
      'Hola, vi el proyecto "Catálogo digital (demo)" en su portafolio y quisiera conversar sobre algo similar.'
    );
  });

  it("cae al mensaje genérico de portafolio si el slug no está en la lista", () => {
    expect(mensajeWhatsAppParaRuta("/portafolio/otro-proyecto", [], portafolio)).toMatch(
      /vi su portafolio y quisiera conversar sobre un proyecto/
    );
  });

  it("usa mensaje de paquetes en /paquetes", () => {
    expect(mensajeWhatsAppParaRuta("/paquetes")).toMatch(/paquetes/);
  });
});
