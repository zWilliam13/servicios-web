"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/data/prisma";
import { createSession, deleteSession } from "@/lib/session";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation/auth";
import { logInfo, logWarn } from "@/lib/logger";

export type LoginState = { error?: string; email?: string } | undefined;

const LOGIN_RATE_LIMIT = { limit: 5, windowMs: 15 * 60 * 1000 };

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const rawEmail = String(formData.get("email") ?? "");
  const ip = await getClientIp();
  const rateLimit = checkRateLimit(`login:${ip}`, LOGIN_RATE_LIMIT);

  if (!rateLimit.allowed) {
    logWarn("admin_login_rate_limited", { ip });
    return {
      error: "Demasiados intentos. Espera unos minutos e intenta de nuevo.",
      email: rawEmail,
    };
  }

  const validatedFields = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return { error: "Revisa tu correo y contraseña.", email: rawEmail };
  }

  const { email, password } = validatedFields.data;

  const usuario = await prisma.usuarioAdministrador.findUnique({
    where: { email },
  });

  const genericError = { error: "Correo o contraseña incorrectos.", email: rawEmail };

  if (!usuario || !usuario.activo) {
    logWarn("admin_login_failed", { ip, email });
    return genericError;
  }

  const passwordValida = await bcrypt.compare(password, usuario.passwordHash);
  if (!passwordValida) {
    logWarn("admin_login_failed", { ip, email });
    return genericError;
  }

  await prisma.usuarioAdministrador.update({
    where: { id: usuario.id },
    data: { ultimoAcceso: new Date() },
  });

  await createSession({ userId: usuario.id, email: usuario.email, rol: usuario.rol });
  logInfo("admin_login_success", { ip, email });

  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}
