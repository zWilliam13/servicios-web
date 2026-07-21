import "server-only";
import { prisma } from "@/data/prisma";

export async function getConfiguracionValor(clave: string, valorPorDefecto: string) {
  const config = await prisma.configuracionSitio.findUnique({ where: { clave } });
  return config?.valor ?? valorPorDefecto;
}

export async function getConfiguracionSitio() {
  const [whatsapp, correoContacto] = await Promise.all([
    getConfiguracionValor("whatsapp_numero", "51938132492"),
    getConfiguracionValor("correo_contacto", "contacto@example.com"),
  ]);

  return { whatsappNumero: whatsapp, correoContacto };
}

export async function listConfiguracionSitio() {
  return prisma.configuracionSitio.findMany({ orderBy: { clave: "asc" } });
}
