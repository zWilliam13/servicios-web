import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { WhatsAppButton } from "@/components/marketing/WhatsAppButton";
import { BackToTop } from "@/components/marketing/BackToTop";
import { getConfiguracionSitio } from "@/modules/configuracion/queries";
import { listServiciosActivos, listPortafolioActivo } from "@/modules/contenido/queries";

// El contenido (config, servicios, paquetes, etc.) vive en base de datos y se
// administra desde el panel; se renderiza en cada request para que los
// cambios se reflejen de inmediato, sin necesidad de un nuevo build.
export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ whatsappNumero, correoContacto }, servicios, portafolio] = await Promise.all([
    getConfiguracionSitio(),
    listServiciosActivos(),
    listPortafolioActivo(),
  ]);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer correoContacto={correoContacto} />
      <WhatsAppButton
        whatsappNumero={whatsappNumero}
        servicios={servicios.map((s) => ({ slug: s.slug, nombre: s.nombre }))}
        portafolio={portafolio.map((p) => ({ slug: p.slug, nombre: p.nombre }))}
      />
      <BackToTop />
    </div>
  );
}
