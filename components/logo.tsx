import type { CSSProperties } from "react";

const heartPath =
  "M100 172C70 148 8 112 8 58 8 28 30 8 58 8 78 8 92 20 100 36 108 20 122 8 142 8 170 8 192 28 192 58 192 112 130 148 100 172Z";

const depthLayers = Array.from({ length: 8 }, (_, index) => index + 1);

function Heart({ className, layer }: { className: string; layer?: number }) {
  return (
    <svg
      className={className}
      style={layer ? ({ "--layer": layer } as CSSProperties) : undefined}
      viewBox="0 0 200 180"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={heartPath} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <span className="logo__spin">
        {depthLayers.map((layer) => (
          <Heart key={layer} className="logo__heart logo__heart--depth" layer={layer} />
        ))}
        <Heart className="logo__heart logo__heart--back" />
        <Heart className="logo__heart logo__heart--front" />
        <span className="logo__name">Ella Marciano</span>
        <span className="logo__name logo__name--back" aria-hidden="true">
          Ella Marciano
        </span>
      </span>
    </span>
  );
}
