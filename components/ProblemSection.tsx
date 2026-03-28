"use client";

import { motion } from "framer-motion";
import { AlertTriangle, EyeOff, TrendingDown, Search } from "lucide-react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const problems = [
  { icon: EyeOff, title: "AI Blindspots", desc: "Your brand doesn't appear in AI-generated answers, losing visibility to competitors who do." },
  { icon: TrendingDown, title: "Declining Organic Reach", desc: "Traditional SEO alone can't keep up as AI overviews absorb clicks before users reach your site." },
  { icon: Search, title: "Zero-Click Searches", desc: "Over 60% of searches now end without a click — AI answers the question directly." },
  { icon: AlertTriangle, title: "Reputation Risk", desc: "Without optimization, AI models may misrepresent your brand or recommend competitors instead." },
];

const ProblemSection = () => (
  <section id="problem" className="relative py-20 md:py-32">
    <ParallaxBackground variant="accent" />
    <div className="container mx-auto px-5 sm:px-6 lg:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Reveal>
          <span className="inline-block text-sm font-display font-semibold text-destructive tracking-widest uppercase mb-4">
            The Problem
          </span>
        </Reveal>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
          <TextReveal delay={0.1}>Your Brand Is</TextReveal>{" "}
          <span className="text-destructive"><TextReveal delay={0.25}>Disappearing</TextReveal></span>
          <TextReveal delay={0.35}> From Discovery</TextReveal>
        </h2>
        <Reveal delay={0.4}>
          <p className="text-muted-foreground text-lg leading-relaxed">
            AI is reshaping how people find information. If your brand isn't optimized for this new landscape, you're already falling behind.
          </p>
        </Reveal>
      </div>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1} baseDelay={0.3}>
        {problems.map((problem, i) => {
          const Icon = problem.icon;
          return (
            <motion.div
              key={i}
              className="glass-panel p-6 text-center group hover:border-destructive/30 transition-colors"
              variants={staggerChildVariants}
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-destructive/20 transition-colors">
                <Icon className="w-6 h-6 text-destructive" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{problem.desc}</p>
            </motion.div>
          );
        })}
      </StaggerContainer>
    </div>
  </section>
);

export default ProblemSection;
