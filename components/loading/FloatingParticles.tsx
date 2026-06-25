"use client";

import { motion } from "framer-motion";

const glowParticles = [
  {
    id: 1,
    size: 260,
    left: "6%",
    top: "8%",
    color: "bg-blue-500/20",
    duration: 12,
  },
  {
    id: 2,
    size: 220,
    left: "76%",
    top: "12%",
    color: "bg-violet-500/20",
    duration: 10,
  },
  {
    id: 3,
    size: 280,
    left: "58%",
    top: "62%",
    color: "bg-cyan-500/15",
    duration: 14,
  },
  {
    id: 4,
    size: 180,
    left: "12%",
    top: "70%",
    color: "bg-indigo-500/20",
    duration: 11,
  },
  {
    id: 5,
    size: 220,
    left: "85%",
    top: "55%",
    color: "bg-sky-500/20",
    duration: 13,
  },
];

const dots = [
  { id: 1, left: "8%", top: "10%", size: 4, duration: 4, delay: 0 },
  { id: 2, left: "15%", top: "32%", size: 3, duration: 5, delay: .5 },
  { id: 3, left: "22%", top: "70%", size: 5, duration: 6, delay: 1 },
  { id: 4, left: "35%", top: "25%", size: 4, duration: 5, delay: 1.2 },
  { id: 5, left: "42%", top: "55%", size: 3, duration: 4, delay: .8 },
  { id: 6, left: "48%", top: "82%", size: 5, duration: 7, delay: 1.5 },
  { id: 7, left: "58%", top: "18%", size: 4, duration: 5, delay: .4 },
  { id: 8, left: "66%", top: "40%", size: 3, duration: 6, delay: .7 },
  { id: 9, left: "72%", top: "75%", size: 5, duration: 5, delay: 1 },
  { id: 10, left: "81%", top: "22%", size: 4, duration: 4, delay: .3 },
  { id: 11, left: "90%", top: "60%", size: 3, duration: 5, delay: 1.4 },
  { id: 12, left: "94%", top: "85%", size: 4, duration: 6, delay: .6 },
  { id: 13, left: "28%", top: "12%", size: 3, duration: 4, delay: 1.8 },
  { id: 14, left: "54%", top: "92%", size: 5, duration: 6, delay: .2 },
  { id: 15, left: "74%", top: "8%", size: 4, duration: 5, delay: .9 },
  { id: 16, left: "4%", top: "90%", size: 3, duration: 4, delay: 1.3 },
  { id: 17, left: "31%", top: "48%", size: 4, duration: 6, delay: .5 },
  { id: 18, left: "63%", top: "68%", size: 3, duration: 5, delay: .8 },
  { id: 19, left: "87%", top: "38%", size: 5, duration: 7, delay: 1.7 },
  { id: 20, left: "96%", top: "12%", size: 4, duration: 5, delay: .4 },
];

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Glow Background */}
      {glowParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full ${particle.color} blur-3xl`}
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            x: [0, 35, -25, 20, 0],
            y: [0, -25, 20, -15, 0],
            scale: [1, 1.08, .95, 1.05, 1],
            opacity: [.25, .6, .4, .7, .25],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Small Particles */}
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-white/60 shadow-lg shadow-white/40"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 8, -8, 0],
            scale: [1, 1.5, 1],
            opacity: [.3, 1, .3],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Aurora */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-violet-600/10" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Center Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]" />
    </div>
  );
}