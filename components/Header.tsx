import Image from "next/image";
import Link from "next/link";

const NAV = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Caamo Labs — home" className="shrink-0">
          <Image
            src="/logo-light.webp"
            alt="Caamo Labs"
            width={2240}
            height={1120}
            priority
            className="h-11 w-auto"
          />
        </Link>
        <nav aria-label="Sections" className="flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-terra-soft hover:text-terra-dark"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://www.youtube.com/@CaamoLabs"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-terra-soft hover:text-terra-dark"
          >
            YouTube ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
