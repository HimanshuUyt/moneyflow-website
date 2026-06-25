"use client";

import { motion } from "framer-motion";
import { Wallet } from "lucide-react";

import FloatingParticles from "./FloatingParticles";
import LoadingText from "./LoadingText";
import ProgressBar from "./ProgressBar";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

      {/* Background */}
      <FloatingParticles />

      {/* Top Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[180px]" />

      {/* Bottom Glow */}
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[180px]" />

      {/* Center */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6">

        {/* Logo */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.08, 1],
          }}
          transition={{
            rotate: {
              repeat: Infinity,
              duration: 8,
              ease: "linear",
            },
            scale: {
              repeat: Infinity,
              duration: 2,
            },
          }}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-[0_0_60px_rgba(59,130,246,.6)]"
        >
          <Wallet className="h-14 w-14 text-white" />
        </motion.div>

        {/* App Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mt-10 text-6xl font-black tracking-wide text-white"
        >
          MoneyFlow
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="mt-4 text-xl text-slate-300"
        >
          Smart Daily Expense Tracker
        </motion.p>

        {/* Loading Text */}
        <div className="mt-16 w-full max-w-md">
          <LoadingText />
        </div>

        {/* Progress */}
        <div className="mt-8 w-full max-w-md">
          <ProgressBar duration={3000} />
        </div>

        {/* Bottom Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-10 text-white/80"
        >
          <Item title="Secure" />
          <Item title="AI Powered" />
          <Item title="Cloud Sync" />
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-25 left-0 right-0 text-center"
        >
          <p className="text-sm text-slate-400">
            Powered by Flutter • Node.js • MongoDB • AI
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Version 1.0.0
          </p>
        </motion.div>

      </div>
    </div>
  );
}

function Item({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/70" />

      <span className="text-sm font-semibold">
        {title}
      </span>
    </div>
  );
}