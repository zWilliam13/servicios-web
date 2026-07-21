"use server";

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { cambiarEstadoSolicitud, agregarNotaSeguimiento } from "@/modules/cotizaciones/service";
import { ORDEN_ESTADOS } from "@/lib/estados-solicitud";
import type { EstadoSolicitud } from "@/generated/prisma/enums";

export type AccionState = { error?: string; ok?: boolean } | undefined;

export async function actualizarEstadoAction(
  _prevState: AccionState,
  formData: FormData
): Promise<AccionState> {
  const session = await verifyAdminSession();

  const solicitudId = String(formData.get("solicitudId") ?? "");
  const nuevoEstado = String(formData.get("estado") ?? "");
  const comentario = String(formData.get("comentario") ?? "");

  if (!solicitudId || !(ORDEN_ESTADOS as string[]).includes(nuevoEstado)) {
    return { error: "Estado inválido." };
  }

  await cambiarEstadoSolicitud({
    solicitudId,
    nuevoEstado: nuevoEstado as EstadoSolicitud,
    usuarioAdminId: session.userId,
    comentario,
  });

  revalidatePath(`/admin/solicitudes/${solicitudId}`);
  revalidatePath("/admin/solicitudes");
  revalidatePath("/admin");

  return { ok: true };
}

export async function agregarNotaAction(
  _prevState: AccionState,
  formData: FormData
): Promise<AccionState> {
  const session = await verifyAdminSession();

  const solicitudId = String(formData.get("solicitudId") ?? "");
  const nota = String(formData.get("nota") ?? "").trim();
  const fechaSeguimientoRaw = String(formData.get("fechaSeguimiento") ?? "");

  if (!solicitudId || nota.length < 2) {
    return { error: "Escribe una nota antes de guardar." };
  }

  await agregarNotaSeguimiento({
    solicitudId,
    usuarioAdminId: session.userId,
    nota,
    fechaSeguimiento: fechaSeguimientoRaw ? new Date(fechaSeguimientoRaw) : null,
  });

  revalidatePath(`/admin/solicitudes/${solicitudId}`);

  return { ok: true };
}
