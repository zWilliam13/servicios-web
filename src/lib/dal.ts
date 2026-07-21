import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { decryptSession, readSessionCookie } from "@/lib/session";

export const verifyAdminSession = cache(async () => {
  const token = await readSessionCookie();
  const session = await decryptSession(token);

  if (!session?.userId) {
    redirect("/admin/login");
  }

  return session;
});

export const getOptionalAdminSession = cache(async () => {
  const token = await readSessionCookie();
  return decryptSession(token);
});
