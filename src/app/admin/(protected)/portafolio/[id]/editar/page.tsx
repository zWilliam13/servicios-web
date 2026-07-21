import Link from "next/link";
import { notFound } from "next/navigation";
import { getProyectoPortafolioPorId } from "@/modules/contenido/queries";
import { ProyectoForm } from "../../ProyectoForm";
import { actualizarProyectoAction } from "../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditarProyectoPage({ params }: Props) {
  const { id } = await params;
  const proyecto = await getProyectoPortafolioPorId(id);

  if (!proyecto) {
    notFound();
  }

  return (
    <div>
      <Link href="/admin/portafolio" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a portafolio
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Editar proyecto</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <ProyectoForm
          action={actualizarProyectoAction.bind(null, proyecto.id)}
          valoresIniciales={proyecto}
          volverHref="/admin/portafolio"
        />
      </div>
    </div>
  );
}
