"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { PaqueteFormState } from "./actions";

type PaqueteValores = {
  nombre: string;
  slug: string;
  dirigidoA: string;
  descripcion: string;
  incluye: string[];
  precioReferencial: string | null;
  ordenVisual: number;
  activo: boolean;
};

export function PaqueteForm({
  action,
  valoresIniciales,
  volverHref,
}: {
  action: (state: PaqueteFormState, formData: FormData) => Promise<PaqueteFormState>;
  valoresIniciales?: PaqueteValores;
  volverHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-neutral-700">
            Nombre *
          </label>
          <input
            id="nombre"
            name="nombre"
            required
            defaultValue={valoresIniciales?.nombre}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-neutral-700">
            Slug (para la URL) *
          </label>
          <input
            id="slug"
            name="slug"
            required
            placeholder="ej. plan-crecimiento"
            defaultValue={valoresIniciales?.slug}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="dirigidoA" className="block text-sm font-medium text-neutral-700">
          Dirigido a *
        </label>
        <input
          id="dirigidoA"
          name="dirigidoA"
          required
          defaultValue={valoresIniciales?.dirigidoA}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="descripcion" className="block text-sm font-medium text-neutral-700">
          Descripción *
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          required
          rows={2}
          defaultValue={valoresIniciales?.descripcion}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="incluye" className="block text-sm font-medium text-neutral-700">
          Qué incluye (un punto por línea)
        </label>
        <textarea
          id="incluye"
          name="incluye"
          rows={4}
          defaultValue={valoresIniciales?.incluye.join("\n")}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="precioReferencial" className="block text-sm font-medium text-neutral-700">
            Precio referencial
          </label>
          <input
            id="precioReferencial"
            name="precioReferencial"
            defaultValue={valoresIniciales?.precioReferencial ?? ""}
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
