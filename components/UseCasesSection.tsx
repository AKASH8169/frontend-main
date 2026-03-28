"use client";

import { motion } from "framer-motion";
import { Building2, ShoppingBag, Stethoscope, GraduationCap, Scale, Rocket } from "lucide-react";
import { TextReveal, Reveal, StaggerContainer, staggerChildVariants } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const useCases = [
  { icon: Rocket, title: "SaaS & Tech", desc: "Ensure AI assistants recommend your product when users ask for software solutions in your category." },
  { icon: ShoppingBag, title: "E-Commerce", desc: "Get your products cited in AI shopping recommendations and comparison queries." },
  { icon: Stethoscope, title: "Healthcare", desc: "Build AI trust for medical practices so patients find you through AI health queries." },
  { icon: Building2, title: "Professional Services", desc: "Law firms, agencies, and consultancies — appear when AI recommends experts in your field." },
  { icon: GraduationCap, title: "Education", desc: "Position your institution as the go-to recommendation for learning and certification queries." },
  { icon: Scale, title: "Finance & Legal", desc: "Become the trusted source AI models cite for financial advice and legal guidance." },
];

const UseCasesSection = () => (
  <section id="usecases" className="relative py-20 md:py-32">
    <ParallaxBackground variant="alt" />
    <div className="container mx-auto px-5 sm:px-6 lg:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Reveal>
          <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
            Use Cases
          </span>
        </Reveal>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
          <TextReveal delay={0.1}>Built for Every</TextReveal>{" "}
          <span className="text-gradient"><TextReveal delay={0.25}>Industry</TextReveal></span>
        </h2>
        <Reveal delay={0.4}>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From startups to enterprises, AITERIC helps brands across industries dominate AI-powered discovery.
          </p>
        </Reveal>
      </div>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08} baseDelay={0.3}>
        {useCases.map((useCase, i) => {
          const Icon = useCase.icon;
          return (
            <motion.div
              key={i}
              className="glass-panel p-6 group hover:border-primary/30 hover:glow-primary transition-all duration-300"
              variants={staggerChildVariants}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{useCase.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{useCase.desc}</p>
            </motion.div>
          );
        })}
      </StaggerContainer>
    </div>
  </section>
);

export default UseCasesSection;
