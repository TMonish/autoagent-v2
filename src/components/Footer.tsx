import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#D2D2D7] bg-white dark:border-[#333333] dark:bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-[#6E6E73] dark:text-[#a0a0a0]">AutoAgent © 2025</p>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy"
            className="text-sm text-[#6E6E73] transition-colors hover:text-[#1D1D1F] dark:text-[#a0a0a0] dark:hover:text-white"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-[#6E6E73] transition-colors hover:text-[#1D1D1F] dark:text-[#a0a0a0] dark:hover:text-white"
          >
            Terms
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#6E6E73] transition-colors hover:text-[#1D1D1F] dark:text-[#a0a0a0] dark:hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
