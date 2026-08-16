import { projects } from "@/data/projects";
import TagChip from "@/components/TagChip";

export default function ProjectsPage() {
  return (
    <section className="py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-rule">
        Projects
      </p>
      <h1 className="mt-2 font-display text-4xl italic text-ink">
        Things built outside of work.
      </h1>

      <div className="mt-10 space-y-8">
        {projects.map((p) => (
          <article key={p.id} className="rule-top py-6">
            <h3 className="font-display text-xl text-ink">{p.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
              {p.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {p.tags.map((t) => (
                <TagChip key={t} label={t} />
              ))}
            </div>
            <div className="mt-3 flex gap-4 font-mono text-xs uppercase tracking-widest">
              {p.url && (
                <a href={p.url} className="text-ink hover:text-rule">
                  Live →
                </a>
              )}
              {p.repoUrl && (
                <a href={p.repoUrl} className="text-faint hover:text-rule">
                  Source →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
