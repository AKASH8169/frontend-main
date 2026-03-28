"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const GlowButton = ({ children, onClick, className = "" }: GlowButtonProps) => (
  <motion.button
    onClick={onClick}
    className={`relative px-8 py-4 rounded-xl font-display font-semibold text-primary-foreground bg-primary pulse-glow overflow-hidden group cursor-pointer ${className}`}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
  >
    <span className="relative z-10 flex items-center gap-2">{children}</span>
    <motion.div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </motion.button>
);

export default GlowButton;
