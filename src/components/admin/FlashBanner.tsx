"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export function FlashBanner({ mensaje }: { mensaje?: string }) {
  const [mensajeMostrado] = useState(mensaje);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!mensaje) return;
    const timeout = setTimeout(() => {
      router.replace(pathname, { scroll: false });
    }, 200);
    return () => clearTimeout(timeout);
  }, [mensaje, pathname, router]);

  if (!mensajeMostrado) return null;

  return <p className="mt-4 text-sm text-teal-700">{mensajeMostrado}</p>;
}
