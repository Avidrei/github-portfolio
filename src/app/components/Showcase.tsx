"use client";

import { useRef, useState, type ReactNode } from "react";

type ShowcaseProps = { slides: { id: string; title: string; content: ReactNode }[] };

// A native scroll-snap carousel: swiping, trackpads and keyboard scrolling
// come from the browser, and the buttons only scroll it.
export default function Showcase({ slides }: ShowcaseProps) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: index * element.clientWidth, behavior: smooth ? "smooth" : "instant" });
  };

  const arrow = (direction: -1 | 1) => (
    <button
      type="button"
      aria-label={direction === 1 ? "Next project" : "Previous project"}
      disabled={direction === 1 ? active === slides.length - 1 : active === 0}
      onClick={() => goTo(active + direction)}
      className="cursor-pointer rounded-lg border border-bswhite/20 p-2.5 pointer-coarse:p-3.5 transition-colors hover:border-bsaccent hover:text-bsaccent disabled:pointer-events-none disabled:opacity-35"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 fill-none stroke-current stroke-2 ${direction === 1 ? "" : "rotate-180"}`}>
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </button>
  );

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Featured projects" className="panel pop overflow-hidden [--pop:1.012]">
      <div className="flex items-center gap-2 border-b border-bswhite/12 px-3 py-1.5 sm:px-5 sm:py-2.5">
        <div className="flex flex-1 gap-1 sm:gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-current={index === active ? "true" : undefined}
              onClick={() => goTo(index)}
              className="group flex cursor-pointer flex-col justify-center gap-2 rounded-md px-2 py-1.5 pointer-coarse:min-h-11 text-left text-[13px] font-medium text-bssilver transition-colors hover:text-bswhite aria-[current]:text-bswhite sm:text-sm"
            >
              {slide.title}
              <span aria-hidden="true" className="h-0.5 w-full origin-left scale-x-25 bg-bswhite/40 transition-[scale,background-color] duration-300 group-aria-[current]:scale-x-100 group-aria-[current]:bg-bsaccent" />
            </button>
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          {arrow(-1)}
          {arrow(1)}
        </div>
      </div>

      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Project details, scrolls sideways"
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setActive(Math.round(scrollLeft / clientWidth));
        }}
        className="showcase-track flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-4"
      >
        {slides.map((slide, index) => (
          <article key={slide.id} aria-label={`${slide.title}, ${index + 1} of ${slides.length}`} className="w-full shrink-0 snap-start snap-always">
            {slide.content}
          </article>
        ))}
      </div>
    </div>
  );
}
