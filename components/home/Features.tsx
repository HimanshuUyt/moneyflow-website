"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Wallet,
  PieChart,
  Bell,
  ShieldCheck,
  Smartphone,
  Users,
  Cloud,
  Mic,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Financial Assistant",
    description:
      "Get smart financial insights, spending analysis, savings tips, and personalized recommendations powered by AI.",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Wallet,
    title: "Income & Expense Tracking",
    description:
      "Track every transaction with beautiful categories and monitor your financial activities in real time.",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: PieChart,
    title: "Advanced Analytics",
    description:
      "Interactive charts and reports help you understand spending habits and financial growth.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Receive reminders for bills, budgets, monthly reports, and AI-powered financial alerts.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Users,
    title: "Group Expense Management",
    description:
      "Split bills with friends and family, manage shared expenses, and settle balances easily.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Mic,
    title: "Voice AI Assistant",
    description:
      "Add expenses, ask finance questions, and interact with MoneyFlow using your voice.",
    color: "from-indigo-500 to-violet-500",
  },
  {
    icon: TrendingUp,
    title: "Budget Planning",
    description:
      "Create monthly budgets, monitor progress, and receive alerts before overspending.",
    color: "from-sky-500 to-blue-500",
  },
  {
    icon: Cloud,
    title: "Cloud Synchronization",
    description:
      "Securely sync your financial data across devices using cloud storage and Firebase.",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Private",
    description:
      "Your financial information is protected with secure authentication and encrypted cloud storage.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
            <Sparkles size={16} />
            Powerful Features
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Everything You Need To Manage Your Money
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            MoneyFlow combines AI, beautiful analytics, budgeting,
            notifications, voice assistant, and secure cloud technology into
            one powerful finance management application.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/30"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${feature.color} text-white shadow-lg`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center font-semibold text-emerald-400 transition-all group-hover:translate-x-1">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-cyan-500/10 p-10 lg:p-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                Why Choose MoneyFlow?
              </div>

              <h3 className="text-4xl font-bold text-white">
                Smarter Personal Finance Starts Here
              </h3>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                MoneyFlow helps you stay in control of your finances with
                AI-powered insights, budgeting tools, expense tracking,
                analytics, secure cloud synchronization, and an intuitive user
                experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="rounded-xl bg-white/5 px-5 py-3 text-slate-200">
                  ✓ AI Insights
                </div>

                <div className="rounded-xl bg-white/5 px-5 py-3 text-slate-200">
                  ✓ Smart Reports
                </div>

                <div className="rounded-xl bg-white/5 px-5 py-3 text-slate-200">
                  ✓ Secure Data
                </div>

                <div className="rounded-xl bg-white/5 px-5 py-3 text-slate-200">
                  ✓ Beautiful Dashboard
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-emerald-500/20 blur-3xl" />

                <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-emerald-500/20 bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-2xl">
                  <Smartphone className="h-32 w-32 text-white" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}