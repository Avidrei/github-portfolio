import Image from "next/image";
import { featured, secondary, type FeaturedProject, type SecondaryProject } from "../data/portfolio";
import ProjectLinks from "./ProjectLinks";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Showcase from "./Showcase";

function StackTags({ stack }: { stack: string[] }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2 text-xs">
      {stack.map((tech) => (
        <li key={tech} className="rounded-md border border-bswhite/15 px-2.5 py-1">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function FeaturedSlide({ project }: { project: FeaturedProject }) {
  return (
    <div className="grid h-full lg:grid-cols-[1.2fr_1fr]">
      <div className="border-bswhite/12 max-lg:border-b lg:border-r">
        <ProjectVisual id={project.id} />
      </div>

      <div className="p-5 sm:p-8 lg:flex lg:flex-col lg:justify-center">
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="mt-1 text-bssilver">{project.subtitle}</p>
        {project.role && <p className="mt-1 text-sm text-bsaccent">{project.role}</p>}

        <p className="mt-4 leading-7">{project.summary}</p>

        <dl className="mt-5 space-y-3 border-t border-bswhite/12 pt-5 text-sm leading-6">
          {project.details.map((item) => (
            <div key={item.label} className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-3">
              <dt className="font-medium">{item.label}</dt>
              <dd className="text-bssilver">{item.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 space-y-3">
          <StackTags stack={project.stack} />
          <ProjectLinks title={project.title} links={project.links} />
        </div>
      </div>
    </div>
  );
}

// Stands in for a screenshot: rising bars, with the forecast in the accent color.
function ForecastArt() {
  const bars = [22, 30, 38, 52, 60, 74, 86];
  return (
    <svg aria-hidden="true" viewBox="0 0 140 56" preserveAspectRatio="none" className="size-full p-5">
      {bars.map((height, index) => (
        <rect
          key={height}
          x={index * 20 + 4}
          y={56 - height * 0.6}
          width="12"
          height={height * 0.6}
          className={index > 4 ? "fill-bsaccent" : "fill-bswhite/35"}
        />
      ))}
    </svg>
  );
}

function SecondaryCard({ project }: { project: SecondaryProject }) {
  return (
    <article className="panel pop flex h-full flex-col overflow-hidden [--pop:1.03]">
      <div className="relative h-32 border-b border-bswhite/12">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 768px) 360px, 320px"
            className="object-cover object-top"
          />
        ) : (
          <ForecastArt />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-bsaccent">{project.kind}</p>
        <h3 className="mt-1 leading-snug font-semibold">{project.title}</h3>
        {project.fullName && <p className="mt-1 text-xs leading-5">{project.fullName}</p>}
        <p className="mt-2 text-sm leading-6 text-bssilver">{project.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4">
          <StackTags stack={project.stack} />
          <ProjectLinks title={project.title} links={project.links} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-10">
        <SectionHeading title="Projects" />
        <Reveal className="mt-6">
          <Showcase
            slides={featured.map((project) => ({
              id: project.id,
              title: project.title,
              content: <FeaturedSlide project={project} />,
            }))}
          />
        </Reveal>
        {/* A swipeable row below md, where the next card peeks in from the edge */}
        <Reveal className="card-row mt-4 grid gap-4 max-md:-mx-5 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:auto-cols-[min(82%,20rem)] max-md:grid-flow-col max-md:overflow-x-auto max-md:px-5 md:grid-cols-3">
          {secondary.map((project) => (
            <div key={project.title} className="snap-start">
              <SecondaryCard project={project} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
