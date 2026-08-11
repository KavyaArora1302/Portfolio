import { GraduationCap, Trophy } from "lucide-react";
import { achievements, education } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

export default function AchievementsEducation() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <SectionLabel>Achievements</SectionLabel>
          </Reveal>
          <div className="mt-10 space-y-6">
            {achievements.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="flex gap-4 rounded-xl border border-line bg-cream-soft p-5">
                  <Trophy className="mt-0.5 shrink-0 text-gold" size={20} />
                  <div>
                    <h3 className="font-serif text-lg text-ink-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <SectionLabel>Education</SectionLabel>
          </Reveal>
          <div className="mt-10 space-y-6">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.1}>
                <div className="flex gap-4 rounded-xl border border-line bg-cream-soft p-5">
                  <GraduationCap className="mt-0.5 shrink-0 text-gold" size={20} />
                  <div>
                    <h3 className="font-serif text-lg text-ink-deep">
                      {item.degree}
                    </h3>
                    <p className="mt-1 font-sans text-sm text-muted">
                      {item.school}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-gold">
                      {item.period} · {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
