"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ProgressBarProps {
  duration?: number;
}

export default function ProgressBar({
  duration = 3000,
}: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += 1;

      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
      }
    }, duration / 100);

    return () => clearInterval(interval);
  }, [duration]);

  return (
    <div className="w-full max-w-md space-y-3">
      {/* Percentage */}
      <div className="flex items-center justify-between text-sm font-medium text-white/90">
        <span>Loading Resources</span>

        <motion.span
          key={progress}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          className="font-bold"
        >
          {progress}%
        </motion.span>
      </div>

      {/* Progress Container */}
      <div className="relative h-4 overflow-hidden rounded-full bg-white/10 backdrop-blur-md shadow-inner">

        {/* Animated Fill */}
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
          animate={{
            width: `${progress}%`,
          }}
          transition={{
            ease: "easeOut",
            duration: 0.25,
          }}
        />

        {/* Shine Animation */}
        <motion.div
          className="absolute top-0 h-full w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent"
          animate={{
            x: ["-120%", "500%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "linear",
          }}
        />
      </div>

      {/* Status */}
      <div className="flex justify-between text-xs text-white/70">
        <span>Initializing</span>
        <span>Preparing Dashboard</span>
      </div>
    </div>
  );
}