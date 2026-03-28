"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, CSSProperties } from "react";

interface FloatingElementProps {
  speed: number;
  className: string;
  style: CSSProperties;
}

const FloatingElement = ({ speed, className, style }: FloatingElementProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * -120, speed * 120]);

  return (
    <motion.div
      ref={ref}
      className={`absolute will-change-transform ${className}`}
      style={{ ...style, y }}
    />
  );
};

export const ParallaxBackground = ({
  variant = "default",
}: {
  variant?: "default" | "alt" | "accent";
}) => {
  const configs = {
    default: [
      { speed: 0.2, className: "w-72 h-72 rounded-full bg-primary/5 blur-3xl", style: { top: "10%", left: "-5%" } },
      { speed: -0.15, className: "w-48 h-48 rounded-full bg-accent/5 blur-3xl", style: { bottom: "15%", right: "5%" } },
      { speed: 0.35, className: "w-20 h-20 border border-primary/10 rounded-full", style: { top: "20%", right: "12%" } },
      { speed: -0.25, className: "w-14 h-14 border border-accent/10 rotate-45", style: { bottom: "25%", left: "8%" } },
      { speed: 0.15, className: "w-3 h-3 rounded-full bg-primary/20", style: { top: "60%", right: "25%" } },
      { speed: -0.1, className: "w-2 h-2 rounded-full bg-accent/20", style: { top: "30%", left: "20%" } },
    ],
    alt: [
      { speed: -0.2, className: "w-80 h-80 rounded-full bg-accent/5 blur-3xl", style: { top: "5%", right: "-8%" } },
      { speed: 0.25, className: "w-56 h-56 rounded-full bg-primary/5 blur-3xl", style: { bottom: "10%", left: "-3%" } },
      { speed: -0.3, className: "w-16 h-16 border border-primary/10 rounded-xl rotate-12", style: { top: "35%", left: "5%" } },
      { speed: 0.2, className: "w-24 h-24 border border-accent/10 rounded-full", style: { bottom: "20%", right: "10%" } },
      { speed: -0.15, className: "w-4 h-4 rounded-full bg-primary/15", style: { top: "50%", left: "30%" } },
    ],
    accent: [
      { speed: 0.15, className: "w-64 h-64 rounded-full bg-primary/[0.04] blur-3xl", style: { top: "0%", left: "10%" } },
      { speed: -0.2, className: "w-40 h-40 rounded-full bg-accent/[0.04] blur-3xl", style: { bottom: "5%", right: "15%" } },
      { speed: 0.35, className: "w-12 h-12 border border-primary/10 rotate-45 rounded-sm", style: { top: "25%", right: "8%" } },
      { speed: -0.1, className: "w-6 h-6 rounded-full bg-accent/15", style: { bottom: "35%", left: "15%" } },
      { speed: 0.2, className: "w-3 h-3 rounded-full bg-primary/20", style: { top: "70%", right: "30%" } },
    ],
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {configs[variant].map((el, i) => (
        <FloatingElement key={i} speed={el.speed} className={el.className} style={el.style} />
      ))}
    </div>
  );
};
