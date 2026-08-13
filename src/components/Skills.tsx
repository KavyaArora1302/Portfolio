"use client";

import { motion } from "motion/react";
import { skills } from "@/data/resume";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const tag = {
  hidden: { opacity: 0, y: 10, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <Reveal className="text-center">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl text-ink-deep sm:text-5xl">
          Tools of the trade
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-12 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.label}>
            <Reveal>
              <h3 className="font-serif text-xl text-ink">{group.label}</h3>
              <span className="mt-2 block h-px w-10 bg-gold" />
            </Reveal>
            <motion.div
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-5 flex flex-wrap gap-2.5"
            >
              {group.items.map((item) => (
                <motion.span
                  key={item}
                  variants={tag}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="rounded-full border border-gold-line bg-cream-soft px-3.5 py-1.5 font-mono text-xs text-ink/75 transition-colors hover:border-gold hover:text-ink"
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
