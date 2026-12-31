import { email } from "../data/portfolio";
import HighFive from "./HighFive";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section id="home" className="hero-surface bg-bswhite text-bsblack [--focus:var(--base-accent-deep)]">
      <div className="stagger mx-auto flex max-w-4xl flex-col items-center px-5 pt-20 pb-16 text-center sm:px-6 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 landscape-phone:pt-24 landscape-phone:pb-12">
        <HighFive />

        <h1 className="mt-5 font-pix text-[2.75rem] leading-none md:text-7xl">
          Hi, I&apos;m <span className="text-bsaccentdeep">Avidrei</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-balance md:text-xl md:leading-9">
          I&apos;m a software engineer who likes taking messy systems apart and building better ones.
        </p>

        <a
          href={`mailto:${email}`}
          className="mt-8 rounded-xl bg-bsblack px-7 py-3.5 text-sm font-medium text-bswhite shadow-lg shadow-bsblack/15 transition-colors hover:bg-bsaccentdeep"
        >
          Get in touch
        </a>
        <SocialLinks className="mt-4 [&_a:hover]:text-bsaccentdeep" />
      </div>
    </section>
  );
}
