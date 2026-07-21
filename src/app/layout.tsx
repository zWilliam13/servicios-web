import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.nombre} — Páginas web y automatización sencilla`,
    template: `%s — ${siteConfig.nombre}`,
  },
  description: siteConfig.descripcionCorta,
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: siteConfig.nombre,
    title: `${siteConfig.nombre} — Páginas web y automatización sencilla`,
    description: siteConfig.descripcionCorta,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary",
    title: `${siteConfig.nombre} — Páginas web y automatización sencilla`,
    description: siteConfig.descripcionCorta,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.nombre,
  url: siteConfig.url,
  description: siteConfig.descripcionCorta,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
