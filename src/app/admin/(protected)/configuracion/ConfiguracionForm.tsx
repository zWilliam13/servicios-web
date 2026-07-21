"use client";

import { useActionState } from "react";
import { actualizarConfiguracionAction } from "./actions";

export function ConfiguracionForm({
  valoresIniciales,
}: {
  valoresIniciales: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState(actualizarConfiguracionAction, undefined);

  return (
    <form action={formAction} className="max-w-lg space-y-4">
      <div>
        <label htmlFor="whatsapp_numero" className="block text-sm font-medium text-neutral-700">
          Número de WhatsApp
        </label>
        <input
          id="whatsapp_numero"
          name="whatsapp_numero"
          placeholder="51999999999 (con código de país, sin + ni espacios)"
          defaultValue={valoresIniciales.whatsapp_numero}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="correo_contacto" className="block text-sm font-medium text-neutral-700">
          Correo de contacto (visible en el sitio)
        </label>
        <input
          id="correo_contacto"
          name="correo_contacto"
          type="email"
          defaultValue={valoresIniciales.correo_contacto}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="correo_notificaciones" className="block text-sm font-medium text-neutral-700">
          Correo que recibe notificaciones de nuevas solicitudes
        </label>
        <input
          id="correo_notificaciones"
          name="correo_notificaciones"
          type="email"
          defaultValue={valoresIniciales.correo_notificaciones}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.ok && <p className="text-sm text-teal-700">Configuración guardada.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:opacity-50"
      >
        {pending ? "Guardando..." : "Guardar cambios"}
      </button>
    </form>
  );
}
