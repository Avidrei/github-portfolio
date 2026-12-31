import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import { socials } from "./data/portfolio";

// Structured data for search engines
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Avidrei",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Xenon Health" },
  alumniOf: "University of Santo Tomas",
  sameAs: socials.map((social) => social.href).filter((href) => href.startsWith("https://")),
};

export default function Home() {
  return (
    <main className="bg-bswhite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      {/* One surface for every dark section, so the background never breaks between them */}
      <div className="dark-surface rounded-t-[2rem] bg-bsblack">
        <About />
        <Experience />
        <Projects />
        <Approach />
        <Contact />
      </div>
    </main>
  );
}
