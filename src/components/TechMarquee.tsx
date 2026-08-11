const ITEMS = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "AWS",
  "MongoDB",
  "Redux",
  "Express.js",
  "Docker",
  "System Design",
];

export default function TechMarquee() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-line bg-cream-soft py-4">
      <div className="flex w-max animate-marquee gap-10">
        {[...loop, ...loop].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-sm uppercase tracking-[0.3em] text-ink/60"
          >
            {item}
            <span className="text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
