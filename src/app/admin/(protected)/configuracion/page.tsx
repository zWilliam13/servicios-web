import { listConfiguracionSitio } from "@/modules/configuracion/queries";
import { ConfiguracionForm } from "./ConfiguracionForm";

export default async function ConfiguracionAdminPage() {
  const filas = await listConfiguracionSitio();
  const valores = Object.fromEntries(filas.map((f) => [f.clave, f.valor]));

  const valoresIniciales = {
    whatsapp_numero: valores.whatsapp_numero ?? "",
    correo_contacto: valores.correo_contacto ?? "",
    correo_notificaciones: valores.correo_notificaciones ?? "",
  };

  return (
    <div>
      <h1 className="text-lg font-semibold text-neutral-900">Configuración del sitio</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Estos datos se muestran en el sitio público y se usan para las notificaciones de nuevas
        solicitudes.
      </p>

      <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-5">
        <ConfiguracionForm valoresIniciales={valoresIniciales} />
      </div>
    </div>
  );
}
