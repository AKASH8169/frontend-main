"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Globe, Target } from "lucide-react";
import SplitSection from "./SplitSection";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const pillars = [
  { icon: Target, title: "AI-First Strategy", desc: "We engineer your digital presence to be understood, cited, and recommended by AI models." },
  { icon: Globe, title: "Cross-Platform Visibility", desc: "Appear in ChatGPT, Perplexity, Google AI Overviews, Claude, and every major AI surface." },
  { icon: Zap, title: "Compound Growth", desc: "Each optimization compounds — more citations lead to stronger authority and wider reach." },
  { icon: CheckCircle2, title: "Measurable Impact", desc: "Track your AI visibility score, brand mentions, and citation growth with clear reporting." },
];

const SolutionSection = () => (
  <section aria-label="AITERIC's solution for AI visibility" className="relative">
    <ParallaxBackground variant="default" />
    <SplitSection
      id="solution"
      left={
        <div>
          <Reveal>
            <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
              The Solution
            </span>
          </Reveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
            <TextReveal delay={0.1}>Be Found Where</TextReveal>{" "}
            <span className="text-gradient"><TextReveal delay={0.25}>AI Looks First</TextReveal></span>
          </h2>
          <Reveal delay={0.4}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              AITERIC bridges the gap between your brand and AI-powered discovery. We don't just optimize for search engines — we make your brand an authoritative source that AI models trust and recommend.
            </p>
          </Reveal>

          <StaggerContainer className="space-y-4" staggerDelay={0.1} baseDelay={0.5}>
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={i}
                  className="flex items-start gap-4"
                  variants={staggerChildVariants}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      }
      right={
        <div className="relative w-full max-w-md mx-auto">
          <motion.div
            className="glass-panel p-8 rounded-2xl glow-primary"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              {[
                { label: "AI Visibility Score", value: "94%", bar: 94 },
                { label: "Brand Citations", value: "+340%", bar: 85 },
                { label: "AI Recommendation Rate", value: "78%", bar: 78 },
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-display text-muted-foreground">{metric.label}</span>
                    <span className="text-sm font-display font-bold text-primary">{metric.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.bar}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.15, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-8 pt-6 border-t border-border/50 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              <p className="text-xs text-muted-foreground mb-1">Average client results after</p>
              <p className="font-display font-bold text-2xl text-gradient">90 Days</p>
            </motion.div>
          </motion.div>
        </div>
      }
    />
  </section>
);

export default SolutionSection;
