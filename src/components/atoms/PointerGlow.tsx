import { useEffect } from "react";

// Actualiza la posición del halo. En táctil o con menos movimiento el estilo lo oculta.
export function PointerGlow() {
  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia?.("(pointer: fine)");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!fine?.matches || reduce?.matches) return;

    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      root.classList.add("has-pointer");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      root.classList.remove("has-pointer");
    };
  }, []);

  return <div className="pointer-glow" aria-hidden="true" />;
}
