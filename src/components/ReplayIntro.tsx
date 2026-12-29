"use client";

import Link from "next/link";
import { REPLAY_EVENT } from "@/lib/intro";

export function ReplayIntro() {
  return (
    <Link
      href="/"
      onClick={() => {
        // Lets the home page mount before asking it to replay
        setTimeout(() => window.dispatchEvent(new CustomEvent(REPLAY_EVENT)), 150);
      }}
      className="underline hover:text-white"
    >
      Replay intro
    </Link>
  );
}
