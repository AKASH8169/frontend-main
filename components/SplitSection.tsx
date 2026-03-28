"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SplitSectionProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
  id?: string;
}

const SplitSection = ({ left, right, className = "", id }: SplitSectionProps) => (
  <section id={id} className={`relative py-16 md:py-0 md:min-h-screen flex items-center ${className}`}>
    <div className="container mx-auto px-5 sm:px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "opacity, transform" }}
        >
          {left}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
          className="relative"
          style={{ willChange: "opacity, transform" }}
        >
          {right}
        </motion.div>
      </div>
    </div>
  </section>
);

export default SplitSection;
