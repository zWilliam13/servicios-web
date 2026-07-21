import Link from "next/link";
import { PaqueteForm } from "../PaqueteForm";
import { crearPaqueteAction } from "../actions";

export default function NuevoPaquetePage() {
  return (
    <div>
      <Link href="/admin/paquetes" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a paquetes
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Nuevo paquete</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <PaqueteForm action={crearPaqueteAction} volverHref="/admin/paquetes" />
      </div>
    </div>
  );
}
