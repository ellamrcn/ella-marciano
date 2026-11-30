"use client";

import Link from "next/link";
import { useState } from "react";
import { personalCategories, sectionLinks } from "@/app/content";
import { Logo } from "@/components/logo";
import { Cutout } from "@/components/ornaments";

export function HomeBoard() {
  const [personalOpen, setPersonalOpen] = useState(false);

  return (
    <main className="board">
      <h1 className="board__name">
        <Logo />
        <Cutout name="hundred" className="site-name__bill" eager />
      </h1>
      <nav className="board__nav" aria-label="Sections">
        <ul className="board__words">
          <li>
            <button
              type="button"
              className="board__word"
              aria-expanded={personalOpen}
              aria-controls="board-personal"
              onClick={() => setPersonalOpen((open) => !open)}
            >
              Personal
            </button>
            <ul id="board-personal" className="board__categories" data-open={personalOpen} inert={!personalOpen}>
              {personalCategories.map((category, index) => (
                <li key={category.href} className="board__category" style={{ animationDelay: `${index * 0.08}s` }}>
                  <Link href={category.href} className="board__word board__word--small">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {(["clients", "me", "contact"] as const).map((key) => (
            <li key={key}>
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
