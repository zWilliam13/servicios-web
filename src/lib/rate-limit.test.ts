// @vitest-environment node
//
// El paquete "server-only" (importado por rate-limit.ts) revienta bajo el
// entorno jsdom por defecto de este proyecto; en Node no hace nada.
import { describe, it, expect } from "vitest";
import { checkRateLimit } from "./rate-limit";

describe("checkRateLimit", () => {
  it("permite solicitudes hasta el límite configurado", () => {
    const key = `test-${Math.random()}`;
    const opciones = { limit: 3, windowMs: 60_000 };

    expect(checkRateLimit(key, opciones).allowed).toBe(true);
    expect(checkRateLimit(key, opciones).allowed).toBe(true);
    expect(checkRateLimit(key, opciones).allowed).toBe(true);
  });

  it("bloquea al superar el límite dentro de la misma ventana", () => {
    const key = `test-${Math.random()}`;
    const opciones = { limit: 2, windowMs: 60_000 };

    checkRateLimit(key, opciones);
    checkRateLimit(key, opciones);
    const tercero = checkRateLimit(key, opciones);

    expect(tercero.allowed).toBe(false);
    expect(tercero.remaining).toBe(0);
  });

  it("usa buckets independientes por clave", () => {
    const opciones = { limit: 1, windowMs: 60_000 };
    const claveA = `a-${Math.random()}`;
    const claveB = `b-${Math.random()}`;

    expect(checkRateLimit(claveA, opciones).allowed).toBe(true);
    expect(checkRateLimit(claveB, opciones).allowed).toBe(true);
    expect(checkRateLimit(claveA, opciones).allowed).toBe(false);
  });
});
