export const siteConfig = {
  nombre: "NombreDelEstudio",
  descripcionCorta:
    "Creamos páginas web y soluciones sencillas para ayudarte a organizar y automatizar tu negocio.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumeroPorDefecto: "51938132492",
  correoContactoPorDefecto: "contacto@example.com",
} as const;

export const navegacionPrincipal = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/paquetes", label: "Paquetes" },
  { href: "/como-trabajamos", label: "Cómo trabajamos" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto" },
] as const;
