"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { Logo } from "@/components/logo";

const lines = [0, 1, 2];

export function HomeIntro() {
  const [skipped, setSkipped] = useState(false);

  return (
    <div className="intro" data-skipped={skipped} aria-hidden="true" onClick={() => setSkipped(true)}>
      <div className="intro__lines">
        {lines.map((line) => (
          <span key={line} className="intro__line" style={{ "--i": line } as CSSProperties} />
        ))}
      </div>
      <div className="intro__heart">
        <Logo />
      </div>
    </div>
  );
}
