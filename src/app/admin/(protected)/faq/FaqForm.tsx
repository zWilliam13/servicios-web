"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FaqFormState } from "./actions";

type FaqValores = {
  pregunta: string;
  respuesta: string;
  categoria: string | null;
  ordenVisual: number;
  activo: boolean;
};

export function FaqForm({
  action,
  valoresIniciales,
  volverHref,
}: {
  action: (state: FaqFormState, formData: FormData) => Promise<FaqFormState>;
  valoresIniciales?: FaqValores;
  volverHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="pregunta" className="block text-sm font-medium text-neutral-700">
          Pregunta *
        </label>
        <input
          id="pregunta"
          name="pregunta"
          required
          defaultValue={valoresIniciales?.pregunta}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="respuesta" className="block text-sm font-medium text-neutral-700">
          Respuesta *
        </label>
        <textarea
          id="respuesta"
          name="respuesta"
          required
          rows={4}
          defaultValue={valoresIniciales?.respuesta}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="categoria" className="block text-sm font-medium text-neutral-700">
            Categoría (opcional)
          </label>
          <input
            id="categoria"
            name="categoria"
            defaultValue={valoresIniciales?.categoria ?? ""}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="ordenVisual" className="block text-sm font-medium text-neutral-700">
            Orden visual
          </label>
          <input
            id="ordenVisual"
            name="ordenVisual"
            type="number"
            min={0}
            defaultValue={valoresIniciales?.ordenVisual ?? 0}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input
            id="activo"
            name="activo"
            type="checkbox"
            defaultChecked={valoresIniciales?.activo ?? true}
            className="h-4 w-4"
          />
          <label htmlFor="activo" className="text-sm text-neutral-700">
            Visible en el sitio
          </label>
        </div>
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:opacity-50"
        >
          {pending ? "Guardando..." : "Guardar"}
        </button>
        <Link href={volverHref} className="text-sm text-neutral-600 hover:text-neutral-900">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
