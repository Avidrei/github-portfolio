import type { ReactNode } from "react";

type ExternalLinkProps = { href: string; label: string; className?: string; children: ReactNode };

// Opens web pages in a new tab. Email links open in the visitor's mail app.
export default function ExternalLink({ href, label, className, children }: ExternalLinkProps) {
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={isWeb ? `${label} (opens in a new tab)` : label}
      className={className}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
