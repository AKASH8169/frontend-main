"use client";

import { motion } from "framer-motion";
import { Reveal, TextReveal } from "./TextReveal";
import { ParallaxBackground } from "./ParallaxElements";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Generative Engine Optimization (GEO)?",
    answer:
      "Generative Engine Optimization (GEO) is the practice of optimizing brand content so it is accurately understood, cited, and recommended by AI-powered search engines and large language models such as ChatGPT, Google AI Overviews, and Perplexity.",
  },
  {
    question: "How does AITERIC help brands get discovered by AI?",
    answer:
      "AITERIC combines SEO and GEO strategies to ensure brands are woven into the fabric of AI-generated responses — not just indexed by traditional search engines, but truly understood and recommended by large language models.",
  },
  {
    question: "What is the difference between SEO and GEO?",
    answer:
      "SEO optimizes content for traditional search engine rankings and organic traffic. GEO goes further by optimizing content so AI models can comprehend, cite, and recommend a brand within generated answers and conversations.",
  },
  {
    question: "Why does AI visibility matter for my business?",
    answer:
      "As more users rely on AI assistants and AI-powered search to find solutions, brands that aren't optimized for these platforms risk becoming invisible. AI visibility ensures your business is surfaced when potential customers ask AI for recommendations in your industry.",
  },
  {
    question: "How long does it take to see results from GEO?",
    answer:
      "GEO results vary depending on your industry and current digital presence. Many clients begin seeing improved AI citations within 4–8 weeks, with compounding visibility gains over the following months as authority signals strengthen across AI ecosystems.",
  },
  {
    question: "Does AITERIC work with businesses of all sizes?",
    answer:
      "Yes. Whether you're a startup looking to establish AI-first visibility or an enterprise needing to protect and grow brand presence across AI platforms, AITERIC tailors strategies to your scale and goals.",
  },
  {
    question: "Which AI platforms does GEO optimization target?",
    answer:
      "AITERIC optimizes for all major AI-driven discovery platforms including ChatGPT, Google AI Overviews, Perplexity, Microsoft Copilot, and other emerging large language model interfaces that synthesize answers for users.",
  },
];

const FAQSection = () => (
  <section id="faq" aria-label="Frequently asked questions about AI visibility and GEO" className="relative">
    <ParallaxBackground variant="alt" />
    <div className="container mx-auto px-6 lg:px-12 py-24 lg:py-32 relative z-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <Reveal>
            <span className="inline-block text-sm font-display font-semibold text-primary tracking-widest uppercase mb-4">
              FAQ
            </span>
          </Reveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight">
            <TextReveal delay={0.1}>Frequently Asked</TextReveal>{" "}
            <span className="text-gradient">
              <TextReveal delay={0.3}>Questions</TextReveal>
            </span>
          </h2>
        </div>

        <Reveal delay={0.4}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.5 }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="glass-panel border border-border/50 rounded-xl px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-base py-5 hover:no-underline hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </div>
  </section>
);

export default FAQSection;
