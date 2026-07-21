import Link from "next/link";
import { listPortafolioAdmin } from "@/modules/contenido/queries";
import { toggleActivoProyectoAction, eliminarProyectoAction } from "./actions";
import { EliminarButton } from "@/components/admin/EliminarButton";
import { ToggleActivoButton } from "@/components/admin/ToggleActivoButton";
import { FlashBanner } from "@/components/admin/FlashBanner";

const MENSAJE_EXITO: Record<string, string> = {
  creado: "Proyecto creado.",
  actualizado: "Proyecto actualizado.",
  eliminado: "Proyecto eliminado.",
};

type Props = {
  searchParams: Promise<{ exito?: string }>;
};

export default async function PortafolioAdminPage({ searchParams }: Props) {
  const { exito } = await searchParams;
  const proyectos = await listPortafolioAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-neutral-900">Portafolio</h1>
        <Link
          href="/admin/portafolio/nuevo"
          className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700"
        >
          Nuevo proyecto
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
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Tipo</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {proyectos.map((proyecto) => (
              <tr key={proyecto.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-2 text-neutral-500">{proyecto.ordenVisual}</td>
                <td className="px-4 py-2 font-medium text-neutral-900">{proyecto.nombre}</td>
                <td className="px-4 py-2 text-neutral-600">{proyecto.tipoSolucion}</td>
                <td className="px-4 py-2">
                  <form action={toggleActivoProyectoAction.bind(null, proyecto.id)}>
                    <ToggleActivoButton
                      className={`cursor-pointer rounded-full px-2 py-0.5 text-xs font-medium transition-colors ${
                        proyecto.activo
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-neutral-200 text-neutral-500 hover:bg-neutral-300"
                      }`}
                      title={
                        proyecto.activo
                          ? "Clic para ocultar este proyecto del sitio público"
                          : "Clic para publicar este proyecto en el sitio público"
                      }
                      aria-label={
                        proyecto.activo
                          ? "Clic para ocultar este proyecto del sitio público"
                          : "Clic para publicar este proyecto en el sitio público"
                      }
                    >
                      {proyecto.activo ? "Activo" : "Inactivo"}
                    </ToggleActivoButton>
                  </form>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/portafolio/${proyecto.id}/editar`}
                      className="text-sm text-neutral-600 hover:underline"
                    >
                      Editar
                    </Link>
                    <EliminarButton action={eliminarProyectoAction.bind(null, proyecto.id)} />
                  </div>
                </td>
              </tr>
            ))}
            {proyectos.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-neutral-600">
                  Todavía no hay proyectos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
