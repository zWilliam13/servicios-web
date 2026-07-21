"use client";

import { useEffect, useRef, useState } from "react";

export function FadeIn({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefiereMenosMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Sin animación para quien la desactivó, y como red de seguridad si el
    // navegador no soporta IntersectionObserver: dejar el contenido visible.
    // (No se puede derivar en el render: matchMedia no existe en el servidor,
    // así que el chequeo solo puede hacerse una vez montado en el cliente.)
    if (prefiereMenosMovimiento || typeof IntersectionObserver === "undefined") {
      return;
    }

    const el = ref.current;
    if (!el) return;

    // Si ya está dentro del viewport al montar, se deja visible sin animar
    // (evita el parpadeo de contenido above-the-fold que ya pintó el server).
    const yaEnViewport = el.getBoundingClientRect().top < window.innerHeight;
    if (yaEnViewport) return;

    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition:
          "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
}
