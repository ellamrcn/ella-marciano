import type { CSSProperties } from "react";
import { photoKey, type Photo } from "@/app/content";
import { Picture } from "@/components/picture";

const gallerySizes = (count: number) =>
  count === 1 ? "(max-width: 760px) 100vw, 90vw" : count === 2 ? "(max-width: 760px) 50vw, 48vw" : "(max-width: 760px) 50vw, 30vw";

export function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const sizes = gallerySizes(photos.length);
  return (
    <ul className="tiles tiles--gallery" aria-label={label}>
      {photos.map((photo, index) => (
        <li
          key={photoKey(photo)}
          className="tile"
          style={{ "--ar": (photo.width / photo.height).toFixed(3) } as CSSProperties}
        >
          <Picture photo={photo} sizes={sizes} priority={index < 3} className="tile__image" />
        </li>
      ))}
    </ul>
  );
}
