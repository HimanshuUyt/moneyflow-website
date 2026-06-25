"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import clsx from "clsx";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  gradientText?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  gradientText,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={clsx(
        "mx-auto max-w-4xl",
        isCenter ? "text-center" : "text-left",
        className
      )}
    >
      {/* Badge */}
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className={clsx(
            "mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-2 text-sm font-semibold text-blue-700 shadow-sm dark:border-blue-800/40 dark:from-blue-950/40 dark:to-indigo-950/40 dark:text-blue-300"
          )}
        >
          <Sparkles className="h-4 w-4" />
          {badge}
        </motion.div>
      )}

      {/* Title */}
      <h2
        className={clsx(
          "text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
        )}
      >
        {title}

        {gradientText && (
          <>
            {" "}
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {gradientText}
            </span>
          </>
        )}
      </h2>

      {/* Divider */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 90 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25 }}
        className={clsx(
          "mt-6 h-1 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500",
          isCenter ? "mx-auto" : ""
        )}
      />

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className={clsx(
            "mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400 sm:text-xl",
            isCenter ? "mx-auto max-w-3xl" : "max-w-3xl"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}