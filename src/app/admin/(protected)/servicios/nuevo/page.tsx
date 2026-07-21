import Link from "next/link";
import { ServicioForm } from "../ServicioForm";
import { crearServicioAction } from "../actions";

export default function NuevoServicioPage() {
  return (
    <div>
      <Link href="/admin/servicios" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a servicios
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Nuevo servicio</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <ServicioForm action={crearServicioAction} volverHref="/admin/servicios" />
      </div>
    </div>
  );
}
