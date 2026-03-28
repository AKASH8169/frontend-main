"use client";

import { motion } from "framer-motion";
import SplitSection from "./SplitSection";
import { TextReveal, Reveal } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const phases = [
  { year: "2000s", title: "Traditional Search", desc: "Keyword matching and link-based ranking dominated discovery.", color: "hsl(var(--muted-foreground))" },
  { year: "2010s", title: "AI-Enhanced Search", desc: "Machine learning began understanding intent and context.", color: "hsl(var(--accent))" },
  { year: "Now", title: "Intelligent Discovery", desc: "AI engines synthesize answers, reshaping how brands are found.", color: "hsl(var(--primary))" },
];

const EvolutionTimeline = () => (
  <div className="relative w-full max-w-md mx-auto">
    <motion.div
      className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-muted via-accent to-primary"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5 }}
      style={{ transformOrigin: "top" }}
      aria-hidden="true"
    />

    {phases.map((phase, i) => (
      <motion.div
        key={i}
        className="relative pl-20 pb-16 last:pb-0"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.3 + 0.5, duration: 0.6 }}
      >
        <motion.div
          className="absolute left-6 w-5 h-5 rounded-full border-2"
          style={{ borderColor: phase.color, top: "4px" }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.3 + 0.3, type: "spring" }}
          aria-hidden="true"
        >
          <div className="absolute inset-1 rounded-full" style={{ backgroundColor: phase.color }} />
        </motion.div>

        <span className="text-xs font-display font-semibold text-muted-foreground tracking-widest uppercase">{phase.year}</span>
        <h3 className="text-xl font-display font-bold mt-1 mb-2" style={{ color: phase.color }}>{phase.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{phase.desc}</p>
      </motion.div>
    ))}

    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1.5 h-1.5 rounded-full bg-primary/40"
        style={{ left: `${10 + i * 5}%`, top: `${20 + i * 15}%` }}
        animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        aria-hidden="true"
      />
    ))}
  </div>
);

const SearchEvolutionSection = () => (
  <section aria-label="The evolution of search from traditional SEO to AI-driven Generative Engine Optimization" className="relative">
    <ParallaxBackground variant="default" />
    <SplitSection
      id="evolution"
      className="gradient-mesh-bg"
      left={
        <div>
          <Reveal>
            <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
              The Shift
            </span>
          </Reveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
            <TextReveal delay={0.1}>Search Is</TextReveal>{" "}
            <span className="text-gradient"><TextReveal delay={0.2}>Evolving</TextReveal></span>
            <TextReveal delay={0.3}>.</TextReveal>
            <br />
            <TextReveal delay={0.35}>Are You?</TextReveal>
          </h2>
          <Reveal delay={0.5}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              The way people discover information has fundamentally changed. AI-powered engines don't just rank pages — they <em>synthesize answers</em>, recommend solutions, and shape perception. Brands that fail to adapt risk becoming invisible to the next generation of search.
            </p>
          </Reveal>
          <Reveal delay={0.65}>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Generative Engine Optimization (GEO)</strong> ensures your brand is woven into the fabric of AI-generated responses — not just indexed, but truly understood and recommended by models like ChatGPT, Google AI Overviews, and Perplexity.
            </p>
          </Reveal>
        </div>
      }
      right={<EvolutionTimeline />}
    />
  </section>
);

export default SearchEvolutionSection;
