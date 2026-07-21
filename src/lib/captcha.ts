import "server-only";
import { logError } from "@/lib/logger";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstileToken(token: string, remoteIp: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    throw new Error("Falta la variable de entorno TURNSTILE_SECRET_KEY");
  }

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: remoteIp }),
    });

    const data = (await response.json()) as { success: boolean };
    return data.success === true;
  } catch (error) {
    logError("turnstile_verify_failed", error);
    return false;
  }
}
