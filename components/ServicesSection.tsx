"use client";

import { motion } from "framer-motion";
import SplitSection from "./SplitSection";
import { Brain, BarChart3, FileCode2, Settings2, Shield } from "lucide-react";
import { useState } from "react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const services = [
  { icon: Brain, title: "GEO Optimization", desc: "Make your brand discoverable in AI-generated answers and recommendations across LLMs." },
  { icon: BarChart3, title: "SEO Growth Strategy", desc: "Data-driven search strategies that compound organic traffic and authority over time." },
  { icon: FileCode2, title: "AI Content Engineering", desc: "Content architectured for both human engagement and AI comprehension." },
  { icon: Settings2, title: "Technical Visibility Optimization", desc: "Infrastructure-level optimizations for crawlability, speed, and structured data." },
  { icon: Shield, title: "Authority Signal Building", desc: "Strategic authority development through citations, mentions, and trust signals." },
];

const ServiceModules = ({ activeIndex }: { activeIndex: number }) => (
  <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center" aria-hidden="true">
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
      {services.map((_, i) => {
        const angle = (i / services.length) * Math.PI * 2 - Math.PI / 2;
        const x = 200 + Math.cos(angle) * 130;
        const y = 200 + Math.sin(angle) * 130;
        return (
          <motion.line
            key={i}
            x1="200" y1="200" x2={x} y2={y}
            stroke={i === activeIndex ? "hsl(190 90% 42% / 0.5)" : "hsl(190 90% 42% / 0.1)"}
            strokeWidth={i === activeIndex ? "2" : "1"}
            strokeDasharray="4 4"
            transition={{ duration: 0.3 }}
          />
        );
      })}
    </svg>

    <motion.div
      className="absolute glass-panel w-20 h-20 rounded-full flex items-center justify-center glow-primary z-10"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
    >
      <span className="font-display font-bold text-primary text-xs">AITERIC</span>
    </motion.div>

    {services.map((service, i) => {
      const angle = (i / services.length) * Math.PI * 2 - Math.PI / 2;
      const x = 50 + Math.cos(angle) * 32;
      const y = 50 + Math.sin(angle) * 32;
      const Icon = service.icon;
      const isActive = i === activeIndex;

      return (
        <motion.div
          key={i}
          className={`absolute glass-panel p-3 rounded-xl cursor-pointer transition-all duration-300 ${isActive ? "glow-primary scale-110" : "hover:scale-105"}`}
          style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, type: "spring" }}
        >
          <Icon className={`w-6 h-6 ${isActive ? "text-primary" : "text-muted-foreground"} transition-colors`} />
        </motion.div>
      );
    })}
  </div>
);

const ServicesSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="AITERIC AI visibility and GEO services" className="relative">
      <ParallaxBackground variant="alt" />
      <SplitSection
        id="services"
        left={
          <div>
            <Reveal>
              <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
                Services
              </span>
            </Reveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-10 leading-tight">
              <TextReveal delay={0.1}>Precision Tools for</TextReveal>{" "}
              <span className="text-gradient"><TextReveal delay={0.3}>Digital Dominance</TextReveal></span>
            </h2>

            <StaggerContainer className="space-y-3" staggerDelay={0.08} baseDelay={0.3}>
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={i}
                    className={`glass-panel p-5 cursor-pointer transition-all duration-300 ${i === active ? "glow-primary border-primary/30" : "hover:border-primary/20"}`}
                    onMouseEnter={() => setActive(i)}
                    variants={staggerChildVariants}
                  >
                    <div className="flex items-start gap-4">
                      <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${i === active ? "text-primary" : "text-muted-foreground"} transition-colors`} aria-hidden="true" />
                      <div>
                        <h3 className="font-display font-semibold mb-1">{service.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </StaggerContainer>
          </div>
        }
        right={<ServiceModules activeIndex={active} />}
      />
    </section>
  );
};

export default ServicesSection;
