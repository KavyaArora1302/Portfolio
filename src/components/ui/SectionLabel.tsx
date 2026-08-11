export default function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center justify-center gap-3 text-gold">
      <span className="h-px w-8 bg-gold-line" />
      <span className="font-mono text-xs tracking-[0.35em] uppercase">{children}</span>
      <span className="h-px w-8 bg-gold-line" />
    </div>
  );
}
