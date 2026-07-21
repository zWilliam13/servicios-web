import Link from "next/link";
import { FaqForm } from "../FaqForm";
import { crearFaqAction } from "../actions";

export default function NuevaFaqPage() {
  return (
    <div>
      <Link href="/admin/faq" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a preguntas frecuentes
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-neutral-900">Nueva pregunta</h1>

      <div className="mt-4 max-w-2xl rounded-xl border border-neutral-200 bg-white p-5">
        <FaqForm action={crearFaqAction} volverHref="/admin/faq" />
      </div>
    </div>
  );
}
