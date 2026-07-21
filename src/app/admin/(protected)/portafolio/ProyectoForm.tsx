"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ProyectoFormState } from "./actions";

type ProyectoValores = {
  nombre: string;
  slug: string;
  tipoSolucion: string;
  problemaIdentificado: string;
  solucionDesarrollada: string;
  tecnologias: string[];
  capturas: string[];
  estadoProyecto: string;
  ordenVisual: number;
  activo: boolean;
};

export function ProyectoForm({
  action,
  valoresIniciales,
  volverHref,
}: {
  action: (state: ProyectoFormState, formData: FormData) => Promise<ProyectoFormState>;
  valoresIniciales?: ProyectoValores;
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
            placeholder="ej. tienda-online-panaderia"
            defaultValue={valoresIniciales?.slug}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="tipoSolucion" className="block text-sm font-medium text-neutral-700">
          Tipo de solución *
        </label>
        <input
          id="tipoSolucion"
          name="tipoSolucion"
          required
          defaultValue={valoresIniciales?.tipoSolucion}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="problemaIdentificado" className="block text-sm font-medium text-neutral-700">
          Problema identificado *
        </label>
        <textarea
          id="problemaIdentificado"
          name="problemaIdentificado"
          required
          rows={2}
          defaultValue={valoresIniciales?.problemaIdentificado}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="solucionDesarrollada" className="block text-sm font-medium text-neutral-700">
          Solución desarrollada *
        </label>
        <textarea
          id="solucionDesarrollada"
          name="solucionDesarrollada"
          required
          rows={2}
          defaultValue={valoresIniciales?.solucionDesarrollada}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="tecnologias" className="block text-sm font-medium text-neutral-700">
            Tecnologías (una por línea)
          </label>
          <textarea
            id="tecnologias"
            name="tecnologias"
            rows={3}
            defaultValue={valoresIniciales?.tecnologias.join("\n")}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="capturas" className="block text-sm font-medium text-neutral-700">
            Capturas (una URL por línea, opcional)
          </label>
          <textarea
            id="capturas"
            name="capturas"
            rows={3}
            defaultValue={valoresIniciales?.capturas.join("\n")}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="estadoProyecto" className="block text-sm font-medium text-neutral-700">
            Estado del proyecto
          </label>
          <select
            id="estadoProyecto"
            name="estadoProyecto"
            defaultValue={valoresIniciales?.estadoProyecto ?? "DEMO_INTERNO"}
            className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            <option value="DEMO_INTERNO">Interno / demostrativo</option>
            <option value="EN_PROGRESO">En progreso</option>
            <option value="COMPLETADO">Completado</option>
          </select>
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
