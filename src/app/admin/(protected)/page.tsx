import Link from "next/link";
import {
  countSolicitudesPorEstado,
  listSeguimientosPendientes,
  listSolicitudesRecientes,
} from "@/modules/cotizaciones/queries";
import { COLOR_ESTADO, ETIQUETA_ESTADO, ORDEN_ESTADOS } from "@/lib/estados-solicitud";

export default async function AdminDashboardPage() {
  const [conteos, recientes, seguimientos] = await Promise.all([
    countSolicitudesPorEstado(),
    listSolicitudesRecientes(8),
    listSeguimientosPendientes(),
  ]);

  const totalSolicitudes = Object.values(conteos).reduce((acc, n) => acc + n, 0);
  const solicitudesAbiertas = ORDEN_ESTADOS.filter(
    (estado) => estado !== "FINALIZADA" && estado !== "NO_CONCRETADA"
  ).reduce((acc, estado) => acc + (conteos[estado] ?? 0), 0);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-foreground p-7 text-background shadow-[0_18px_54px_rgba(36,29,23,0.16)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-background/60">Dashboard</p>
            <h1 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight">
              Mantén las solicitudes visibles y los próximos pasos cerca.
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:min-w-80">
            <div className="rounded-3xl bg-background/10 p-4">
              <p className="text-3xl font-semibold">{totalSolicitudes}</p>
              <p className="mt-1 text-xs text-background/60">solicitudes totales</p>
            </div>
            <div className="rounded-3xl bg-background/10 p-4">
              <p className="text-3xl font-semibold">{solicitudesAbiertas}</p>
              <p className="mt-1 text-xs text-background/60">por revisar</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-foreground">Estado de solicitudes</h2>
          <Link href="/admin/solicitudes" className="text-sm font-semibold text-accent hover:underline">
            Ver bandeja →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {ORDEN_ESTADOS.map((estado) => (
            <Link
              key={estado}
              href={`/admin/solicitudes?estado=${estado}`}
              className="group rounded-3xl bg-surface p-5 shadow-[inset_0_0_0_1px_var(--border)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(86,55,29,0.10)] active:translate-y-0"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-3xl font-semibold text-foreground">{conteos[estado] ?? 0}</p>
                <span className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </div>
              <span className={`mt-4 inline-block rounded-xl px-2.5 py-1 text-xs font-semibold ${COLOR_ESTADO[estado]}`}>
                {ETIQUETA_ESTADO[estado]}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {seguimientos.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-foreground">Seguimientos pendientes</h2>
          <div className="mt-4 divide-y divide-border overflow-hidden rounded-3xl bg-surface shadow-[inset_0_0_0_1px_var(--border)]">
            {seguimientos.map((seguimiento) => {
              const vencido =
                seguimiento.fechaSeguimiento !== null && seguimiento.fechaSeguimiento < new Date();
              return (
                <Link
                  key={seguimiento.id}
                  href={`/admin/solicitudes/${seguimiento.solicitud.id}`}
                  className="flex items-center justify-between gap-3 px-5 py-4 text-sm transition hover:bg-background"
                >
                  <span className="text-foreground">
                    {seguimiento.solicitud.nombre}{" "}
                    <span className="text-muted">({seguimiento.solicitud.numero})</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-semibold ${
                      vencido ? "bg-rosa-soft text-rosa-texto" : "bg-background text-muted"
                    }`}
                  >
                    {seguimiento.fechaSeguimiento?.toLocaleDateString("es-PE")}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-foreground">Solicitudes recientes</h2>
          <Link href="/admin/solicitudes" className="text-sm font-semibold text-accent hover:underline">
            Ver todas →
          </Link>
        </div>

        <p className="mt-3 text-xs text-muted sm:hidden">Desliza la tabla hacia la derecha para ver más columnas →</p>
        <div className="mt-4 overflow-x-auto rounded-3xl bg-surface shadow-[inset_0_0_0_1px_var(--border)]">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead className="border-b border-border text-xs text-muted">
              <tr>
                <th className="px-5 py-4 font-semibold">Número</th>
                <th className="px-5 py-4 font-semibold">Nombre</th>
                <th className="px-5 py-4 font-semibold">Servicio</th>
                <th className="px-5 py-4 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody>
              {recientes.map((solicitud) => (
                <tr key={solicitud.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/solicitudes/${solicitud.id}`}
                      className="font-semibold text-foreground hover:text-accent"
                    >
                      {solicitud.numero}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-muted">{solicitud.nombre}</td>
                  <td className="px-5 py-4 text-muted">{solicitud.tipoServicio}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-block rounded-xl px-2.5 py-1 text-xs font-semibold ${COLOR_ESTADO[solicitud.estado]}`}>
                      {ETIQUETA_ESTADO[solicitud.estado]}
                    </span>
                  </td>
                </tr>
              ))}
              {recientes.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center">
                    <p className="font-semibold text-foreground">Todavía no hay solicitudes.</p>
                    <p className="mt-2 text-sm text-muted">Cuando llegue una cotización, aparecerá aquí.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
