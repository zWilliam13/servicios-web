import { describe, it, expect } from "vitest";
import { buildCsv } from "./csv";

type Fila = { nombre: string; nota: string | null };

describe("buildCsv", () => {
  it("genera encabezado y filas separadas por coma", () => {
    const csv = buildCsv<Fila>([{ nombre: "Ana", nota: "Sin novedad" }], [
      { header: "Nombre", value: (f) => f.nombre },
      { header: "Nota", value: (f) => f.nota },
    ]);

    const lineas = csv.split("\r\n");
    expect(lineas[0]).toContain("Nombre,Nota");
    expect(lineas[1]).toBe("Ana,Sin novedad");
  });

  it("escapa celdas que contienen comas envolviéndolas en comillas", () => {
    const csv = buildCsv<Fila>([{ nombre: "Ana", nota: "Pidió catálogo, precios y plazos" }], [
      { header: "Nombre", value: (f) => f.nombre },
      { header: "Nota", value: (f) => f.nota },
    ]);

    expect(csv).toContain('"Pidió catálogo, precios y plazos"');
  });

  it("escapa comillas dobles duplicándolas", () => {
    const csv = buildCsv<Fila>([{ nombre: 'Ana "la jefa"', nota: null }], [
      { header: "Nombre", value: (f) => f.nombre },
    ]);

    expect(csv).toContain('"Ana ""la jefa"""');
  });

  it("convierte valores null/undefined en celdas vacías", () => {
    const csv = buildCsv<Fila>([{ nombre: "Ana", nota: null }], [
      { header: "Nota", value: (f) => f.nota },
    ]);
    const lineas = csv.split("\r\n");
    expect(lineas[1]).toBe("");
  });
});
