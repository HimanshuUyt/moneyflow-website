"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import clsx from "clsx";
import { ReactNode } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;

  variant?: "default" | "glass" | "gradient" | "outline";

  padding?: "none" | "sm" | "md" | "lg" | "xl";

  hover?: boolean;

  blur?: boolean;

  glow?: boolean;
}

const variants = {
  default:
    "bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800",

  glass:
    "border border-white/20 bg-white/60 backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/60",

  gradient:
    "bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white",

  outline:
    "border-2 border-blue-500 bg-transparent dark:border-blue-400",
};

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-10",
};

export default function Card({
  children,
  variant = "default",
  padding = "lg",
  hover = true,
  blur = false,
  glow = false,
  className,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
            }
          : undefined
      }
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className={clsx(
        "relative overflow-hidden rounded-3xl shadow-sm transition-all duration-300",

        variants[variant],

        paddings[padding],

        hover &&
          "hover:shadow-2xl hover:shadow-blue-500/10",

        blur && "backdrop-blur-2xl",

        glow &&
          "before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-500/10 before:via-violet-500/10 before:to-cyan-500/10 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500",

        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}