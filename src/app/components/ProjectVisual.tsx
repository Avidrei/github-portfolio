import Image from "next/image";
import type { FeaturedProject } from "../data/portfolio";

// DevHub is internal and R.E.I. has no screenshots yet, so both use a drawn
// preview. To swap in a screenshot, return an <Image> as Cornelia does.
function Preview({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-full flex-col justify-center p-5 text-[11px] leading-5 sm:p-10 sm:text-[13px] sm:leading-6"
      style={{ background: `linear-gradient(140deg, ${tone}, transparent 75%)` }}
    >
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-bswhite/15 bg-bsblack/90 shadow-2xl shadow-black/40">
        {children}
      </div>
      <p className="mt-4 text-center text-xs text-bssilver">Illustration, not a screenshot</p>
    </div>
  );
}

function DevHubPreview() {
  return (
    <Preview label="Illustration of DevHub proposing a documentation update after a pull request is merged" tone="rgb(95 211 154 / 0.28)">
      <p className="border-b border-bswhite/12 px-4 py-3">
        <span className="text-[#5FD39A]">Merged</span> &nbsp;Add a retry limit to email sync
      </p>
      <div className="px-4 py-3 text-bssilver">
        <p>docs/sync.md needs an update</p>
        <div className="mt-2 font-mono text-[10px] sm:text-xs">
          <p className="bg-[#FF7A59]/15 px-2 py-1 text-[#FFB5A2]">- Failed jobs retry until they succeed.</p>
          <p className="bg-[#5FD39A]/15 px-2 py-1 text-[#A9EBCB]">+ Failed jobs retry up to three times.</p>
        </div>
      </div>
      <p className="flex gap-2 px-4 pb-4">
        <span className="rounded-md bg-[#5FD39A] px-3 py-1 font-medium text-bsblack">Approve</span>
        <span className="rounded-md border border-bswhite/20 px-3 py-1">Edit draft</span>
      </p>
    </Preview>
  );
}

function ReiPreview() {
  return (
    <Preview label="Illustration of R.E.I. answering a question about this site's code and listing the files it used" tone="rgb(122 167 255 / 0.28)">
      <div className="space-y-3 p-4">
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-none bg-[#7AA7FF]/20 px-3 py-2">
          What draws the reading progress line?
        </p>
        <p className="max-w-[92%] text-bssilver">
          A thin bar inside the menu. It grows with the page&apos;s scroll position using CSS, so it needs no JavaScript.
        </p>
        <p className="border-t border-bswhite/12 pt-3 text-bssilver">Based on</p>
        <p className="flex flex-wrap gap-2 font-mono text-[10px] text-[#A9C6FF] sm:text-xs">
          <span className="rounded-md border border-[#7AA7FF]/40 px-2 py-0.5">NavBar.tsx</span>
          <span className="rounded-md border border-[#7AA7FF]/40 px-2 py-0.5">globals.css</span>
        </p>
      </div>
    </Preview>
  );
}

export default function ProjectVisual({ id }: { id: FeaturedProject["id"] }) {
  if (id === "devhub") return <DevHubPreview />;
  if (id === "rei") return <ReiPreview />;
  return (
    <div className="flex h-full items-center p-5 sm:p-8" style={{ background: "linear-gradient(140deg, rgb(243 122 154 / 0.35), transparent 75%)" }}>
      <Image
        src="/images/Cornelia.png"
        alt="Cornelia Charms home page, with the headline Your Daily Charm Fix beside a photo of handmade charms"
        width={1440}
        height={810}
        sizes="(min-width: 1024px) 600px, 90vw"
        className="w-full rounded-xl border border-bswhite/15 shadow-2xl shadow-black/40"
      />
    </div>
  );
}
