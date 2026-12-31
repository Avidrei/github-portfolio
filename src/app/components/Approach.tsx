import { approach } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Approach() {
  return (
    <section id="approach">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-10">
        <SectionHeading title="How I work" />
        <div className="relative mt-8">
          {/* Connects the four steps and fills in as the section scrolls into view */}
          <div aria-hidden="true" className="absolute top-2 bottom-8 left-[7px] w-0.5 bg-bswhite/15 md:top-[7px] md:right-[calc(25%-2rem)] md:bottom-auto md:left-2 md:h-0.5 md:w-auto">
            <div className="approach-line size-full bg-bsaccent" />
          </div>
          <ol className="relative grid gap-6 md:grid-cols-4 md:gap-8">
            {approach.map((step) => (
              <li key={step.title} className="flex gap-5 md:block">
                <span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded-[4px] border-4 border-bsaccent bg-bsblack md:mt-0 md:block" />
                <div>
                  <h3 className="font-semibold md:mt-4">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-bssilver md:max-w-56">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
