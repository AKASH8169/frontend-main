"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  Phone, Mail, MapPin, ArrowRight,
  Facebook, Instagram, Twitter, Linkedin, Youtube,
  Search, Cpu, Globe, MapPinned, Share2, Megaphone, Code2,
} from "lucide-react";

const quickLinks = [
  { label: "Home",           href: "/"          },
  { label: "About Us",       href: "#evolution" },
  { label: "Free SEO Audit", href: "#contact"   },
  { label: "Services",       href: "#services"  },
  { label: "FAQ",            href: "#faq"       },
  { label: "Contact",        href: "#contact"   },
];

const services = [
  { icon: MapPinned,  label: "Local SEO & Google Maps"       },
  { icon: Search,     label: "AEO — AI Search Optimization"  },
  { icon: Globe,      label: "GEO — AI Recommendations"      },
  { icon: Cpu,        label: "GBP — Google Business Profile" },
  { icon: Share2,     label: "Social Media Management"       },
  { icon: Megaphone,  label: "Lead Ads (Meta & Google)"      },
  { icon: Code2,      label: "Website Development"           },
];

const socials = [
  { icon: Facebook,  label: "Facebook",    href: "#" },
  { icon: Instagram, label: "Instagram",   href: "#" },
  { icon: Twitter,   label: "Twitter / X", href: "#" },
  { icon: Linkedin,  label: "LinkedIn",    href: "#" },
  { icon: Youtube,   label: "YouTube",     href: "#" },
];

const aiPlatforms = [
  "ChatGPT","Perplexity","Google AI","Microsoft Copilot",
  "Claude AI","Gemini","Meta AI","You.com","Grok","Bing AI",
  "SGE","Kagi","Brave Leo","Phind","Arc Browser","Andi","Neeva",
];

const Fade = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {children}
  </motion.div>
);

const FooterSection = () => {
  const [email, setEmail] = useState("");

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "hsl(220 25% 5%)", borderTop: "1px solid hsl(220 20% 14%)" }}
    >
      {/* Dot-grid bg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 pt-16 pb-10 relative z-10">
        {/* Main 4-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand + Contact */}
          <Fade delay={0} className="space-y-6">
            <div>
              <Image src="/assets/logo.png" alt="AITERIC" width={200} height={52} className="h-10 w-auto mb-3" />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                An AI-first visibility agency helping brands get discovered, cited, and recommended across search engines and AI-powered platforms.
              </p>
            </div>

            <ul className="space-y-3">
              {[
                { icon: Phone, text: "+91 00000 00000", href: "tel:+910000000000" },
                { icon: Mail,  text: "hello@aiteric.com", href: "mailto:hello@aiteric.com" },
                { icon: MapPin,text: "Remote-first · Worldwide", href: null },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  {href ? (
                    <a href={href} className="flex items-start gap-3 group">
                      <span className="mt-0.5 w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                      </span>
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
                    </a>
                  ) : (
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                      </span>
                      <span className="text-sm text-muted-foreground">{text}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex gap-2 pt-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-primary transition-all"
                  whileHover={{ y: -3 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </Fade>

          {/* Quick Links */}
          <Fade delay={0.1}>
            <h3 className="text-xs font-display font-semibold text-muted-foreground tracking-widest uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                    <ArrowRight className="w-3 h-3 text-primary/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Fade>

          {/* Our Services */}
          <Fade delay={0.2}>
            <h3 className="text-xs font-display font-semibold text-muted-foreground tracking-widest uppercase mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <a href="#services" className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <Icon className="w-3.5 h-3.5 text-primary/60 group-hover:text-primary shrink-0 transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Fade>

          {/* Newsletter + Free audit */}
          <Fade delay={0.3} className="space-y-5">
            {/* Newsletter card */}
            <div className="rounded-xl p-5" style={{ background: "hsl(220 25% 9%)", border: "1px solid hsl(220 20% 16%)" }}>
              <h4 className="font-display font-semibold text-sm text-foreground mb-1">Get free GEO tips</h4>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                Practical AI visibility tips for brands, once a month.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email for newsletter"
                  className="flex-1 min-w-0 bg-background/40 border border-border/60 rounded-lg px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
                />
                <button
                  aria-label="Subscribe"
                  onClick={() => setEmail("")}
                  className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground hover:opacity-90 transition-opacity shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Free audit CTA card */}
            <div className="rounded-xl p-5 relative overflow-hidden" style={{ background: "hsl(220 25% 9%)", border: "1px solid hsl(190 90% 42% / 0.3)" }}>
              <div aria-hidden="true" className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20" style={{ background: "hsl(var(--primary))" }} />
              <h4 className="font-display font-semibold text-sm text-foreground mb-1 relative z-10">
                Free audit — no strings
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 relative z-10">
                We audit your AI presence and tell you exactly what&apos;s missing. Takes 30 minutes.
              </p>
              <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-primary hover:underline underline-offset-4 transition-all relative z-10">
                Book a free call <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </Fade>
        </div>

        {/* AI Platforms strip */}
        <Fade delay={0.35}>
          <div className="mt-14 pt-8 pb-6" style={{ borderTop: "1px solid hsl(220 20% 14%)" }}>
            <p className="text-center text-xs font-display font-semibold text-muted-foreground tracking-widest uppercase mb-5">
              Optimizing Visibility Across All AI Platforms
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {aiPlatforms.map((name) => (
                <span
                  key={name}
                  className="text-xs font-display text-muted-foreground px-3 py-1.5 rounded-full cursor-default hover:text-primary transition-colors"
                  style={{ border: "1px solid hsl(220 20% 18%)" }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Fade>

        {/* Bottom bar */}
        <Fade delay={0.4}>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid hsl(220 20% 14%)" }}>
            <Image src="/assets/logo.png" alt="AITERIC" width={120} height={32} className="h-6 w-auto opacity-50" />
            <p className="text-xs text-muted-foreground text-center">
              © 2026 AITERIC — SEO, AEO &amp; GEO Agency. All rights reserved.
            </p>
            <nav className="flex items-center gap-5" aria-label="Legal navigation">
              {["Privacy Policy", "Terms", "Sitemap"].map((item) => (
                <a key={item} href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </Fade>
      </div>
    </footer>
  );
};

export default FooterSection;
