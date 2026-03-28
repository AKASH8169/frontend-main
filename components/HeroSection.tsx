"use client";

import { motion } from "framer-motion";
import GlowButton from "./GlowButton";
import NetworkVisualization from "./NetworkVisualization";
import SplitSection from "./SplitSection";
import { ArrowRight } from "lucide-react";
import { TextReveal, Reveal, TypingCursor } from "./TextReveal";

const HeroSection = () => {
  return (
    <section aria-label="AITERIC — AI Visibility Agency" className="relative overflow-hidden gradient-mesh-bg pt-20 md:pt-24">
      {/* Animated grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.05) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary) / 0.05) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          animation: "gridPulse 4s ease-in-out infinite",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl will-change-transform"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ top: "-10%", right: "10%" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-accent/5 blur-3xl will-change-transform"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ bottom: "10%", left: "5%" }}
        aria-hidden="true"
      />

      <SplitSection
        left={
          <div className="py-20 lg:py-0">
            <Reveal delay={0.2}>
              <div className="inline-flex items-center gap-2 glass-panel px-4 py-2 mb-8">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                <span className="text-sm font-display text-muted-foreground">Next-Gen AI Visibility Platform</span>
              </div>
            </Reveal>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              <TextReveal delay={0.3}>
                Control How AI and Search Engines
              </TextReveal>{" "}
              <span className="text-gradient">
                <TextReveal delay={0.7}>
                  Discover Your Brand
                </TextReveal>
                <TypingCursor delay={1.2} />
              </span>
            </h1>

            <Reveal delay={0.9}>
              <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
                <strong>AITERIC</strong> is an <em>AI visibility agency</em> that transforms how brands are discovered across search engines and AI-driven platforms
                through expert <abbr title="Search Engine Optimization">SEO</abbr> and <abbr title="Generative Engine Optimization">GEO</abbr> — ensuring your business is cited and recommended by large language models.
              </p>
            </Reveal>

            <Reveal delay={1.1}>
              <GlowButton>
                Enter the Future of Visibility
                <ArrowRight className="w-5 h-5" />
              </GlowButton>
            </Reveal>
          </div>
        }
        right={<NetworkVisualization />}
      />
    </section>
  );
};

export default HeroSection;
