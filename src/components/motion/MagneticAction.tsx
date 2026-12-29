"use client";

import Link from "next/link";

export function MagneticAction({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`magnetic-action ${className}`}
      onPointerMove={(event) => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
        const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
        event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.transform = "translate3d(0,0,0)";
      }}
    >
      {children}
    </Link>
  );
}
