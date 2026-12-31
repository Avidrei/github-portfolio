"use client";

import { useEffect, useRef, useState } from "react";
import { MdFolderOpen, MdMailOutline, MdOutlineRoute, MdPersonOutline, MdWorkOutline } from "react-icons/md";
import SocialLinks from "./SocialLinks";

const links = [
  { label: "About", id: "about", Icon: MdPersonOutline },
  { label: "Experience", id: "experience", Icon: MdWorkOutline },
  { label: "Projects", id: "projects", Icon: MdFolderOpen },
  { label: "Approach", id: "approach", Icon: MdOutlineRoute },
  { label: "Contact", id: "contact", Icon: MdMailOutline },
];

// Phones get a tab bar at the bottom, within reach of the thumb. Wider screens
// get the same links in a bar at the top.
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
    <header className="fixed inset-x-0 z-50 px-3 text-bswhite max-sm:bottom-3 sm:top-3">
      <nav aria-label="Main" className="glass relative mx-auto flex max-w-6xl items-center overflow-hidden rounded-2xl px-1 sm:h-13 sm:px-5">
        <a href="#home" className="mr-6 hidden py-2 font-semibold sm:block">
          Avidrei
        </a>
        <ul className="flex flex-1 sm:gap-6">
          {links.map((link) => (
            <li key={link.id} className="max-sm:flex-auto">
              <a
                href={`#${link.id}`}
                onClick={() => {
                  clicked.current = true;
                  setActive(link.id);
                }}
                aria-current={active === link.id ? "location" : undefined}
                className="flex flex-col items-center gap-1 py-2.5 text-[11px] leading-none text-bssilver transition-colors hover:text-bswhite aria-[current]:text-bsaccent sm:block sm:py-3 sm:text-sm sm:leading-5"
              >
                <link.Icon aria-hidden="true" className="text-[22px] sm:hidden" />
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
