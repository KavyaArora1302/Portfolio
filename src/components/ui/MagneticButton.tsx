"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { ReactNode, MouseEvent } from "react";

export default function MagneticButton({
  children,
  href,
  className = "",
  variant = "solid",
}: {
  children: ReactNode;
  href: string;
  className?: string;
  variant?: "solid" | "outline";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    variant === "solid"
      ? "bg-ink text-cream-soft hover:bg-ink-soft"
      : "border border-ink text-ink hover:bg-ink hover:text-cream-soft";

  return (
    <motion.a
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${base} ${className}`}
    >
      {children}
    </motion.a>
  );
}
