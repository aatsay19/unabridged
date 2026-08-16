import { Position } from "@/types/resume";
import TagChip from "@/components/TagChip";

function formatRange(start: string, end: string | null) {
  return `${start} — ${end ?? "present"}`;
}

export default function ExperienceCard({ position }: { position: Position }) {
  return (
    <article className="rule-top py-8 first:rule-top">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl text-ink">{position.title}</h3>
        <span className="whitespace-nowrap font-mono text-xs text-faint">
          {formatRange(position.startDate, position.endDate)}
        </span>
      </div>
      <p className="mt-1 font-mono text-xs uppercase tracking-widest text-rule">
        {position.company} · {position.location}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        <TagChip label={position.locationType} />
        <TagChip label={position.employmentType} />
      </div>

      <ul className="mt-4 space-y-3">
        {position.bullets.map((b) => (
          <li key={b.id} className="flex flex-col gap-1.5">
            <span className="text-[15px] leading-relaxed text-ink/90">
              {b.text}
            </span>
            <span className="flex flex-wrap gap-1.5">
              {b.tags.map((t) => (
                <TagChip key={t} label={t} />
              ))}
            </span>
          </li>
        ))}
      </ul>

      {position.skills.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2 rule-top pt-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-faint">
            Skills:
          </span>
          {position.skills.map((skill) => (
            <TagChip key={skill} label={skill} />
          ))}
        </div>
      )}
    </article>
  );
}
