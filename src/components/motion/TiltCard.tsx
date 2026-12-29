"use client";

import type { PointerEvent, ReactNode } from "react";

/** Leans toward the mouse in 3D. Touch and reduced-motion users get a flat card. */
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  }

  return (
    <div
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
      className={`transition-[transform,box-shadow,border-color] duration-200 ease-out hover:shadow-xl will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
