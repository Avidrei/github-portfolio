export default function Footer() {
  return (
    <footer className="bg-bsblack max-sm:pb-20 text-sm text-bssilver">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-bswhite/12 py-6">
          <p>&copy; {new Date().getFullYear()} Avidrei. Built with Next.js and Tailwind CSS.</p>
          <a href="#home" className="py-1 pointer-coarse:py-3 transition-colors hover:text-bsaccent">
            Back to top <span aria-hidden="true">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
