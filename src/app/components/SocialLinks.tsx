import type { ReactNode } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { socials } from "../data/portfolio";
import ExternalLink from "./ExternalLink";

export const socialIcons: Record<string, ReactNode> = {
  Email: <MdEmail />,
  LinkedIn: <FaLinkedin />,
  GitHub: <FaGithub />,
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-1 ${className}`}>
      {socials.map((social) => (
        <li key={social.label}>
          <ExternalLink href={social.href} label={social.label} className="block p-2 text-xl pointer-coarse:p-3 transition-colors">
            {socialIcons[social.label]}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
