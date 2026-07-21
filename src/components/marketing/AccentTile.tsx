const VARIANTES = [
  { fondo: "bg-terracota-soft", punto: "bg-terracota", texto: "text-terracota-texto" },
  { fondo: "bg-mostaza-soft", punto: "bg-mostaza", texto: "text-mostaza-texto" },
  { fondo: "bg-salvia-soft", punto: "bg-salvia", texto: "text-salvia-texto" },
  { fondo: "bg-rosa-soft", punto: "bg-rosa", texto: "text-rosa-texto" },
];

export function AccentTile({
  index = 0,
  numero,
  onColor = false,
  className = "",
}: {
  index?: number;
  /** Si se pasa (ej. un paso de un proceso), se muestra el número en vez del punto decorativo. */
  numero?: number;
  /** Si el tile va sobre una tarjeta ya coloreada con la misma variante, usa el fondo base para que no desaparezca. */
  onColor?: boolean;
  className?: string;
}) {
  const variante = VARIANTES[index % VARIANTES.length];

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
        onColor ? "bg-background" : variante.fondo
      } ${className}`}
      aria-hidden="true"
    >
      {numero !== undefined ? (
        <span className={`text-sm font-semibold ${variante.texto}`}>
          {String(numero).padStart(2, "0")}
        </span>
      ) : (
        <span className={`h-3 w-3 rounded-full ${variante.punto}`} />
      )}
    </div>
  );
}
