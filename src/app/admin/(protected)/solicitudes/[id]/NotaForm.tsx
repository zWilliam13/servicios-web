"use client";

import { useActionState, useRef, useEffect } from "react";
import { agregarNotaAction } from "./actions";

export function NotaForm({ solicitudId }: { solicitudId: string }) {
  const [state, formAction, pending] = useActionState(agregarNotaAction, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      <input type="hidden" name="solicitudId" value={solicitudId} />

      <div>
        <label htmlFor="nota" className="block text-sm font-medium text-neutral-700">
          Nueva nota
        </label>
        <textarea
          id="nota"
          name="nota"
          rows={3}
          required
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="fechaSeguimiento" className="block text-sm font-medium text-neutral-700">
          Fecha de seguimiento (opcional)
        </label>
        <input
          id="fechaSeguimiento"
          name="fechaSeguimiento"
          type="date"
          className="mt-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.ok && <p className="text-sm text-teal-700">Nota agregada.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-50"
      >
        {pending ? "Guardando..." : "Agregar nota"}
      </button>
    </form>
  );
}
