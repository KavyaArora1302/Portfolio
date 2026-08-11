import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";
import TiltCard from "./ui/TiltCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Selected work
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.1}>
            <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-line bg-cream-soft p-8 sm:p-10">
              <span className="absolute right-6 top-6 font-mono text-xs text-gold-line">
                0{i + 1}
              </span>

              <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
                {project.tagline}
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink-deep">
                {project.name}
              </h3>
              <p className="mt-4 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2">
                {project.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 font-sans text-sm leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-gold-line bg-cream px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.href}
                className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors group-hover:text-ink-soft"
              >
                View project
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
