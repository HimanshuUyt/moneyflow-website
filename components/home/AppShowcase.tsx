"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Smartphone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
} from "lucide-react";

const screens = [
  {
    title: "Dashboard",
    image: "/images/app/dashboard.png",
  },
  {
    title: "Transactions",
    image: "/images/app/transactions.png",
  },
  {
    title: "Analytics",
    image: "/images/app/analytics.png",
  },
  {
    title: "AI Assistant",
    image: "/images/app/ai-chat.png",
  },
];

const features = [
  "Track Income & Expenses",
  "AI Financial Assistant",
  "Beautiful Analytics",
  "Budget Planning",
  "Voice AI Support",
  "Cloud Sync",
];

export default function AppShowcase() {
  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-slate-900 py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />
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
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
            <Sparkles size={16} />
            App Showcase
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Beautiful Experience.
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Powerful Features.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Explore MoneyFlow's modern interface designed to simplify personal
            finance management with AI-powered insights and beautiful analytics.
          </p>
        </motion.div>

        {/* Phone Mockups */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {screens.map((screen, index) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="group"
            >
              <div className="overflow-hidden rounded-[38px] border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-2xl">
                <div className="relative aspect-[9/19] overflow-hidden rounded-[30px] bg-slate-800">
                  <Image
                    src={screen.image}
                    alt={screen.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="mt-5 text-center text-xl font-semibold text-white">
                {screen.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-24 grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              Designed For Everyone
            </span>

            <h3 className="mt-6 text-4xl font-bold text-white">
              Everything You Need In One Finance App
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              MoneyFlow combines intelligent AI, expense tracking, budgeting,
              analytics, voice assistant, notifications, and cloud
              synchronization into one elegant mobile application.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="text-slate-200">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/apk/moneyflow.apk"
                className="inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-7 py-4 font-semibold text-white transition hover:bg-emerald-600"
              >
                Download App
                <ArrowRight size={18} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-7 py-4 font-semibold text-white transition hover:bg-white/5"
              >
                <Play size={18} />
                Explore Features
              </a>
            </div>
          </motion.div>

          {/* Right Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-[120px]" />

              {/* Phone */}
              <div className="relative overflow-hidden rounded-[48px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_80px_rgba(16,185,129,0.3)]">
                <div className="relative h-[680px] w-[320px] overflow-hidden rounded-[38px] bg-slate-800">
                  <Image
                    src="/images/app/dashboard.png"
                    alt="MoneyFlow Dashboard"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Floating Cards */}

              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -left-12 top-16 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                💰 Expenses
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute -right-10 bottom-24 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl"
              >
                📊 Analytics
              </motion.div>

              <motion.div
                animate={{ x: [-8, 8, -8] }}
                transition={{ repeat: Infinity, duration: 6 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-xl"
              >
                🤖 AI Insights
              </motion.div>

              <motion.div
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute right-0 top-0 rounded-full bg-emerald-500 p-4 shadow-xl"
              >
                <Smartphone className="h-8 w-8 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}