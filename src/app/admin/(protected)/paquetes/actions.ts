"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { paqueteSchema } from "@/lib/validation/contenido";
import {
  crearPaquete,
  actualizarPaquete,
  toggleActivoPaquete,
  eliminarPaquete,
} from "@/modules/contenido/service";

export type PaqueteFormState = { error?: string } | undefined;

function datosDesdeFormulario(formData: FormData) {
  return {
    nombre: formData.get("nombre"),
    slug: formData.get("slug"),
    dirigidoA: formData.get("dirigidoA"),
    descripcion: formData.get("descripcion"),
    incluye: formData.get("incluye"),
    precioReferencial: formData.get("precioReferencial"),
    ordenVisual: formData.get("ordenVisual"),
    activo: formData.get("activo") === "on",
  };
}

export async function crearPaqueteAction(
  _prevState: PaqueteFormState,
  formData: FormData
): Promise<PaqueteFormState> {
  await verifyAdminSession();
  const validado = paqueteSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await crearPaquete(validado.data);
  revalidatePath("/admin/paquetes");
  revalidatePath("/paquetes");
  redirect("/admin/paquetes?exito=creado");
}

export async function actualizarPaqueteAction(
  id: string,
  _prevState: PaqueteFormState,
  formData: FormData
): Promise<PaqueteFormState> {
  await verifyAdminSession();
  const validado = paqueteSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await actualizarPaquete(id, validado.data);
  revalidatePath("/admin/paquetes");
  revalidatePath("/paquetes");
  redirect("/admin/paquetes?exito=actualizado");
}

export async function toggleActivoPaqueteAction(id: string) {
  await verifyAdminSession();
  await toggleActivoPaquete(id);
  revalidatePath("/admin/paquetes");
  revalidatePath("/paquetes");
}

export async function eliminarPaqueteAction(id: string) {
  await verifyAdminSession();
  await eliminarPaquete(id);
  revalidatePath("/admin/paquetes");
  revalidatePath("/paquetes");
  redirect("/admin/paquetes?exito=eliminado");
}
