import Link from "next/link";

export default function Home() {
  return (
    <section className="py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-rule">
        Entry No. 001
      </p>
      <h1 className="mt-4 font-display text-5xl italic leading-tight text-ink">
        The unabridged record.
      </h1>
      <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/80">
        Everywhere else, my career gets condensed, trimmed, and summarized
        down to what fits a template. This is the full account — every
        role, every bullet, kept in full — so nothing has to be forgotten
        just because it's no longer recent.
      </p>

      <div className="mt-10 flex gap-6 font-mono text-sm uppercase tracking-widest">
        <Link href="/experience" className="text-ink hover:text-rule">
          Read the full record →
        </Link>
        <Link href="/resume-bank" className="text-faint hover:text-rule">
          Browse the bullet bank →
        </Link>
      </div>
    </section>
  );
}
