import { describe, it, expect } from "vitest";
import { servicioSchema, proyectoPortafolioSchema } from "./contenido";

describe("servicioSchema", () => {
  const base = {
    nombre: "Landing page",
    slug: "landing-page",
    descripcion: "Una página enfocada en un objetivo.",
    problemaResuelve: "No tener dónde dirigir a un cliente interesado.",
    incluye: "Diseño a medida\nFormulario de contacto\n\nBotón de WhatsApp",
    precioReferencial: "Desde S/ 350",
    ordenVisual: "2",
    activo: "on",
  };

  it("convierte el textarea de 'incluye' en un arreglo, ignorando líneas vacías", () => {
    const resultado = servicioSchema.parse(base);
    expect(resultado.incluye).toEqual([
      "Diseño a medida",
      "Formulario de contacto",
      "Botón de WhatsApp",
    ]);
  });

  it("rechaza un slug con mayúsculas o espacios", () => {
    const resultado = servicioSchema.safeParse({ ...base, slug: "Landing Page" });
    expect(resultado.success).toBe(false);
  });

  it("acepta un slug válido con guiones", () => {
    const resultado = servicioSchema.safeParse({ ...base, slug: "landing-page-2" });
    expect(resultado.success).toBe(true);
  });

  it("coacciona el booleano 'activo' que ya arma actions.ts (formData.get('activo') === 'on')", () => {
    // El Server Action nunca envía la cadena "on" al schema: ya la convierte
    // a booleano antes. El schema solo necesita aceptar `true`/`false` reales.
    expect(servicioSchema.parse({ ...base, activo: true }).activo).toBe(true);
    expect(servicioSchema.parse({ ...base, activo: false }).activo).toBe(false);
  });
});

describe("proyectoPortafolioSchema", () => {
  it("rechaza un estadoProyecto fuera del enum permitido", () => {
    const resultado = proyectoPortafolioSchema.safeParse({
      nombre: "Proyecto X",
      slug: "proyecto-x",
      tipoSolucion: "Panel administrativo",
      problemaIdentificado: "Problema de ejemplo.",
      solucionDesarrollada: "Solución de ejemplo.",
      tecnologias: "Next.js",
      capturas: "",
      estadoProyecto: "NO_EXISTE",
      ordenVisual: "0",
      activo: "on",
    });
    expect(resultado.success).toBe(false);
  });
});
