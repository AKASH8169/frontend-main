"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Node {
  x: number;
  y: number;
  label: string;
  delay: number;
}

const nodes: Node[] = [
  { x: 50, y: 30, label: "AI", delay: 0 },
  { x: 80, y: 55, label: "SEO", delay: 0.3 },
  { x: 30, y: 65, label: "GEO", delay: 0.5 },
  { x: 65, y: 80, label: "NLP", delay: 0.8 },
  { x: 20, y: 35, label: "LLM", delay: 0.2 },
  { x: 75, y: 20, label: "SERP", delay: 0.6 },
  { x: 40, y: 85, label: "RAG", delay: 0.4 },
  { x: 15, y: 60, label: "GPT", delay: 0.7 },
  { x: 85, y: 40, label: "CTR", delay: 0.1 },
  { x: 55, y: 50, label: "RANK", delay: 0.9 },
];

const connections = [
  [0, 1], [0, 4], [1, 2], [1, 3], [2, 7], [3, 6],
  [4, 7], [5, 0], [5, 8], [6, 3], [8, 1], [9, 0], [9, 2], [9, 3],
];

const NetworkVisualization = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    const handleMove = (e: MouseEvent) => {
      if (!ref.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      });
    };
    const el = ref.current;
    el?.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      el?.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div ref={ref} className="relative w-full aspect-square max-w-lg mx-auto">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" aria-hidden="true">
        {connections.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={`${nodes[a].x}`}
            y1={`${nodes[a].y}`}
            x2={`${nodes[b].x}`}
            y2={`${nodes[b].y}`}
            stroke="hsl(190 90% 42% / 0.2)"
            strokeWidth="0.3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: i * 0.08 }}
          />
        ))}
        {connections.slice(0, 6).map(([a, b], i) => (
          <motion.circle
            key={`pulse-${i}`}
            r="0.8"
            fill="hsl(190 90% 55%)"
            initial={{ opacity: 0 }}
            animate={{
              cx: [nodes[a].x, nodes[b].x],
              cy: [nodes[a].y, nodes[b].y],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 2.5,
              delay: i * 0.6,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          />
        ))}
      </svg>

      {nodes.map((node, i) => {
        const dx = (mousePos.x - node.x) * 0.04;
        const dy = (mousePos.y - node.y) * 0.04;
        return (
          <motion.div
            key={i}
            className="absolute flex items-center justify-center"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px)`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: node.delay }}
          >
            <div className="glass-panel px-3 py-1.5 glow-primary">
              <span className="text-xs font-display font-semibold text-foreground">{node.label}</span>
            </div>
          </motion.div>
        );
      })}

      {/* Floating geometric elements */}
      <motion.div
        className="absolute w-20 h-20 border border-primary/20 rounded-full floating"
        style={{ top: "10%", right: "5%" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-12 h-12 border border-accent/20 rotate-45 floating-delayed"
        style={{ bottom: "15%", left: "8%" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-8 h-8 bg-primary/10 rounded-full floating-slow"
        style={{ top: "45%", right: "15%" }}
        aria-hidden="true"
      />
    </div>
  );
};

export default NetworkVisualization;
