import Link from "next/link";
import { notFound } from "next/navigation";
import { getSolicitudPorId } from "@/modules/cotizaciones/queries";
import { ETIQUETA_ESTADO, COLOR_ESTADO } from "@/lib/estados-solicitud";
import { EstadoForm } from "./EstadoForm";
import { NotaForm } from "./NotaForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function SolicitudDetallePage({ params }: Props) {
  const { id } = await params;
  const solicitud = await getSolicitudPorId(id);

  if (!solicitud) {
    notFound();
  }

  return (
    <div>
      <Link href="/admin/solicitudes" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Volver a solicitudes
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-neutral-900">{solicitud.numero}</h1>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${COLOR_ESTADO[solicitud.estado]}`}
        >
          {ETIQUETA_ESTADO[solicitud.estado]}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-neutral-900">Datos de contacto</h2>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-neutral-600">Nombre</dt>
                <dd className="text-neutral-800">{solicitud.nombre}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Empresa</dt>
                <dd className="text-neutral-800">{solicitud.empresa ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Teléfono</dt>
                <dd className="text-neutral-800">{solicitud.telefono}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Correo</dt>
                <dd className="text-neutral-800">{solicitud.correo}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Medio de contacto preferido</dt>
                <dd className="text-neutral-800">{solicitud.medioContactoPreferido ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Fecha de solicitud</dt>
                <dd className="text-neutral-800">
                  {solicitud.createdAt.toLocaleString("es-PE")}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-neutral-900">Necesidad</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-neutral-600">Tipo de servicio</dt>
                <dd className="text-neutral-800">{solicitud.tipoServicio}</dd>
              </div>
              <div>
                <dt className="text-neutral-600">Descripción</dt>
                <dd className="whitespace-pre-wrap text-neutral-800">
                  {solicitud.descripcionNecesidad}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-neutral-600">Presupuesto aproximado</dt>
                  <dd className="text-neutral-800">{solicitud.presupuestoAprox ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-neutral-600">Fecha estimada de inicio</dt>
                  <dd className="text-neutral-800">{solicitud.fechaEstimadaInicio ?? "—"}</dd>
                </div>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-neutral-900">Historial de estados</h2>
            <ol className="mt-3 space-y-3">
              {solicitud.historial.map((h) => (
                <li key={h.id} className="border-l-2 border-neutral-200 pl-3 text-sm">
                  <p className="text-neutral-800">
                    {h.estadoAnterior ? `${ETIQUETA_ESTADO[h.estadoAnterior]} → ` : "Creada como "}
                    <span className="font-medium">{ETIQUETA_ESTADO[h.estadoNuevo]}</span>
                  </p>
                  <p className="text-xs text-neutral-600">
                    {h.createdAt.toLocaleString("es-PE")}
                    {h.usuarioAdmin ? ` — ${h.usuarioAdmin.email}` : " — sistema"}
                  </p>
                  {h.comentario && <p className="mt-1 text-neutral-600">{h.comentario}</p>}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-neutral-900">Notas de seguimiento</h2>
            <div className="mt-3">
              <NotaForm solicitudId={solicitud.id} />
            </div>
            <ul className="mt-5 space-y-3">
              {solicitud.notas.map((nota) => (
                <li key={nota.id} className="rounded-lg bg-neutral-50 p-3 text-sm">
                  <p className="text-neutral-800">{nota.nota}</p>
                  <p className="mt-1 text-xs text-neutral-600">
                    {nota.usuarioAdmin.email} · {nota.createdAt.toLocaleString("es-PE")}
                    {nota.fechaSeguimiento &&
                      ` · Seguimiento: ${nota.fechaSeguimiento.toLocaleDateString("es-PE")}`}
                  </p>
                </li>
              ))}
              {solicitud.notas.length === 0 && (
                <p className="text-sm text-neutral-600">Sin notas todavía.</p>
              )}
            </ul>
          </section>
        </div>

        <div>
          <section className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-neutral-900">Cambiar estado</h2>
            <div className="mt-3">
              <EstadoForm solicitudId={solicitud.id} estadoActual={solicitud.estado} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
