"use client";

import { motion, useInView } from "framer-motion";
import SplitSection from "./SplitSection";
import { useRef, useState, useEffect } from "react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const metrics = [
  { label: "Search Ranking Growth", value: 340, suffix: "%", color: "hsl(var(--primary))" },
  { label: "AI Discoverability", value: 95, suffix: "%", color: "hsl(var(--accent))" },
  { label: "Organic Traffic Increase", value: 520, suffix: "%", color: "hsl(var(--glow-primary))" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const GrowthChart = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const bars = [25, 40, 35, 55, 60, 50, 75, 80, 70, 90, 85, 95];

  return (
    <div ref={ref} className="glass-panel p-6 rounded-2xl relative overflow-hidden" role="img" aria-label="Analytics dashboard showing growth metrics">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-display text-muted-foreground tracking-wider">ANALYTICS DASHBOARD</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="text-xs text-primary font-display">LIVE</span>
          </div>
        </div>
        <div className="flex gap-2" aria-label="Time range selector">
          {["1D", "1W", "1M", "1Y"].map((t) => (
            <span
              key={t}
              className={`text-xs font-display px-2 py-1 rounded ${t === "1Y" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end gap-2 h-40 mb-6" aria-hidden="true">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-primary/80 to-primary/30 relative group"
            initial={{ height: 0 }}
            animate={inView ? { height: `${h}%` } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
          >
            <motion.div
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: [0, 1] } : {}}
              transition={{ delay: i * 0.08 + 0.6 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="text-center">
            <div className="text-2xl font-display font-bold" style={{ color: m.color }}>
              <AnimatedCounter target={m.value} suffix={m.suffix} />
            </div>
            <span className="text-xs text-muted-foreground">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/30 rounded-tl" aria-hidden="true" />
      <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/30 rounded-tr" aria-hidden="true" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/30 rounded-bl" aria-hidden="true" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/30 rounded-br" aria-hidden="true" />
    </div>
  );
};

const ImpactSection = () => (
  <div className="relative">
    <ParallaxBackground variant="default" />
    <SplitSection
      id="impact"
      left={
        <div>
          <Reveal>
            <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
              Results
            </span>
          </Reveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
            <TextReveal delay={0.1}>Measurable</TextReveal>{" "}
            <span className="text-gradient"><TextReveal delay={0.2}>Impact</TextReveal></span>{" "}
            <TextReveal delay={0.3}>at Scale</TextReveal>
          </h2>
          <Reveal delay={0.4}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our methodology consistently delivers transformative growth across both traditional search performance and emerging AI discoverability metrics.
            </p>
          </Reveal>

          <StaggerContainer className="space-y-6" staggerDelay={0.12} baseDelay={0.5}>
            {metrics.map((m, i) => (
              <motion.div key={i} variants={staggerChildVariants}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-display font-medium">{m.label}</span>
                  <span className="text-sm font-display font-bold" style={{ color: m.color }}>
                    +<AnimatedCounter target={m.value} suffix={m.suffix} />
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${m.color}, ${m.color}80)` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(m.value / 5.2, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      }
      right={<GrowthChart />}
    />
  </div>
);

export default ImpactSection;
