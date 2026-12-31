"use client";

import { useState, type ReactNode } from "react";
import { FaJava } from "react-icons/fa";
import { SiFastapi, SiGo, SiJavascript, SiLua, SiNextdotjs, SiPostgresql, SiPython, SiPytorch, SiReact, SiTypescript } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { alsoUsed, stack, type Tech } from "../data/portfolio";

const icons: Record<string, ReactNode> = {
  Python: <SiPython />,
  TypeScript: <SiTypescript />,
  JavaScript: <SiJavascript />,
  Go: <SiGo />,
  Java: <FaJava />,
  Lua: <SiLua />,
  React: <SiReact />,
  "Next.js": <SiNextdotjs />,
  FastAPI: <SiFastapi />,
  PostgreSQL: <SiPostgresql />,
  PyTorch: <SiPytorch />,
  "Microsoft Azure": <VscAzure />,
};

export default function TechStack() {
  const [selected, setSelected] = useState<Tech>(stack[0].items[0]);

  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="font-medium">What I use most</h3>

      <dl className="mt-4 space-y-4">
        {stack.map((group) => (
          <div key={group.name} className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-4">
            <dt className="text-xs text-bssilver sm:py-2.5">{group.name}</dt>
            <dd className="mt-2 flex flex-wrap gap-2 sm:mt-0">
              {group.items.map((tech) => (
                <button
                  key={tech.name}
                  type="button"
                  aria-pressed={selected === tech}
                  onClick={() => setSelected(tech)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-bswhite/12 px-3 py-1.5 text-sm pointer-coarse:min-h-11 transition-colors hover:border-bswhite/40 aria-pressed:border-bsaccent aria-pressed:bg-bsaccent/15"
                >
                  <span aria-hidden="true" className="text-base text-bsaccent">{icons[tech.name]}</span>
                  {tech.name}
                </button>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <p aria-live="polite" className="mt-5 min-h-12 border-t border-bswhite/12 pt-4 text-sm leading-6 text-bssilver sm:min-h-0">
        <span className="font-medium text-bswhite">{selected.name}: </span>
        {selected.usedIn || "one of the languages I use often"}
      </p>
      <p className="mt-1 text-sm leading-6 text-bssilver">I also work with {alsoUsed}.</p>
    </div>
  );
}
