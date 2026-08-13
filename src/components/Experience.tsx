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
    <section id="experience" className="mx-auto max-w-3xl px-6 py-16 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Where I&rsquo;ve built things
        </h2>
      </Reveal>

      <div ref={containerRef} className="relative mt-20">
        <div className="absolute left-[5px] top-2 bottom-2 w-px bg-line">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-full origin-top bg-gold"
          />
        </div>

        <div className="flex flex-col gap-16">
          {experience.map((job) => (
            <Reveal key={job.company} y={24} className="relative pl-10">
              <div className="absolute left-[0.5px] top-1.5 h-2.5 w-2.5 rotate-45 border-2 border-gold bg-cream">
                {job.current && (
                  <span className="absolute inset-0.5 rounded-full bg-gold" />
                )}
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                {job.period}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink-deep sm:text-3xl">
                {job.role}
              </h3>
              <p className="mt-1 font-sans text-sm text-muted">
                {job.company} · {job.location}
              </p>

              <ul className="mt-5 space-y-3">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 font-sans text-[15px] leading-relaxed text-muted"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
