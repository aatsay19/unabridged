import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Index" },
  { href: "/experience", label: "Full Record" },
  { href: "/resume-bank", label: "Bullet Bank" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  return (
    <header className="rule-bottom bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-baseline justify-between px-6 py-6">
        <Link
          href="/"
          className="font-display text-xl italic tracking-tight text-ink"
        >
          Unabridged
        </Link>
        <nav className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-widest text-faint">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-rule">
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
