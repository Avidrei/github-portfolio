import { email } from "../data/portfolio";
import HighFive from "./HighFive";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section id="home" className="hero-surface bg-bswhite text-bsblack [--focus:var(--base-accent-deep)]">
      <div className="stagger mx-auto flex max-w-4xl flex-col items-center px-5 pt-24 pb-20 text-center sm:px-6 sm:pt-36 sm:pb-24 md:pt-44 md:pb-32 2xl:pt-52 2xl:pb-40 landscape-phone:pt-22 landscape-phone:pb-12">
        <HighFive />

        <h1 className="mt-5 font-pix text-[clamp(2.75rem,12.5vw,3.25rem)] leading-none sm:text-6xl md:text-[5.25rem] 2xl:text-8xl landscape-phone:text-6xl">
          Hi, I&apos;m <span className="text-bsaccentdeep">Avidrei</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-balance md:text-[1.375rem] md:leading-10 landscape-phone:text-lg landscape-phone:leading-8">
          Someone fascinated by uncovering the inner workings, hidden mechanics, and clever workarounds of software and games.
        </p>

        <a
          href={`mailto:${email}`}
          className="mt-8 rounded-xl bg-bsblack px-7 py-3.5 text-sm font-medium md:px-8 md:py-4 md:text-base landscape-phone:py-3 text-bswhite shadow-lg shadow-bsblack/15 transition-colors hover:bg-bsaccentdeep"
        >
          Get in touch
        </a>
        <SocialLinks className="mt-4 [&_a:hover]:text-bsaccentdeep" />
      </div>
    </section>
  );
}
