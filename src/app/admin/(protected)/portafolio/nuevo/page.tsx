import Link from "next/link";
import { ProyectoForm } from "../ProyectoForm";
import { crearProyectoAction } from "../actions";

export default function NuevoProyectoPage() {
  return (
    <div>
      <Link href="/admin/portafolio" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a portafolio
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Nuevo proyecto</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <ProyectoForm action={crearProyectoAction} volverHref="/admin/portafolio" />
      </div>
    </div>
  );
}
