import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { listServiciosActivos, listPortafolioActivo } from "@/modules/contenido/queries";

// Igual que las páginas públicas: se genera en cada request para reflejar
// altas/bajas de servicios y proyectos sin esperar un nuevo build.
export const dynamic = "force-dynamic";

const PAGINAS_ESTATICAS = [
  { path: "", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/nosotros", changeFrequency: "yearly" as const, priority: 0.6 },
  { path: "/servicios", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/paquetes", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/como-trabajamos", changeFrequency: "yearly" as const, priority: 0.6 },
  { path: "/portafolio", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/preguntas-frecuentes", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/contacto", changeFrequency: "yearly" as const, priority: 0.9 },
  { path: "/privacidad", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terminos", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [servicios, proyectos] = await Promise.all([
    listServiciosActivos(),
    listPortafolioActivo(),
  ]);

  const estaticas: MetadataRoute.Sitemap = PAGINAS_ESTATICAS.map((pagina) => ({
    url: `${siteConfig.url}${pagina.path}`,
    lastModified: new Date(),
    changeFrequency: pagina.changeFrequency,
    priority: pagina.priority,
  }));

  const deServicios: MetadataRoute.Sitemap = servicios.map((servicio) => ({
    url: `${siteConfig.url}/servicios/${servicio.slug}`,
    lastModified: servicio.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const dePortafolio: MetadataRoute.Sitemap = proyectos.map((proyecto) => ({
    url: `${siteConfig.url}/portafolio/${proyecto.slug}`,
    lastModified: proyecto.updatedAt,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...estaticas, ...deServicios, ...dePortafolio];
}
