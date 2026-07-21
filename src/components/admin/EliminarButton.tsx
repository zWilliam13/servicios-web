"use client";

import { useState, useTransition } from "react";

export function EliminarButton({
  action,
}: {
  action: () => Promise<void>;
}) {
  const [confirmando, setConfirmando] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirmando) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-neutral-600">¿Seguro?</span>
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => action())}
          className="font-medium text-red-600 hover:underline disabled:opacity-50"
        >
          {isPending ? "Eliminando…" : "Confirmar"}
        </button>
        <button
          type="button"
          onClick={() => setConfirmando(false)}
          className="text-neutral-500 hover:text-neutral-900"
        >
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirmando(true)}
      className="text-sm text-red-600 hover:underline"
    >
      Eliminar
    </button>
  );
}
