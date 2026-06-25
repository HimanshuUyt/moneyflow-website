"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import clsx from "clsx";
import { ReactNode } from "react";

interface BadgeProps extends HTMLMotionProps<"span"> {
  children: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "gradient";
  size?: "sm" | "md" | "lg";
  rounded?: boolean;
  icon?: ReactNode;
}

const variants = {
  primary:
    "border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300",

  secondary:
    "border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",

  success:
    "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300",

  warning:
    "border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300",

  danger:
    "border border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300",

  gradient:
    "bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-lg",
};

const sizes = {
  sm: "px-3 py-1 text-xs gap-1.5",
  md: "px-4 py-2 text-sm gap-2",
  lg: "px-5 py-2.5 text-base gap-2.5",
};

export default function Badge({
  children,
  variant = "primary",
  size = "md",
  rounded = true,
  icon,
  className,
  ...props
}: BadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      className={clsx(
        "inline-flex items-center justify-center font-semibold transition-all duration-300",
        rounded ? "rounded-full" : "rounded-xl",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon && <span className="flex items-center">{icon}</span>}

      <span>{children}</span>
    </motion.span>
  );
}