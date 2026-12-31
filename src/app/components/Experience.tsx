import { experience } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <SectionHeading title="Experience" />

        <ol className="mt-4 divide-y divide-bswhite/12">
          {experience.map((job) => (
            <li key={job.company}>
              <Reveal className="grid gap-x-10 gap-y-5 py-7 lg:grid-cols-[1.1fr_2fr_auto]">
                <div>
                  <p className="text-sm text-bssilver">{job.period}</p>
                  <h3 className="mt-1.5 text-lg leading-snug font-semibold">{job.role}</h3>
                  <p className="mt-1 text-sm leading-6 text-bsaccent">{job.company}</p>
                </div>

                <ul className="list-disc space-y-2 pl-4 text-sm leading-6 text-bssilver marker:text-bsaccent">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <dl className="flex flex-wrap gap-x-8 gap-y-3 lg:w-44 lg:flex-col">
                  {job.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col-reverse">
                      <dt className="text-xs text-bssilver">{metric.label}</dt>
                      <dd className="text-xl font-semibold">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
