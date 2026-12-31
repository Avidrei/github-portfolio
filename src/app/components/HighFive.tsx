"use client";

import { useState } from "react";

const hand = [
  "......##......",
  "...##.##.##...",
  "...##.##.##.##",
  "...##.##.##.##",
  "...##.##.##.##",
  "...##.##.##.##",
  "...##.##.##.##",
  "...###########",
  "##.###########",
  "##.###########",
  "##############",
  ".#############",
  "..############",
  "...##########.",
  "....########..",
];

const path = hand
  .flatMap((row, y) => [...row].map((char, x) => (char === "#" ? `M${x} ${y}h1v1h-1z` : "")))
  .join("");

// Easter egg: every fifth high five recolors the site.
// "accent" is used on black and "deep" on white, so both stay readable.
const palettes = [
  { accent: "#FF7A59", deep: "#C2380F" },
  { accent: "#7AA7FF", deep: "#2757C7" },
  { accent: "#5FD39A", deep: "#15704A" },
  { accent: "#B79CFF", deep: "#6B3FD4" },
];

export default function HighFive() {
  const [count, setCount] = useState(0);
  const recolored = count > 0 && count % 5 === 0;

  const highFive = () => {
    const next = count + 1;
    setCount(next);
    if (next % 5 === 0) {
      const { accent, deep } = palettes[(next / 5) % palettes.length];
      document.documentElement.style.setProperty("--base-accent", accent);
      document.documentElement.style.setProperty("--base-accent-deep", deep);
    }
  };

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="High five"
        onClick={highFive}
        className="cursor-pointer p-1 transition-colors hover:text-bsaccentdeep"
      >
        {/* The key restarts the wave on every click */}
        <svg key={count} aria-hidden="true" viewBox="0 0 14 15" shapeRendering="crispEdges" className="wave h-11 w-auto md:h-13 landscape-phone:h-10 origin-bottom fill-current">
          <path d={path} />
        </svg>
      </button>
      <span aria-live="polite" className="absolute top-1/2 left-full ml-2 w-max max-w-28 -translate-y-1/2 text-left text-sm">
        {count > 0 && (recolored ? "New color, on me." : "High five!")}
      </span>
    </span>
  );
}
