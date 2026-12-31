"use client";

import { useEffect, useRef, useState } from "react";
import SocialLinks from "./SocialLinks";

const links = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Approach", id: "approach" },
  { label: "Contact", id: "contact" },
];

export default function NavBar() {
  const [active, setActive] = useState("home");
  // A clicked link stays highlighted until the visitor scrolls: short sections
  // at the end of the page can never reach the top of the screen.
  const clicked = useRef(false);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const release = () => {
      clicked.current = false;
    };
    const update = () => {
      if (clicked.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight / 4);
      setActive(current?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"];
    inputs.forEach((input) => window.addEventListener(input, release, { passive: true }));
    return () => {
      window.removeEventListener("scroll", update);
      inputs.forEach((input) => window.removeEventListener(input, release));
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 text-bswhite">
      <nav aria-label="Main" className="glass relative mx-auto flex h-13 max-w-6xl items-center overflow-hidden rounded-2xl px-3 sm:px-5">
        <a href="#home" className="mr-6 hidden py-2 font-semibold sm:block">
          Avidrei
        </a>
        <ul className="flex flex-1 justify-between sm:justify-start sm:gap-6">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => {
                  clicked.current = true;
                  setActive(link.id);
                }}
                aria-current={active === link.id ? "location" : undefined}
                className="block py-3 text-xs text-bssilver transition-colors hover:text-bswhite aria-[current]:text-bsaccent sm:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <SocialLinks className="hidden text-bssilver sm:flex [&_a:hover]:text-bsaccent" />
        <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-bsaccent" />
      </nav>
    </header>
  );
}
