import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicioPorId } from "@/modules/contenido/queries";
import { ServicioForm } from "../../ServicioForm";
import { actualizarServicioAction } from "../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditarServicioPage({ params }: Props) {
  const { id } = await params;
  const servicio = await getServicioPorId(id);

  if (!servicio) {
    notFound();
  }

  return (
    <div>
      <Link href="/admin/servicios" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a servicios
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Editar servicio</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <ServicioForm
          action={actualizarServicioAction.bind(null, servicio.id)}
          valoresIniciales={servicio}
          volverHref="/admin/servicios"
        />
      </div>
    </div>
  );
}
