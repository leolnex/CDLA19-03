"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Animaciones de entrada minimalistas: observa los elementos con la clase
 * `reveal` y los muestra con una transición suave al entrar en pantalla.
 * También anima el cambio de sección/página.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-visible)"),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // Los elementos que aparecen después (listas que cargan por API)
    const mutation = new MutationObserver(() => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.reveal-visible)")
        .forEach((el) => observer.observe(el));
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [pathname]);

  return null;
}
