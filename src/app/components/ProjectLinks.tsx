import type { ProjectLink } from "../data/portfolio";
import ExternalLink from "./ExternalLink";

export default function ProjectLinks({ title, links }: { title: string; links: ProjectLink[] }) {
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-5 text-sm font-medium">
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink
            href={link.href}
            label={`${link.label}: ${title}`}
            className="inline-block py-1 text-bsaccent pointer-coarse:py-3 underline-offset-4 hover:underline"
          >
            {link.label} <span aria-hidden="true">&#8599;</span>
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
