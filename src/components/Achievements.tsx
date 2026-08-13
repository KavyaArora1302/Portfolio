"use client";

import { motion } from "motion/react";
import { Code2, Trophy } from "lucide-react";
import { achievements } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

const ICONS = [Trophy, Code2];

export default function Achievements() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Achievements</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Milestones worth mentioning
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-10 sm:grid-cols-2">
        {achievements.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-cream-soft px-8 py-12 text-center"
            >
              <div className="relative flex h-20 w-20 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-dotted border-gold-line" />
                <span className="absolute inset-2 rounded-full border-2 border-gold" />
                <Icon size={28} className="text-gold" />
              </div>
              <h3 className="font-serif text-2xl leading-snug text-ink-deep">
                {item.title}
              </h3>
              <p className="max-w-xs font-sans text-base leading-relaxed text-muted">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
