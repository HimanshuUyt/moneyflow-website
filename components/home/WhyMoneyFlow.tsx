"use client";

import { motion } from "framer-motion";
import {
  Brain,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Users,
  Smartphone,
} from "lucide-react";

const reasons = [
  {
    icon: Brain,
    title: "AI-Powered Financial Insights",
    description:
      "Receive intelligent spending analysis, personalized saving tips, and financial recommendations powered by AI.",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Wallet,
    title: "Complete Money Management",
    description:
      "Track income, expenses, budgets, savings goals, and recurring transactions from one beautiful dashboard.",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: TrendingUp,
    title: "Beautiful Analytics",
    description:
      "Understand your financial habits with interactive charts, reports, monthly summaries, and trends.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Users,
    title: "Split Group Expenses",
    description:
      "Manage trips, roommates, and family expenses with automatic balance calculations and settlements.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Security",
    description:
      "Your financial information is securely stored with encrypted cloud synchronization and authentication.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Smartphone,
    title: "Designed for Everyone",
    description:
      "A clean, modern, and responsive experience that makes personal finance simple for every user.",
    color: "from-indigo-500 to-violet-500",
  },
];

const benefits = [
  "Track every income and expense effortlessly",
  "AI assistant for smarter financial decisions",
  "Budget planning with overspending alerts",
  "Voice-powered expense recording",
  "Cloud synchronization across devices",
  "Secure authentication and data protection",
];

export default function WhyMoneyFlow() {
  return (
    <section
      id="why-moneyflow"
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
            <Sparkles size={16} />
            Why Choose MoneyFlow?
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Smart Finance Starts with MoneyFlow
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            MoneyFlow isn't just another expense tracker. It's an intelligent
            finance platform that helps you manage your money, improve your
            spending habits, and achieve your financial goals faster.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-emerald-500/30"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Content */}
        <div className="mt-24 grid items-center gap-14 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              Everything You Need
            </span>

            <h3 className="mt-6 text-4xl font-bold text-white">
              One App. Complete Financial Control.
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Whether you're managing personal finances, sharing expenses with
              friends, or tracking monthly budgets, MoneyFlow provides all the
              tools you need in one intuitive application.
            </p>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  <span className="text-slate-200">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-10 rounded-full bg-emerald-500/20 blur-3xl" />

              {/* Main Circle */}
              <div className="relative flex h-96 w-96 items-center justify-center rounded-full border border-emerald-500/20 bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 shadow-[0_20px_80px_rgba(16,185,129,0.35)]">
                <div className="text-center">
                  <Wallet className="mx-auto h-24 w-24 text-white" />

                  <h3 className="mt-6 text-3xl font-bold text-white">
                    MoneyFlow
                  </h3>

                  <p className="mt-3 px-10 text-white/80">
                    AI Powered Personal Finance & Expense Management Platform
                  </p>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="absolute -left-6 top-12 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                💰 Expenses
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="absolute -right-6 bottom-20 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                📈 Analytics
              </motion.div>

              <motion.div
                animate={{ x: [-8, 8, -8] }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-xl"
              >
                🤖 AI Insights
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}