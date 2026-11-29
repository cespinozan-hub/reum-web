"use client";

import { useEffect, useRef } from "react";

export default function ProgresoLectura() {
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const actualizar = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      const avance = total > 0 ? Math.min(1, el.scrollTop / total) : 0;
      if (barra.current) {
        barra.current.style.transform = `scaleX(${avance})`;
      }
    };

    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, []);

  return (
    <div
      ref={barra}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 bg-black z-[60] origin-left"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
