"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { servicioSchema } from "@/lib/validation/contenido";
import {
  crearServicio,
  actualizarServicio,
  toggleActivoServicio,
  eliminarServicio,
} from "@/modules/contenido/service";

export type ServicioFormState = { error?: string } | undefined;

function datosDesdeFormulario(formData: FormData) {
  return {
    nombre: formData.get("nombre"),
    slug: formData.get("slug"),
    descripcion: formData.get("descripcion"),
    problemaResuelve: formData.get("problemaResuelve"),
    incluye: formData.get("incluye"),
    precioReferencial: formData.get("precioReferencial"),
    ordenVisual: formData.get("ordenVisual"),
    activo: formData.get("activo") === "on",
  };
}

export async function crearServicioAction(
  _prevState: ServicioFormState,
  formData: FormData
): Promise<ServicioFormState> {
  await verifyAdminSession();

  const validado = servicioSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }

  await crearServicio(validado.data);
  revalidatePath("/admin/servicios");
  revalidatePath("/servicios");
  redirect("/admin/servicios?exito=creado");
}

export async function actualizarServicioAction(
  id: string,
  _prevState: ServicioFormState,
  formData: FormData
): Promise<ServicioFormState> {
  await verifyAdminSession();

  const validado = servicioSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }

  await actualizarServicio(id, validado.data);
  revalidatePath("/admin/servicios");
  revalidatePath("/servicios");
  redirect("/admin/servicios?exito=actualizado");
}

export async function toggleActivoServicioAction(id: string) {
  await verifyAdminSession();
  await toggleActivoServicio(id);
  revalidatePath("/admin/servicios");
  revalidatePath("/servicios");
}

export async function eliminarServicioAction(id: string) {
  await verifyAdminSession();
  await eliminarServicio(id);
  revalidatePath("/admin/servicios");
  revalidatePath("/servicios");
  redirect("/admin/servicios?exito=eliminado");
}
