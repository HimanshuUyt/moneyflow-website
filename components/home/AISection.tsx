"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Bot,
  Mic,
  MessageSquare,
  TrendingUp,
  Wallet,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Cpu,
} from "lucide-react";

const aiFeatures = [
  {
    icon: Bot,
    title: "Smart AI Chat",
    description:
      "Ask anything about your finances and receive instant AI-powered answers based on your spending habits.",
  },
  {
    icon: TrendingUp,
    title: "Expense Analysis",
    description:
      "Automatically analyze your income and expenses to discover spending patterns and saving opportunities.",
  },
  {
    icon: Wallet,
    title: "Budget Recommendations",
    description:
      "Receive personalized monthly budget suggestions based on your financial history.",
  },
  {
    icon: Mic,
    title: "Voice AI",
    description:
      "Talk naturally with MoneyFlow AI using voice commands to add expenses or ask financial questions.",
  },
  {
    icon: MessageSquare,
    title: "Financial Advice",
    description:
      "Get intelligent recommendations to improve savings, reduce unnecessary spending, and achieve financial goals.",
  },
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    description:
      "Your financial conversations remain private while AI securely analyzes your data.",
  },
];

const capabilities = [
  "Analyze daily expenses instantly",
  "Predict monthly spending",
  "Suggest better saving habits",
  "Answer finance questions",
  "Generate financial insights",
  "Voice-powered AI assistant",
];

export default function AISection() {
  return (
    <section
      id="ai"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-96 w-96 rounded-full bg-violet-500/10 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-semibold text-violet-400">
            <Sparkles size={16} />
            AI Powered Finance
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Meet Your Personal
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {" "}
              AI Financial Assistant
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            MoneyFlow AI understands your financial data, analyzes spending
            habits, predicts future expenses, and provides personalized advice
            to help you make smarter financial decisions.
          </p>
        </motion.div>

        {/* AI Features */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-violet-500/30"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="mt-24 grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-400">
              AI Capabilities
            </span>

            <h3 className="mt-6 text-4xl font-bold text-white">
              Smarter Insights. Better Financial Decisions.
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              MoneyFlow AI continuously learns from your transactions and
              provides real-time financial insights to improve your budgeting,
              saving, and spending habits.
            </p>

            <div className="mt-8 space-y-4">
              {capabilities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#download"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-4 font-semibold text-white transition hover:scale-105"
            >
              Try MoneyFlow AI
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-8 rounded-full bg-violet-500/20 blur-[120px]" />

              {/* AI Core */}
              <div className="relative flex h-96 w-96 items-center justify-center rounded-full border border-violet-500/20 bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 shadow-[0_20px_80px_rgba(139,92,246,0.35)]">
                <div className="text-center">
                  <Brain className="mx-auto h-24 w-24 text-white" />

                  <h3 className="mt-6 text-3xl font-bold text-white">
                    MoneyFlow AI
                  </h3>

                  <p className="mt-3 px-10 text-white/80">
                    Intelligent Finance Assistant powered by Artificial
                    Intelligence
                  </p>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-12, 12, -12] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="absolute -left-10 top-12 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                🤖 Smart AI
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="absolute -right-10 bottom-20 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                📊 AI Insights
              </motion.div>

              <motion.div
                animate={{ x: [-8, 8, -8] }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-xl"
              >
                🎤 Voice AI
              </motion.div>

              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="absolute right-0 top-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 p-4 shadow-xl"
              >
                <Cpu className="h-8 w-8 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}