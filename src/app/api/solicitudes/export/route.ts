import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/dal";
import { listSolicitudes, esOrdenSolicitudesValido } from "@/modules/cotizaciones/queries";
import { ETIQUETA_ESTADO } from "@/lib/estados-solicitud";
import { buildCsv } from "@/lib/csv";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

export async function GET(request: Request) {
  await verifyAdminSession();

  const { searchParams } = new URL(request.url);
  const estadoParam = searchParams.get("estado");
  const tipoServicio = searchParams.get("tipoServicio") ?? undefined;
  const busqueda = searchParams.get("q") ?? undefined;
  const ordenParam = searchParams.get("orden") ?? undefined;
  const dirParam = searchParams.get("dir") === "asc" ? "asc" : "desc";

  const { solicitudes } = await listSolicitudes(
    {
      estado: (estadoParam as EstadoSolicitud) ?? undefined,
      tipoServicio,
      busqueda,
    },
    {
      orden: esOrdenSolicitudesValido(ordenParam) ? ordenParam : undefined,
      dir: dirParam,
    }
  );

  const csv = buildCsv(solicitudes, [
    { header: "Número", value: (s) => s.numero },
    { header: "Nombre", value: (s) => s.nombre },
    { header: "Empresa", value: (s) => s.empresa },
    { header: "Teléfono", value: (s) => s.telefono },
    { header: "Correo", value: (s) => s.correo },
    { header: "Tipo de servicio", value: (s) => s.tipoServicio },
    { header: "Descripción", value: (s) => s.descripcionNecesidad },
    { header: "Presupuesto aproximado", value: (s) => s.presupuestoAprox },
    { header: "Fecha estimada de inicio", value: (s) => s.fechaEstimadaInicio },
    { header: "Medio de contacto preferido", value: (s) => s.medioContactoPreferido },
    { header: "Estado", value: (s) => ETIQUETA_ESTADO[s.estado] },
    { header: "Fecha de creación", value: (s) => s.createdAt.toISOString() },
  ]);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="solicitudes-${Date.now()}.csv"`,
    },
  });
}
