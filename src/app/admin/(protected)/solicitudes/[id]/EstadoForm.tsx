"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { actualizarEstadoAction } from "./actions";
import { ETIQUETA_ESTADO, ORDEN_ESTADOS } from "@/lib/estados-solicitud";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

export function EstadoForm({
  solicitudId,
  estadoActual,
}: {
  solicitudId: string;
  estadoActual: EstadoSolicitud;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(actualizarEstadoAction, undefined);
  const [estadoSeleccionado, setEstadoSeleccionado] = useState(estadoActual);
  const [ultimoEstadoActual, setUltimoEstadoActual] = useState(estadoActual);

  // Si el servidor confirma el cambio (revalidatePath), estadoActual llega
  // actualizado como prop — sincronizamos el <select> durante el render (sin
  // efecto) para no perder el mensaje de éxito, que un remount borraría.
  if (estadoActual !== ultimoEstadoActual) {
    setUltimoEstadoActual(estadoActual);
    setEstadoSeleccionado(estadoActual);
  }

  // El payload embebido de la Server Action a veces no deja el <select>
  // sincronizado de inmediato; forzamos un refresh real del árbol de la ruta.
  useEffect(() => {
    if (state?.ok) {
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="solicitudId" value={solicitudId} />

      <div>
        <label htmlFor="estado" className="block text-sm font-medium text-neutral-700">
          Estado
        </label>
        <select
          id="estado"
          name="estado"
          value={estadoSeleccionado}
          onChange={(e) => setEstadoSeleccionado(e.target.value as EstadoSolicitud)}
          className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
        >
          {ORDEN_ESTADOS.map((estado) => (
            <option key={estado} value={estado}>
              {ETIQUETA_ESTADO[estado]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="comentario" className="block text-sm font-medium text-neutral-700">
          Comentario (opcional)
        </label>
        <input
          id="comentario"
          name="comentario"
          placeholder="Ej. Se envió cotización por WhatsApp"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.ok && <p className="text-sm text-teal-700">Estado actualizado.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:opacity-50"
      >
        {pending ? "Guardando..." : "Actualizar estado"}
      </button>
    </form>
  );
}
