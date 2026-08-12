import { Trophy } from "lucide-react";
import { achievements } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

export default function Achievements() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Achievements</SectionLabel>
      </Reveal>

      <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="flex items-start gap-3">
              <Trophy size={16} className="mt-1 shrink-0 text-gold" />
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
