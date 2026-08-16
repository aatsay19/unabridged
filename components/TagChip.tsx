export default function TagChip({ label }: { label: string }) {
  return (
    <span className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-faint">
      {label}
    </span>
  );
}
