"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Target,
  Eye,
  ShieldCheck,
  Heart,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Brain,
      title: "AI Innovation",
      description:
        "We leverage Artificial Intelligence to provide smarter financial insights and personalized recommendations.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy & Security",
      description:
        "Your financial data is protected with secure authentication and modern encryption standards.",
    },
    {
      icon: Heart,
      title: "User First",
      description:
        "Every feature is designed to make personal finance simple, intuitive, and enjoyable.",
    },
  ];

  const features = [
    "AI Financial Assistant",
    "Income & Expense Tracking",
    "Budget Planning",
    "Beautiful Analytics",
    "Voice AI",
    "Group Expense Management",
    "Cloud Synchronization",
    "Secure Authentication",
  ];

  return (
    <main className="bg-slate-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0">
          <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]" />
          <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
              <Sparkles size={16} />
              About MoneyFlow
            </span>

            <h1 className="mt-8 text-5xl font-bold md:text-7xl">
              Smarter Finance
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Powered by AI
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              MoneyFlow is an AI-powered personal finance platform designed to
              help individuals manage income, expenses, budgets, savings, and
              financial goals with intelligent insights and modern technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-10"
          >
            <Target className="mb-6 h-14 w-14 text-emerald-400" />

            <h2 className="text-3xl font-bold">
              Our Mission
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Our mission is to empower everyone with intelligent financial
              tools that simplify money management, encourage better spending
              habits, and help achieve long-term financial freedom.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-10"
          >
            <Eye className="mb-6 h-14 w-14 text-cyan-400" />

            <h2 className="text-3xl font-bold">
              Our Vision
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              We envision a future where AI helps everyone make smarter
              financial decisions, reduce financial stress, and build a secure
              financial future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Our Core Values
            </h2>

            <p className="mt-5 text-slate-400">
              The principles that drive MoneyFlow.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500">
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-slate-300">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why MoneyFlow */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold">
              Why Choose MoneyFlow?
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              MoneyFlow combines Artificial Intelligence, cloud technology, and
              modern design to create one of the smartest finance management
              platforms available.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />

                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-emerald-500/20 blur-3xl" />

              <div className="relative flex h-96 w-96 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 shadow-[0_20px_80px_rgba(16,185,129,0.35)]">
                <div className="text-center">
                  <Wallet className="mx-auto h-24 w-24 text-white" />

                  <h3 className="mt-6 text-3xl font-bold">
                    MoneyFlow
                  </h3>

                  <p className="mt-4 px-10 text-white/80">
                    AI Powered Personal Finance Platform
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 text-center md:grid-cols-4">
            <div>
              <Users className="mx-auto mb-4 h-10 w-10 text-emerald-400" />
              <h3 className="text-4xl font-bold">20K+</h3>
              <p className="mt-2 text-slate-400">
                Downloads
              </p>
            </div>

            <div>
              <TrendingUp className="mx-auto mb-4 h-10 w-10 text-cyan-400" />
              <h3 className="text-4xl font-bold">5K+</h3>
              <p className="mt-2 text-slate-400">
                Active Users
              </p>
            </div>

            <div>
              <Brain className="mx-auto mb-4 h-10 w-10 text-violet-400" />
              <h3 className="text-4xl font-bold">1M+</h3>
              <p className="mt-2 text-slate-400">
                AI Insights Generated
              </p>
            </div>

            <div>
              <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-green-400" />
              <h3 className="text-4xl font-bold">99.9%</h3>
              <p className="mt-2 text-slate-400">
                Secure Platform
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-cyan-500/10 p-12 text-center">
            <h2 className="text-4xl font-bold">
              Start Your Financial Journey Today
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Join thousands of users who trust MoneyFlow to manage their
              finances with AI-powered intelligence.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <a
                href="/#download"
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-4 font-semibold transition hover:scale-105"
              >
                Download MoneyFlow
              </a>

              <a
                href="/contact"
                className="rounded-xl border border-white/10 px-8 py-4 font-semibold hover:bg-white/5"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}