"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/data/resume";
import Divider from "./ui/Divider";
import MagneticButton from "./ui/MagneticButton";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(SplitText);
    if (!headlineRef.current) return;

    const split = new SplitText(headlineRef.current, { type: "chars" });
    gsap.set(split.chars, { yPercent: 130, rotate: 6, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(split.chars, {
      yPercent: 0,
      rotate: 0,
      opacity: 1,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.035,
    });

    return () => {
      tl.kill();
      split.revert();
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-mono text-xs uppercase tracking-[0.4em] text-gold"
      >
        Software Engineer · {profile.location}
      </motion.p>

      <h1
        ref={headlineRef}
        className="mt-6 text-center font-serif text-[15vw] font-bold leading-[0.95] text-ink-deep sm:text-[9vw] lg:text-[7.5rem]"
      >
        {profile.name}
      </h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
      >
        <Divider className="mt-8 mb-8" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.25 }}
        className="max-w-xl text-balance text-center font-serif text-xl italic text-muted sm:text-2xl"
      >
        Building reliable, user-focused software — one clean commit at a time.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <MagneticButton href="#projects" variant="solid">
          View My Work <ArrowRight size={14} />
        </MagneticButton>
        <MagneticButton href="#contact" variant="outline">
          Get In Touch
        </MagneticButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.9 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-gold" />
        </motion.span>
      </motion.div>
    </section>
  );
}
