import { GraduationCap } from "lucide-react";
import { education } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-28 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Education</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Where it started
        </h2>
      </Reveal>

      <div className="mt-16 flex flex-col gap-6">
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 0.1}>
            <div className="flex flex-col gap-6 rounded-2xl border border-line bg-cream-soft p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="flex gap-5">
                <GraduationCap className="mt-1 shrink-0 text-gold" size={28} />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                    {item.period}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-ink-deep sm:text-4xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 font-sans text-muted">{item.school}</p>
                </div>
              </div>
              <p className="whitespace-nowrap font-serif text-4xl text-ink sm:pl-6">
                {item.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
