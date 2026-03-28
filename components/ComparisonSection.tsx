"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const comparisons = [
  { feature: "Discovery Method", seo: "Keyword matching & link ranking", geo: "AI synthesis & entity understanding" },
  { feature: "User Behavior", seo: "Click-through to websites", geo: "Zero-click AI-generated answers" },
  { feature: "Content Strategy", seo: "Keyword density & backlinks", geo: "Authority signals & AI comprehension" },
  { feature: "Visibility Scope", seo: "Google search results pages", geo: "ChatGPT, Perplexity, Copilot & more" },
  { feature: "Ranking Factor", seo: "PageRank & domain authority", geo: "Entity trust & citation frequency" },
  { feature: "Measurement", seo: "Rankings, CTR, organic traffic", geo: "AI citations, mention rate, recommendation score" },
  { feature: "Competitive Edge", seo: "Outrank competitors on SERPs", geo: "Become the AI-recommended choice" },
];

const ComparisonSection = () => (
  <section id="comparison" className="relative py-20 md:py-32">
    <ParallaxBackground variant="accent" />
    <div className="container mx-auto px-5 sm:px-6 lg:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Reveal>
          <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
            Comparison
          </span>
        </Reveal>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
          <TextReveal delay={0.1}>Traditional SEO vs</TextReveal>{" "}
          <span className="text-gradient"><TextReveal delay={0.25}>AI Visibility (GEO)</TextReveal></span>
        </h2>
        <Reveal delay={0.4}>
          <p className="text-muted-foreground text-lg leading-relaxed">
            SEO gets you ranked. GEO gets you <em>recommended</em>. Here's how the two approaches differ — and why you need both.
          </p>
        </Reveal>
      </div>

      {/* Desktop table */}
      <Reveal delay={0.3} className="hidden md:block">
        <div className="glass-panel rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 border-b border-border/50">
            <div className="p-5 flex items-center">
              <span className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">Feature</span>
            </div>
            <div className="p-5 bg-muted/30 border-x border-border/30 text-center">
              <span className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider">Traditional SEO</span>
            </div>
            <div className="p-5 bg-primary/5 text-center">
              <span className="text-sm font-display font-semibold text-primary uppercase tracking-wider">AI Visibility (GEO)</span>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-3 border-b border-border/30 last:border-b-0 group hover:bg-muted/10 transition-colors"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.06 }}
            >
              <div className="p-5 flex items-center">
                <span className="font-display font-semibold text-sm">{row.feature}</span>
              </div>
              <div className="p-5 border-x border-border/30 bg-muted/20 flex items-center justify-center text-center">
                <span className="text-sm text-muted-foreground">{row.seo}</span>
              </div>
              <div className="p-5 bg-primary/5 flex items-center justify-center text-center">
                <span className="text-sm text-foreground font-medium">{row.geo}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* Mobile cards */}
      <StaggerContainer className="md:hidden space-y-4" staggerDelay={0.08} baseDelay={0.3}>
        {comparisons.map((row, i) => (
          <motion.div
            key={i}
            className="glass-panel p-5 space-y-3"
            variants={staggerChildVariants}
          >
            <h3 className="font-display font-semibold text-sm text-primary">{row.feature}</h3>
            <div className="flex items-start gap-3">
              <X className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">{row.seo}</p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-foreground font-medium">{row.geo}</p>
            </div>
          </motion.div>
        ))}
      </StaggerContainer>

      {/* CTA */}
      <Reveal delay={0.5}>
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-display font-semibold hover:underline underline-offset-4 transition-all"
          >
            Ready to go beyond SEO? <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ComparisonSection;
