"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DIVISIONS, type DivisionKey } from "@/lib/constants";

type Showroom = { show: (d: DivisionKey) => void; dispose: () => void };

/** 3D model of the selected division, with the 2D drawing as fallback. */
export function DivisionViewer({ division }: { division: DivisionKey }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [showroom, setShowroom] = useState<Showroom | null>(null);

  useEffect(() => {
    let cancelled = false;
    let mounted: Showroom | null = null;
    // three.js is downloaded only after the page is interactive
    import("@/lib/three/showroom-scene")
      .then(({ mountShowroom }) => {
        if (cancelled || !hostRef.current) return;
        mounted = mountShowroom(hostRef.current);
        setShowroom(mounted);
      })
      .catch((error) => console.warn("3D viewer unavailable:", error));
    return () => {
      cancelled = true;
      mounted?.dispose();
      setShowroom(null);
    };
  }, []);

  useEffect(() => {
    showroom?.show(division);
  }, [showroom, division]);

  const meta = DIVISIONS[division];

  return (
    <div className="relative w-full aspect-[4/3] bg-[radial-gradient(ellipse_at_50%_65%,_#1e293b_0%,_#0B1120_70%)]">
      {!showroom && (
        <Image src={meta.defaultImage} alt={meta.label} fill className="object-contain" />
      )}
      <div
        ref={hostRef}
        className="absolute inset-0"
        role="img"
        aria-label={`3D model: ${meta.label}`}
      />
      {showroom && (
        <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] font-mono uppercase tracking-wider text-slate-500">
          Drag to rotate
        </span>
      )}
    </div>
  );
}
