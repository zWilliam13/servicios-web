"use server";

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { configuracionSitioSchema } from "@/lib/validation/contenido";
import { actualizarConfiguracionSitio } from "@/modules/contenido/service";

export type ConfiguracionFormState = { error?: string; ok?: boolean } | undefined;

export async function actualizarConfiguracionAction(
  _prevState: ConfiguracionFormState,
  formData: FormData
): Promise<ConfiguracionFormState> {
  await verifyAdminSession();

  const validado = configuracionSitioSchema.safeParse({
    whatsapp_numero: formData.get("whatsapp_numero"),
    correo_contacto: formData.get("correo_contacto"),
    correo_notificaciones: formData.get("correo_notificaciones"),
  });

  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }

  await actualizarConfiguracionSitio(validado.data);

  revalidatePath("/admin/configuracion");
  revalidatePath("/", "layout");

  return { ok: true };
}
