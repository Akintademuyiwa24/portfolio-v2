"use client";

import { useEffect, useRef } from "react";

/**
 * Small dot + trailing ring cursor. Only activates for fine pointers;
 * touch devices keep their native behavior.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    document.body.classList.add("custom-cursor-active");

    const move = (event: PointerEvent) => {
      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      if (dotRef.current) dotRef.current.style.transform = position;
      if (ringRef.current) ringRef.current.style.transform = position;
      document.body.classList.add("cursor-visible");
    };

    const updateHover = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      document.body.classList.toggle(
        "cursor-hover",
        Boolean(
          element?.closest(
            "a, button, [role='tab'], [data-cursor='interactive']",
          ),
        ),
      );
    };

    const onOver = (event: PointerEvent) => updateHover(event.target);
    const onOut = (event: PointerEvent) => updateHover(event.relatedTarget);
    const hide = () => document.body.classList.remove("cursor-visible");

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      document.body.classList.remove(
        "custom-cursor-active",
        "cursor-visible",
        "cursor-hover",
      );
    };
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden className="cursor-dot" />
      <div ref={ringRef} aria-hidden className="cursor-ring">
        <span className="cursor-ring-inner" />
      </div>
    </>
  );
}
