import { experience } from "@/data/experience";
import ExperienceCard from "@/components/ExperienceCard";

export default function ExperiencePage() {
  return (
    <section className="py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-rule">
        Full Record
      </p>
      <h1 className="mt-2 font-display text-4xl italic text-ink">
        Work history, unabridged.
      </h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Every role, every bullet — nothing condensed for a two-page limit.
      </p>

      <div className="mt-10">
        {experience.map((position) => (
          <ExperienceCard key={position.id} position={position} />
        ))}
      </div>
    </section>
  );
}
