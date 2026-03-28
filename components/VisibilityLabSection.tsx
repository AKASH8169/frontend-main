"use client";

import { motion } from "framer-motion";
import SplitSection from "./SplitSection";
import { Search, Target, Zap, Expand, Activity } from "lucide-react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const steps = [
  { icon: Search, label: "Audit", desc: "Deep analysis of your digital presence and AI visibility gaps." },
  { icon: Target, label: "Strategy", desc: "Custom roadmap built for both search and AI discoverability." },
  { icon: Zap, label: "Optimization", desc: "Implementation of technical, content, and authority signals." },
  { icon: Expand, label: "Expansion", desc: "Scale visibility across emerging AI platforms and engines." },
  { icon: Activity, label: "Monitoring", desc: "Continuous tracking and adaptive optimization cycles." },
];

const LabVisualization = () => (
  <div className="relative w-full max-w-md mx-auto">
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
      {/* Scan line */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent scan-line" aria-hidden="true" />

      <div className="space-y-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.3 }}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center shrink-0"
                  whileInView={{ boxShadow: ["0 0 0px hsl(190 90% 55% / 0)", "0 0 20px hsl(190 90% 55% / 0.3)", "0 0 0px hsl(190 90% 55% / 0)"] }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.8, duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-display text-muted-foreground tracking-wider">PHASE {String(i + 1).padStart(2, "0")}</span>
                    <div className="flex-1 h-px bg-border" aria-hidden="true" />
                    <motion.div
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-display font-semibold text-foreground">{step.label}</span>
                </div>
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <motion.div
                  className="ml-6 w-px h-6 bg-gradient-to-b from-primary/30 to-transparent"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.5 }}
                  style={{ transformOrigin: "top" }}
                  aria-hidden="true"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/30 rounded-tl" aria-hidden="true" />
      <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/30 rounded-tr" aria-hidden="true" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/30 rounded-bl" aria-hidden="true" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/30 rounded-br" aria-hidden="true" />
    </div>
  </div>
);

const VisibilityLabSection = () => (
  <div className="relative">
    <ParallaxBackground variant="accent" />
    <SplitSection
      id="process"
      className="gradient-mesh-bg"
      left={
        <div>
          <Reveal>
            <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
              The Lab
            </span>
          </Reveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
            <TextReveal delay={0.1}>Our</TextReveal>{" "}
            <span className="text-gradient"><TextReveal delay={0.15}>Visibility Lab</TextReveal></span>{" "}
            <TextReveal delay={0.3}>Process</TextReveal>
          </h2>
          <Reveal delay={0.4}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Every engagement follows our proven five-phase methodology — a systematic approach to engineering maximum discoverability across both traditional and AI-powered search ecosystems.
            </p>
          </Reveal>

          <StaggerContainer className="space-y-4" staggerDelay={0.08} baseDelay={0.5}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                variants={staggerChildVariants}
              >
                <span className="text-primary font-display font-bold text-sm mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="font-display font-semibold text-sm">{step.label}</span>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      }
      right={<LabVisualization />}
    />
  </div>
);

export default VisibilityLabSection;
