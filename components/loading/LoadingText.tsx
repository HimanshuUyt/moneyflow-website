"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const loadingMessages = [
  "Initializing MoneyFlow...",
  "Connecting Secure Server...",
  "Loading AI Assistant...",
  "Syncing Financial Data...",
  "Preparing Dashboard...",
  "Almost Ready..."
];

export default function LoadingText() {
  const [index, setIndex] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1800);

    return () => clearInterval(messageTimer);
  }, []);

  useEffect(() => {
    const dotTimer = setInterval(() => {
      setDots((prev) => {
        if (prev.length >= 3) return "";
        return prev + ".";
      });
    }, 400);

    return () => clearInterval(dotTimer);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Main Loading Text */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{
            duration: 0.5,
          }}
          className="text-2xl font-bold tracking-wide text-white"
        >
          {loadingMessages[index]}
        </motion.h2>
      </AnimatePresence>

      {/* Loading Dots */}
      <motion.div
        animate={{
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.2,
        }}
        className="text-lg text-white/80"
      >
        Please wait{dots}
      </motion.div>

      {/* Status */}
      <div className="rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-md">
        🚀 Building your experience...
      </div>
    </div>
  );
}