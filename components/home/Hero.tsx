"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  Wallet,
  TrendingUp,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-black">
      {/* Background Blur */}
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute right-10 bottom-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-24 lg:flex-row">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            <Sparkles size={16} />
            AI Powered Finance Manager
          </div>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-7xl">
            Take Control of
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Your Money
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            MoneyFlow helps you track expenses, manage income, create budgets,
            analyze spending habits, split group expenses, and receive AI
            financial insights—all in one secure app.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/apk/moneyflow.apk"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-blue-700"
            >
              <Download size={20} />
              Download APK
            </Link>

            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-7 py-4 font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Explore Features
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div>
              <h2 className="text-3xl font-bold text-blue-600">10K+</h2>
              <p className="text-sm text-slate-500">Downloads</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-violet-600">1M+</h2>
              <p className="text-sm text-slate-500">Transactions</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-600">99.9%</h2>
              <p className="text-sm text-slate-500">Secure</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-cyan-600">AI</h2>
              <p className="text-sm text-slate-500">Powered</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mt-20 flex flex-1 items-center justify-center lg:mt-0"
        >
          {/* Phone */}
          <div className="relative h-[650px] w-[330px] rounded-[40px] border-8 border-slate-900 bg-white p-5 shadow-2xl dark:bg-slate-900">
            {/* Top */}
            <div className="mx-auto mb-6 h-6 w-32 rounded-full bg-slate-900" />

            {/* Balance */}
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 p-6 text-white shadow-lg">
              <p className="text-sm">Total Balance</p>

              <h2 className="mt-2 text-4xl font-bold">₹54,860</h2>

              <p className="mt-3 text-sm opacity-80">
                Updated just now
              </p>
            </div>

            {/* Cards */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
                <Wallet className="text-blue-600" />
                <div>
                  <p className="font-semibold">Expenses</p>
                  <span className="text-sm text-slate-500">
                    ₹12,540
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
                <TrendingUp className="text-green-600" />
                <div>
                  <p className="font-semibold">Income</p>
                  <span className="text-sm text-slate-500">
                    ₹68,500
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
                <BrainCircuit className="text-violet-600" />
                <div>
                  <p className="font-semibold">AI Insight</p>
                  <span className="text-sm text-slate-500">
                    You saved 18% this month
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute left-0 top-20 rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900"
          >
            <ShieldCheck className="mb-2 text-green-500" />
            <h3 className="font-bold">100% Secure</h3>
            <p className="text-sm text-slate-500">
              Firebase Authentication
            </p>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="absolute -right-6 bottom-20 rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900"
          >
            <BrainCircuit className="mb-2 text-violet-600" />
            <h3 className="font-bold">AI Assistant</h3>
            <p className="text-sm text-slate-500">
              Smart financial advice
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}