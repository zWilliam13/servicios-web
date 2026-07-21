import Link from "next/link";
import { notFound } from "next/navigation";
import { getFaqPorId } from "@/modules/contenido/queries";
import { FaqForm } from "../../FaqForm";
import { actualizarFaqAction } from "../../actions";

type Props = { params: Promise<{ id: string }> };

export default async function EditarFaqPage({ params }: Props) {
  const { id } = await params;
  const faq = await getFaqPorId(id);

  if (!faq) {
    notFound();
  }

  return (
    <div>
      <Link href="/admin/faq" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a preguntas frecuentes
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Editar pregunta</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <FaqForm
          action={actualizarFaqAction.bind(null, faq.id)}
          valoresIniciales={faq}
          volverHref="/admin/faq"
        />
      </div>
    </div>
  );
}
