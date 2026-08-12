import { profile, skills } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

const techCount = skills.flatMap((group) => group.items).length;
const techStat = `${Math.floor(techCount / 5) * 5}+`;

const STATS = [
  { value: "1,000+", label: "Users In Production" },
  { value: "300+", label: "DSA Problems Solved" },
  { value: techStat, label: "Technologies Used" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <Reveal>
        <SectionLabel>About</SectionLabel>
      </Reveal>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl leading-tight text-ink-deep sm:text-4xl">
            A software engineer who cares as much about the last 10% as the
            first 90.
          </h2>
          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="grid grid-cols-1 gap-6 border-l border-line pl-8 sm:grid-cols-3 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl text-ink">{stat.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
