// Stub de "server-only" para pruebas con Vitest.
//
// El paquete real usa la condición de exports "react-server" (que resuelven
// Next.js/webpack) para servir un archivo vacío; Vitest no resuelve esa
// condición y cae al `index.js` real, que lanza un error siempre. Este alias
// reemplaza el paquete por un no-op solo dentro de las pruebas.
export {};
