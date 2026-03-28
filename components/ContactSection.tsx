"use client";

import { motion } from "framer-motion";
import SplitSection from "./SplitSection";
import GlowButton from "./GlowButton";
import { ArrowRight, Mail, MessageSquare, Building } from "lucide-react";
import { useState } from "react";
import { TextReveal, Reveal } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";

const ContactSection = () => {
  const [focused, setFocused] = useState<string | null>(null);

  const fields = [
    { id: "name", label: "Full Name", icon: Building, type: "text" },
    { id: "email", label: "Email Address", icon: Mail, type: "email" },
    { id: "message", label: "Tell us about your goals", icon: MessageSquare, type: "textarea" },
  ];

  return (
    <div className="relative">
      <ParallaxBackground variant="alt" />
      <SplitSection
        id="contact"
        className="gradient-mesh-bg"
        left={
          <div>
            <Reveal>
              <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
                Get Started
              </span>
            </Reveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
              <TextReveal delay={0.1}>Ready to</TextReveal>{" "}
              <span className="text-gradient">
                <TextReveal delay={0.2}>Transform</TextReveal>
              </span>{" "}
              <TextReveal delay={0.3}>Your Visibility?</TextReveal>
            </h2>
            <Reveal delay={0.4}>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                The future of search won&apos;t wait. Every day without GEO optimization is a day
                your competitors gain ground in AI-powered discovery. Let&apos;s change that.
              </p>
            </Reveal>
          </div>
        }
        right={
          <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent scan-line pointer-events-none" />

            <motion.div
              className="absolute inset-0 opacity-30 pointer-events-none"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 80%, hsl(190 90% 55% / 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 20%, hsl(225 80% 65% / 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 80%, hsl(190 90% 55% / 0.1) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <form
              className="relative z-10 space-y-5"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Contact form — Schedule a Consultation"
            >
              <h3 className="font-display font-bold text-xl mb-6">Schedule a Consultation</h3>

              {fields.map((field, i) => {
                const Icon = field.icon;
                const isActive = focused === field.id;
                return (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                  >
                    <label
                      htmlFor={field.id}
                      className="text-xs font-display text-muted-foreground tracking-wider uppercase mb-1.5 block"
                    >
                      {field.label}
                    </label>
                    <div
                      className={`relative rounded-xl border transition-all duration-300 ${
                        isActive ? "border-primary/50 glow-primary" : "border-border"
                      }`}
                    >
                      <Icon
                        className={`absolute left-3 top-3 w-4 h-4 transition-colors ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                        aria-hidden="true"
                      />
                      {field.type === "textarea" ? (
                        <textarea
                          id={field.id}
                          name={field.id}
                          className="w-full bg-transparent pl-10 pr-4 py-3 text-sm outline-none resize-none font-body text-foreground placeholder:text-muted-foreground"
                          rows={3}
                          placeholder={field.label}
                          onFocus={() => setFocused(field.id)}
                          onBlur={() => setFocused(null)}
                        />
                      ) : (
                        <input
                          id={field.id}
                          name={field.id}
                          type={field.type}
                          className="w-full bg-transparent pl-10 pr-4 py-3 text-sm outline-none font-body text-foreground placeholder:text-muted-foreground"
                          placeholder={field.label}
                          onFocus={() => setFocused(field.id)}
                          onBlur={() => setFocused(null)}
                        />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <GlowButton className="w-full">
                  Begin Visibility Transformation
                  <ArrowRight className="w-5 h-5" />
                </GlowButton>
              </motion.div>
            </form>

            {/* Corner accents */}
            <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/30 rounded-tl" />
            <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/30 rounded-tr" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/30 rounded-bl" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/30 rounded-br" />
          </div>
        }
      />
    </div>
  );
};

export default ContactSection;
