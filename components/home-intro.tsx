"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

const lines = [0, 1, 2, 3];

export function HomeIntro() {
  const [skipped, setSkipped] = useState(false);

  return (
    <div className="intro" data-skipped={skipped} aria-hidden="true" onClick={() => setSkipped(true)}>
      <div className="intro__lines">
        {lines.map((line) => (
          <span key={line} className="intro__line" style={{ "--i": line } as CSSProperties} />
        ))}
      </div>
      <p className="intro__name">Ella Marciano</p>
    </div>
  );
}
