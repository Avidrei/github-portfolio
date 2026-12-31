import { socials } from "../data/portfolio";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";
import { socialIcons } from "./SocialLinks";

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12">
        <SectionHeading title="Contact" />
        <p className="mt-5 text-bssilver">
          Working on something in backend, AI or data? I&apos;d like to hear about it.
        </p>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {socials.map((social) => (
            <li key={social.label}>
              <ExternalLink
                href={social.href}
                label={`${social.label}: ${social.text}`}
                className="group panel flex items-center gap-4 px-5 py-4 transition-colors hover:border-bsaccent"
              >
                <span aria-hidden="true" className="text-2xl text-bsaccent">{socialIcons[social.label]}</span>
                <span className="min-w-0">
                  <span className="block text-xs text-bssilver">{social.label}</span>
                  <span className="block truncate text-sm font-medium">{social.text}</span>
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
