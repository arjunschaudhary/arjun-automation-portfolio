"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/portfolio";

type Shot = NonNullable<Project["screenshots"]>[number];

/**
 * Screenshot carousel — renders for projects with `carousel: true`
 * (Solar EPC). Other projects keep the static validation gallery.
 * Manual controls only, no autoplay: prev/next buttons, dots, and
 * arrow keys. The active dot and arrow hover use the project's accent
 * (Solar amber), mapped the same way as .project-card in globals.css.
 */
export function ScreenshotCarousel({ shots, accent }: { shots: Shot[]; accent: Project["accent"] }) {
  const [index, setIndex] = useState(0);
  const count = shots.length;
  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );
  const shot = shots[index];
  return (
    <div
      className="screenshot-carousel"
      data-accent={accent}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project screenshots"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
    >
      <figure>
        <span className="shot-frame">
          <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
        </span>
        <figcaption aria-live="polite">{shot.caption}</figcaption>
      </figure>
      <div className="carousel-controls">
        <button type="button" className="carousel-arrow" aria-label="Previous screenshot" onClick={() => go(index - 1)}>
          <ChevronLeft size={18} />
        </button>
        <div className="carousel-dots">
          {shots.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Screenshot ${i + 1} of ${count}`}
              aria-current={i === index}
              className={`carousel-dot${i === index ? " is-active" : ""}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="carousel-arrow" aria-label="Next screenshot" onClick={() => go(index + 1)}>
          <ChevronRight size={18} />
        </button>
        <span className="carousel-count">{index + 1} of {count}</span>
      </div>
    </div>
  );
}
