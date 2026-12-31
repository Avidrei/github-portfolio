import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TechStack from "./TechStack";

export default function About() {
  return (
    <section id="about">
      <Reveal className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10">
        <SectionHeading title="About" />
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div className="space-y-4 leading-7 text-bssilver">
            <p>
              I&apos;m a Software Developer Engineer Associate at Xenon Health, where I help develop and deploy
              AI-supported systems.
            </p>
            <p>
              I graduated <strong className="font-medium text-bswhite">Summa Cum Laude</strong> from the University of
              Santo Tomas with a BS in Computer Science, majoring in Data Science, and ranked{" "}
              <strong className="font-medium text-bswhite">third overall in my college</strong>.
            </p>
            <p>
              Outside work I develop games, write, and try out creative ideas with AI. I&apos;m especially curious
              about intelligent systems.
            </p>
          </div>
          <TechStack />
        </div>
      </Reveal>
    </section>
  );
}
