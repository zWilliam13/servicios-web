"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/dal";
import { proyectoPortafolioSchema } from "@/lib/validation/contenido";
import {
  crearProyectoPortafolio,
  actualizarProyectoPortafolio,
  toggleActivoProyecto,
  eliminarProyectoPortafolio,
} from "@/modules/contenido/service";

export type ProyectoFormState = { error?: string } | undefined;

function datosDesdeFormulario(formData: FormData) {
  return {
    nombre: formData.get("nombre"),
    slug: formData.get("slug"),
    tipoSolucion: formData.get("tipoSolucion"),
    problemaIdentificado: formData.get("problemaIdentificado"),
    solucionDesarrollada: formData.get("solucionDesarrollada"),
    tecnologias: formData.get("tecnologias"),
    capturas: formData.get("capturas"),
    estadoProyecto: formData.get("estadoProyecto"),
    ordenVisual: formData.get("ordenVisual"),
    activo: formData.get("activo") === "on",
  };
}

export async function crearProyectoAction(
  _prevState: ProyectoFormState,
  formData: FormData
): Promise<ProyectoFormState> {
  await verifyAdminSession();
  const validado = proyectoPortafolioSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await crearProyectoPortafolio(validado.data);
  revalidatePath("/admin/portafolio");
  revalidatePath("/portafolio");
  redirect("/admin/portafolio?exito=creado");
}

export async function actualizarProyectoAction(
  id: string,
  _prevState: ProyectoFormState,
  formData: FormData
): Promise<ProyectoFormState> {
  await verifyAdminSession();
  const validado = proyectoPortafolioSchema.safeParse(datosDesdeFormulario(formData));
  if (!validado.success) {
    return { error: validado.error.issues[0]?.message ?? "Revisa los datos del formulario." };
  }
  await actualizarProyectoPortafolio(id, validado.data);
  revalidatePath("/admin/portafolio");
  revalidatePath("/portafolio");
  redirect("/admin/portafolio?exito=actualizado");
}

export async function toggleActivoProyectoAction(id: string) {
  await verifyAdminSession();
  await toggleActivoProyecto(id);
  revalidatePath("/admin/portafolio");
  revalidatePath("/portafolio");
}

export async function eliminarProyectoAction(id: string) {
  await verifyAdminSession();
  await eliminarProyectoPortafolio(id);
  revalidatePath("/admin/portafolio");
  revalidatePath("/portafolio");
  redirect("/admin/portafolio?exito=eliminado");
}
