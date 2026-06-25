"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Home,
  Download,
  Search,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black px-6">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl"
      >
        {/* Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-2xl">
          <AlertTriangle className="h-12 w-12 text-white" />
        </div>

        {/* 404 */}
        <h1 className="mt-8 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-8xl font-extrabold text-transparent">
          404
        </h1>

        <h2 className="mt-4 text-4xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Sorry, the page you're looking for doesn't exist or may have been
          moved. Let's get you back on track with MoneyFlow.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-4 font-semibold text-white transition hover:scale-105"
          >
            <Home size={20} />
            Go Home
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-7 py-4 font-semibold text-white transition hover:bg-white/5"
          >
            <Search size={20} />
            About
          </Link>

          <Link
            href="/#download"
            className="inline-flex items-center gap-3 rounded-xl border border-emerald-500/30 px-7 py-4 font-semibold text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
          >
            <Download size={20} />
            Download App
          </Link>
        </div>

        {/* Back */}
        <button
          onClick={() => window.history.back()}
          className="mt-8 inline-flex items-center gap-2 text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </motion.div>
    </main>
  );
}