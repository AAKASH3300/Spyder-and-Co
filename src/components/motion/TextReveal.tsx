import type { CSSProperties, ReactNode } from "react";

export function TextReveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <span className="reveal-mask">
      <span
        className="reveal-line"
        style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}
