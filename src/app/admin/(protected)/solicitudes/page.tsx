import Link from "next/link";
import {
  listSolicitudes,
  listTiposServicioUsados,
  esOrdenSolicitudesValido,
  type OrdenSolicitudes,
} from "@/modules/cotizaciones/queries";
import { ETIQUETA_ESTADO, ORDEN_ESTADOS, COLOR_ESTADO } from "@/lib/estados-solicitud";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

const PAGE_SIZE = 25;

type Props = {
  searchParams: Promise<{
    estado?: string;
    tipoServicio?: string;
    q?: string;
    page?: string;
    orden?: string;
    dir?: string;
  }>;
};

function esEstadoValido(valor: string | undefined): valor is EstadoSolicitud {
  return !!valor && (ORDEN_ESTADOS as string[]).includes(valor);
}

export default async function SolicitudesPage({ searchParams }: Props) {
  const params = await searchParams;
  const estado = esEstadoValido(params.estado) ? params.estado : undefined;
  const tipoServicio = params.tipoServicio || undefined;
  const busqueda = params.q || undefined;
  const page = Math.max(1, Number(params.page) || 1);
  const orden = esOrdenSolicitudesValido(params.orden) ? params.orden : "createdAt";
  const dir = params.dir === "asc" ? "asc" : "desc";

  const [{ solicitudes, total }, tiposServicio] = await Promise.all([
    listSolicitudes({ estado, tipoServicio, busqueda }, { page, pageSize: PAGE_SIZE, orden, dir }),
    listTiposServicioUsados(),
  ]);

  const totalPaginas = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const paramsBase = new URLSearchParams();
  if (estado) paramsBase.set("estado", estado);
  if (tipoServicio) paramsBase.set("tipoServicio", tipoServicio);
  if (busqueda) paramsBase.set("q", busqueda);

  const queryExport = new URLSearchParams(paramsBase);
  queryExport.set("orden", orden);
  queryExport.set("dir", dir);

  function hrefOrdenPor(columna: OrdenSolicitudes) {
    const query = new URLSearchParams(paramsBase);
    const nuevaDir = columna === orden && dir === "asc" ? "desc" : "asc";
    query.set("orden", columna);
    query.set("dir", nuevaDir);
    return `/admin/solicitudes?${query.toString()}`;
  }

  function hrefPagina(n: number) {
    const query = new URLSearchParams(paramsBase);
    query.set("orden", orden);
    query.set("dir", dir);
    query.set("page", String(n));
    return `/admin/solicitudes?${query.toString()}`;
  }

  function indicadorOrden(columna: OrdenSolicitudes) {
    if (columna !== orden) return null;
    return <span aria-hidden="true"> {dir === "asc" ? "↑" : "↓"}</span>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-neutral-900">Solicitudes</h1>
        <a
          href={`/api/solicitudes/export?${queryExport.toString()}`}
          className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
        >
          Exportar CSV
        </a>
      </div>

      <form className="mt-4 flex flex-wrap gap-3" method="get">
        <input
          type="search"
          name="q"
          defaultValue={busqueda}
          placeholder="Buscar por número, nombre, correo..."
          className="w-64 rounded-lg border border-neutral-300 px-3 py-1.5 text-sm focus:border-neutral-500 focus:outline-none"
        />
        <select
          name="estado"
          defaultValue={estado ?? ""}
          className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="">Todos los estados</option>
          {ORDEN_ESTADOS.map((e) => (
            <option key={e} value={e}>
              {ETIQUETA_ESTADO[e]}
            </option>
          ))}
        </select>
        <select
          name="tipoServicio"
          defaultValue={tipoServicio ?? ""}
          className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="">Todos los servicios</option>
          {tiposServicio.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-700"
        >
          Filtrar
        </button>
        {(estado || tipoServicio || busqueda) && (
          <Link
            href="/admin/solicitudes"
            className="flex items-center text-sm text-neutral-500 hover:text-neutral-900"
          >
            Limpiar filtros
          </Link>
        )}
      </form>

      <p className="mt-4 text-xs text-neutral-600 sm:hidden">
        Desliza la tabla hacia la derecha para ver más columnas →
      </p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-neutral-200 bg-white sm:mt-4">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 text-xs uppercase text-neutral-600">
            <tr>
              <th className="px-4 py-2">Número</th>
              <th className="px-4 py-2" aria-sort={orden === "nombre" ? (dir === "asc" ? "ascending" : "descending") : "none"}>
                <Link href={hrefOrdenPor("nombre")} className="hover:text-neutral-900">
                  Nombre
                  {indicadorOrden("nombre")}
                </Link>
              </th>
              <th className="px-4 py-2">Servicio</th>
              <th className="px-4 py-2" aria-sort={orden === "estado" ? (dir === "asc" ? "ascending" : "descending") : "none"}>
                <Link href={hrefOrdenPor("estado")} className="hover:text-neutral-900">
                  Estado
                  {indicadorOrden("estado")}
                </Link>
              </th>
              <th className="px-4 py-2" aria-sort={orden === "createdAt" ? (dir === "asc" ? "ascending" : "descending") : "none"}>
                <Link href={hrefOrdenPor("createdAt")} className="hover:text-neutral-900">
                  Fecha
                  {indicadorOrden("createdAt")}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.map((solicitud) => (
              <tr key={solicitud.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-2">
                  <Link
                    href={`/admin/solicitudes/${solicitud.id}`}
                    className="font-medium text-neutral-900 hover:underline"
                  >
                    {solicitud.numero}
                  </Link>
                </td>
                <td className="px-4 py-2 text-neutral-600">{solicitud.nombre}</td>
                <td className="px-4 py-2 text-neutral-600">{solicitud.tipoServicio}</td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${COLOR_ESTADO[solicitud.estado]}`}
                  >
                    {ETIQUETA_ESTADO[solicitud.estado]}
                  </span>
                </td>
                <td className="px-4 py-2 text-neutral-500">
                  {solicitud.createdAt.toLocaleDateString("es-PE")}
                </td>
              </tr>
            ))}
            {solicitudes.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-neutral-600">
                  No se encontraron solicitudes con estos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPaginas > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <Link
            href={hrefPagina(Math.max(1, page - 1))}
            aria-disabled={page <= 1}
            className={`rounded-lg border border-neutral-300 px-3 py-1.5 ${
              page <= 1 ? "pointer-events-none opacity-40" : "text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            ← Anterior
          </Link>
          <span className="text-neutral-500">
            Página {page} de {totalPaginas}
          </span>
          <Link
            href={hrefPagina(Math.min(totalPaginas, page + 1))}
            aria-disabled={page >= totalPaginas}
            className={`rounded-lg border border-neutral-300 px-3 py-1.5 ${
              page >= totalPaginas ? "pointer-events-none opacity-40" : "text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            Siguiente →
          </Link>
        </div>
      )}
    </div>
  );
}
