import Link from "next/link";
import { listFaqsAdmin } from "@/modules/contenido/queries";
import { toggleActivoFaqAction, eliminarFaqAction } from "./actions";
import { EliminarButton } from "@/components/admin/EliminarButton";
import { ToggleActivoButton } from "@/components/admin/ToggleActivoButton";
import { FlashBanner } from "@/components/admin/FlashBanner";

const MENSAJE_EXITO: Record<string, string> = {
  creado: "Pregunta creada.",
  actualizado: "Pregunta actualizada.",
  eliminado: "Pregunta eliminada.",
};

type Props = {
  searchParams: Promise<{ exito?: string }>;
};

export default async function FaqAdminPage({ searchParams }: Props) {
  const { exito } = await searchParams;
  const faqs = await listFaqsAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-neutral-900">Preguntas frecuentes</h1>
        <Link
          href="/admin/faq/nuevo"
          className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700"
        >
          Nueva pregunta
        </Link>
      </div>

      <FlashBanner mensaje={exito ? MENSAJE_EXITO[exito] : undefined} />

      <p className="mt-4 text-xs text-neutral-600 sm:hidden">
        Desliza la tabla hacia la derecha para ver más columnas →
      </p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-neutral-200 bg-white sm:mt-4">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 text-xs uppercase text-neutral-600">
            <tr>
              <th className="px-4 py-2">Orden</th>
              <th className="px-4 py-2">Pregunta</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((faq) => (
              <tr key={faq.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-2 text-neutral-500">{faq.ordenVisual}</td>
                <td className="px-4 py-2 font-medium text-neutral-900">{faq.pregunta}</td>
                <td className="px-4 py-2">
                  <form action={toggleActivoFaqAction.bind(null, faq.id)}>
                    <ToggleActivoButton
                      className={`cursor-pointer rounded-full px-2 py-0.5 text-xs font-medium transition-colors ${
                        faq.activo
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-neutral-200 text-neutral-500 hover:bg-neutral-300"
                      }`}
                      title={
                        faq.activo
                          ? "Clic para ocultar esta pregunta del sitio público"
                          : "Clic para publicar esta pregunta en el sitio público"
                      }
                      aria-label={
                        faq.activo
                          ? "Clic para ocultar esta pregunta del sitio público"
                          : "Clic para publicar esta pregunta en el sitio público"
                      }
                    >
                      {faq.activo ? "Activo" : "Inactivo"}
                    </ToggleActivoButton>
                  </form>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/faq/${faq.id}/editar`}
                      className="text-sm text-neutral-600 hover:underline"
                    >
                      Editar
                    </Link>
                    <EliminarButton action={eliminarFaqAction.bind(null, faq.id)} />
                  </div>
                </td>
              </tr>
            ))}
            {faqs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-neutral-600">
                  Todavía no hay preguntas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
