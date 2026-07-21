type Columna<T> = { header: string; value: (row: T) => string | number | null | undefined };

function escaparCelda(valor: string | number | null | undefined) {
  const texto = valor === null || valor === undefined ? "" : String(valor);
  if (/[",\n]/.test(texto)) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

export function buildCsv<T>(filas: T[], columnas: Columna<T>[]) {
  const encabezado = columnas.map((c) => escaparCelda(c.header)).join(",");
  const lineas = filas.map((fila) => columnas.map((c) => escaparCelda(c.value(fila))).join(","));
  return ["﻿" + encabezado, ...lineas].join("\r\n");
}
