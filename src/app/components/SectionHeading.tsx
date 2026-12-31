export default function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-5">
      <h2 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{title}</h2>
      <span aria-hidden="true" className="h-px max-w-xs flex-1 bg-bswhite/15" />
    </div>
  );
}
