"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useState } from "react";
import { personalCategories, sectionLinks } from "@/app/content";
import { Logo } from "@/components/logo";
import { Cutout } from "@/components/ornaments";

type Spot = { x: string; y: string; mx: string; my: string; r: string };

const place = ({ x, y, mx, my, r }: Spot) =>
  ({ "--x": x, "--y": y, "--mx": mx, "--my": my, "--r": r }) as CSSProperties;

const spots = {
  personal: { x: "36%", y: "30%", mx: "10%", my: "31%", r: "-4deg" },
  clients: { x: "6%", y: "67%", mx: "6%", my: "64%", r: "-3deg" },
  me: { x: "70%", y: "24%", mx: "44%", my: "20%", r: "5deg" },
  contact: { x: "66%", y: "86%", mx: "44%", my: "87%", r: "-6deg" },
} satisfies Record<string, Spot>;

const categorySpots: Spot[] = [
  { x: "22%", y: "46%", mx: "16%", my: "43%", r: "3deg" },
  { x: "38%", y: "55%", mx: "6%", my: "51%", r: "-2deg" },
  { x: "68%", y: "45%", mx: "58%", my: "41%", r: "6deg" },
];

export function HomeBoard() {
  const [personalOpen, setPersonalOpen] = useState(false);

  return (
    <main className="board">
      <h1 className="board__name">
        <Logo />
        <Cutout name="hundred" className="site-name__bill" eager />
      </h1>
      <nav aria-label="Sections">
        <ul className="board__words">
          <li className="board__spot" style={place(spots.personal)}>
            <button
              type="button"
              className="board__word"
              aria-expanded={personalOpen}
              aria-controls="board-personal"
              onClick={() => setPersonalOpen((open) => !open)}
            >
              Personal
            </button>
          </li>
          <li className="board__group">
            <ul id="board-personal" className="board__words" data-open={personalOpen} inert={!personalOpen}>
              {personalCategories.map((category, index) => (
                <li
                  key={category.href}
                  className="board__spot board__spot--category"
                  style={{ ...place(categorySpots[index]), animationDelay: `${index * 0.12}s` }}
                >
                  <Link href={category.href} className="board__word board__word--small">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {(["clients", "me", "contact"] as const).map((key) => (
            <li key={key} className="board__spot" style={place(spots[key])}>
              <Link href={sectionLinks[key].href} className="board__word">
                {sectionLinks[key].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
