"use client";

import { useMemo, useState } from "react";
import { experience } from "@/data/experience";
import TagChip from "@/components/TagChip";

export default function ResumeBankPage() {
  const allBullets = useMemo(
    () =>
      experience.flatMap((position) =>
        position.bullets.map((b) => ({
          ...b,
          company: position.company,
          title: position.title,
        }))
      ),
    []
  );

  const allTags = useMemo(
    () => Array.from(new Set(allBullets.flatMap((b) => b.tags))).sort(),
    [allBullets]
  );

  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? allBullets.filter((b) => b.tags.includes(activeTag))
    : allBullets;

  return (
    <section className="py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-rule">
        Bullet Bank
      </p>
      <h1 className="mt-2 font-display text-4xl italic text-ink">
        Every bullet, searchable.
      </h1>
      <p className="mt-3 max-w-xl text-ink/70">
        The raw material for tailored resumes. Filter by tag to pull what's
        relevant.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag(null)}
          className={`rounded-sm border px-2 py-1 font-mono text-[11px] uppercase tracking-wider ${
            activeTag === null
              ? "border-rule text-rule"
              : "border-line text-faint hover:text-rule"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`rounded-sm border px-2 py-1 font-mono text-[11px] uppercase tracking-wider ${
              activeTag === tag
                ? "border-rule text-rule"
                : "border-line text-faint hover:text-rule"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-line">
        {filtered.map((b) => (
          <li key={b.id} className="py-4">
            <p className="text-[15px] leading-relaxed text-ink/90">
              {b.text}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-faint">
                {b.title} · {b.company}
              </span>
              {b.tags.map((t) => (
                <TagChip key={t} label={t} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
