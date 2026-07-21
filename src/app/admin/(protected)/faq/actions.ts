"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { faqSchema } from "@/lib/validation/contenido";
import { crearFaq, actualizarFaq, toggleActivoFaq, eliminarFaq } from "@/modules/contenido/service";

export type FaqFormState = { error?: string } | undefined;

function datosDesdeFormulario(formData: FormData) {
  return {
    pregunta: formData.get("pregunta"),
    respuesta: formData.get("respuesta"),
    categoria: formData.get("categoria"),
    ordenVisual: formData.get("ordenVisual"),
    activo: formData.get("activo") === "on",
  };
}

export async function crearFaqAction(
  _prevState: FaqFormState,
  formData: FormData
): Promise<FaqFormState> {
  await verifyAdminSession();
  const validado = faqSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await crearFaq(validado.data);
  revalidatePath("/admin/faq");
  revalidatePath("/preguntas-frecuentes");
  redirect("/admin/faq?exito=creado");
}

export async function actualizarFaqAction(
  id: string,
  _prevState: FaqFormState,
  formData: FormData
): Promise<FaqFormState> {
  await verifyAdminSession();
  const validado = faqSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await actualizarFaq(id, validado.data);
  revalidatePath("/admin/faq");
  revalidatePath("/preguntas-frecuentes");
  redirect("/admin/faq?exito=actualizado");
}

export async function toggleActivoFaqAction(id: string) {
  await verifyAdminSession();
  await toggleActivoFaq(id);
  revalidatePath("/admin/faq");
  revalidatePath("/preguntas-frecuentes");
}

export async function eliminarFaqAction(id: string) {
  await verifyAdminSession();
  await eliminarFaq(id);
  revalidatePath("/admin/faq");
  revalidatePath("/preguntas-frecuentes");
  redirect("/admin/faq?exito=eliminado");
}
