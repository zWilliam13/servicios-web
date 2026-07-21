"use client";

import { usePathname } from "next/navigation";
import { buildWhatsAppLink, mensajeWhatsAppParaRuta } from "@/lib/whatsapp";

type ItemConNombre = { slug: string; nombre: string };

export function WhatsAppButton({
  whatsappNumero,
  servicios = [],
  portafolio = [],
}: {
  whatsappNumero: string;
  servicios?: ItemConNombre[];
  portafolio?: ItemConNombre[];
}) {
  const pathname = usePathname();
  const href = buildWhatsAppLink(whatsappNumero, mensajeWhatsAppParaRuta(pathname, servicios, portafolio));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b6e55] text-sm font-semibold text-white shadow-[0_14px_34px_rgba(11,110,85,0.24)] transition hover:-translate-y-0.5 hover:bg-[#095f4a] active:translate-y-0 sm:h-auto sm:w-auto sm:justify-start sm:gap-2 sm:px-4 sm:py-3"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.42 5.82c0 4.55-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.55 3.7-8.24 8.25-8.24Zm-4.5 4.53c-.15 0-.4.06-.6.28-.21.22-.8.78-.8 1.9s.82 2.2.93 2.35c.11.15 1.6 2.44 3.88 3.42 1.92.83 2.31.66 2.73.62.42-.04 1.34-.55 1.53-1.08.19-.53.19-.98.13-1.08-.06-.1-.21-.15-.44-.27-.23-.11-1.34-.66-1.55-.74-.21-.08-.36-.11-.51.11-.15.22-.59.74-.72.89-.13.15-.27.17-.5.06-.23-.11-.96-.35-1.83-1.13-.68-.6-1.13-1.35-1.27-1.57-.13-.22-.01-.35.1-.46.11-.11.23-.27.35-.4.11-.13.15-.22.23-.38.08-.15.04-.29-.02-.4-.06-.11-.51-1.25-.71-1.71-.18-.44-.37-.38-.51-.39-.13-.01-.28-.01-.43-.01Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
