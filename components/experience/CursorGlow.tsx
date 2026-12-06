"use client";

import { useEffect, useRef } from "react";

/** A soft light that follows fine pointers. Disabled for touch and reduced motion. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    function move(e: PointerEvent) {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function tick() {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el!.style.transform = `translate3d(${cx - 200}px, ${cy - 200}px, 0)`;
      el!.style.opacity = "1";
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
    }
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[400px] w-[400px] rounded-full opacity-0 mix-blend-screen transition-opacity duration-700 print:hidden"
      style={{ background: "radial-gradient(circle, rgb(169 139 203 / 0.16), transparent 65%)" }}
    />
  );
}
