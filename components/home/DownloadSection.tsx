"use client";

import { motion } from "framer-motion";
import {
  Download,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Star,
  Sparkles,
  ArrowRight,
  Play,
} from "lucide-react";

const userFeatures = [
  "AI Financial Assistant",
  "Expense & Income Tracking",
  "Smart Budget Planning",
  "Voice AI",
  "Analytics Dashboard",
];

const adminFeatures = [
  "Admin Dashboard",
  "User Management",
  "Analytics & Reports",
  "Category Management",
  "System Monitoring",
];

export default function DownloadSection() {
  return (
    <section
      id="download"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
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
            Download Now
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Get Started with
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              MoneyFlow
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Download the MoneyFlow mobile application for personal finance
            management or install the MoneyFlow Admin application to manage the
            entire platform.
          </p>
        </motion.div>

        {/* Download Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* MoneyFlow App */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-slate-900 p-10 backdrop-blur-xl"
          >
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-xl">
              <Smartphone size={38} />
            </div>

            <h3 className="text-3xl font-bold text-white">
              MoneyFlow App
            </h3>

            <p className="mt-4 text-slate-300">
              AI-powered personal finance tracker for managing expenses,
              income, budgets, analytics, and financial insights.
            </p>

            <div className="mt-8 space-y-4">
              {userFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="text-slate-200">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/apk/moneyflow.apk"
                download
                className="inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-white transition hover:bg-emerald-600"
              >
                <Download size={20} />
                Download APK
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-6 py-4 text-white transition hover:bg-white/5"
              >
                <Play size={18} />
                Learn More
              </a>
            </div>
          </motion.div>

          {/* Admin */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-slate-900 p-10 backdrop-blur-xl"
          >
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-xl">
              <ShieldCheck size={38} />
            </div>

            <h3 className="text-3xl font-bold text-white">
              MoneyFlow Admin
            </h3>

            <p className="mt-4 text-slate-300">
              Powerful administration application for monitoring users,
              reports, analytics, categories, and platform performance.
            </p>

            <div className="mt-8 space-y-4">
              {adminFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                  <span className="text-slate-200">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/downloads/MoneyFlowAdmin.apk"
                download
                className="inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-white transition hover:bg-cyan-600"
              >
                <Download size={20} />
                Download Admin
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-6 py-4 text-white transition hover:bg-white/5"
              >
                <Play size={18} />
                Learn More
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl"
        >
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-2 rounded-full bg-yellow-500/10 px-5 py-2 text-yellow-400">
                <Star className="h-5 w-5 fill-yellow-400" />
                Rated 4.9/5 by Users
              </div>
            </div>

            <h3 className="text-4xl font-bold text-white">
              Start Managing Your Money Smarter Today
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Join thousands of users using MoneyFlow to track expenses,
              manage budgets, receive AI-powered insights, and improve their
              financial future.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <a
                href="/apk/moneyflow.apk"
                download
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
              >
                <Download size={20} />
                Download MoneyFlow
              </a>

              <a
                href="/downloads/MoneyFlowAdmin.apk"
                download
                className="inline-flex items-center gap-3 rounded-xl border border-cyan-500 px-8 py-4 font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-white"
              >
                <ShieldCheck size={20} />
                Download Admin
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-slate-400">
              <span>✓ Free Download</span>
              <span>✓ Secure</span>
              <span>✓ AI Powered</span>
              <span>✓ Regular Updates</span>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              Need Help?
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}