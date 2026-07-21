import Link from "next/link";
import { notFound } from "next/navigation";
import { getPaquetePorId } from "@/modules/contenido/queries";
import { PaqueteForm } from "../../PaqueteForm";
import { actualizarPaqueteAction } from "../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditarPaquetePage({ params }: Props) {
  const { id } = await params;
  const paquete = await getPaquetePorId(id);

  if (!paquete) {
    notFound();
  }

  return (
    <div>
      <Link href="/admin/paquetes" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a paquetes
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Editar paquete</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <PaqueteForm
          action={actualizarPaqueteAction.bind(null, paquete.id)}
          valoresIniciales={paquete}
          volverHref="/admin/paquetes"
        />
      </div>
    </div>
  );
}
