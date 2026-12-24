import { useEffect, useRef } from "react";

/* Marca o elemento com .on quando ele entra na tela. Sem JavaScript o conteúdo aparece normal. */
export function useReveal<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    el.classList.add("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle("live", e.isIntersecting);
        if (e.isIntersecting) el.classList.add("on");
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}
