"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import type { HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  href?: string;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "gradient";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

const variants = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30",

  secondary:
    "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",

  outline:
    "border border-slate-300 bg-transparent text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800",

  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",

  gradient:
    "bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-xl hover:shadow-blue-500/40",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-lg",
};

const buttonClasses = (
  variant: keyof typeof variants,
  size: keyof typeof sizes,
  fullWidth: boolean,
  className?: string
) =>
  clsx(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  ...props
}: ButtonProps) {
  const content = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      whileHover={{ x: 1 }}
      transition={{ duration: 0.2 }}
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        leftIcon
      )}

      <span>{children}</span>

      {!loading && rightIcon}
    </motion.span>
  );

  const glow =
    variant === "gradient" ? (
      <span className="absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100">
        <span className="absolute inset-0 bg-white/10" />
      </span>
    ) : null;

  if (href) {
    return (
      <motion.div
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <Link
          href={href}
          className={buttonClasses(variant, size, fullWidth, className)}
        >
          {glow}
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      disabled={disabled || loading}
      className={buttonClasses(variant, size, fullWidth, className)}
      {...props}
    >
      {glow}
      {content}
    </motion.button>
  );
}