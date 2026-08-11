"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { experience } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Where I&rsquo;ve built things
        </h2>
      </Reveal>

      <div ref={containerRef} className="relative mt-20">
        <div className="absolute left-[7px] top-0 bottom-0 w-px bg-line sm:left-1/2 sm:-translate-x-1/2">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-full origin-top bg-gold"
          />
        </div>

        <div className="flex flex-col gap-16">
          {experience.map((job, i) => {
            const alignRight = i % 2 === 1;
            return (
              <div
                key={job.company}
                className="relative grid grid-cols-1 gap-6 pl-10 sm:grid-cols-2 sm:gap-0 sm:pl-0"
              >
                <div className="absolute left-0 top-1.5 h-3.5 w-3.5 -translate-x-[calc(50%-0.5px)] rotate-45 border-2 border-gold bg-cream sm:left-1/2">
                  {job.current && (
                    <span className="absolute inset-0.5 rounded-full bg-gold" />
                  )}
                </div>

                <div className={alignRight ? "sm:order-2 sm:pl-14" : "sm:pr-14 sm:text-right"}>
                  <Reveal y={20}>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                      {job.period}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ink-deep">
                      {job.role}
                    </h3>
                    <p className="mt-1 font-sans text-sm text-muted">
                      {job.company} · {job.location}
                    </p>
                  </Reveal>
                </div>

                <div className={alignRight ? "sm:order-1 sm:pr-14" : "sm:pl-14"}>
                  <Reveal y={20} delay={0.1}>
                    <ul className="space-y-3">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="font-sans text-sm leading-relaxed text-muted sm:text-[15px]"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-gold-line bg-cream-soft px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
