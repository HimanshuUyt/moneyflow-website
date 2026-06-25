"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Rocket,
  Brain,
  ShieldCheck,
  Smartphone,
  Bug,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const releases = [
  {
    version: "v1.2.0",
    date: "June 2026",
    color: "from-emerald-500 to-green-500",
    icon: Rocket,
    changes: [
      "AI Financial Assistant",
      "Voice AI Support",
      "Expense Analytics Dashboard",
      "Improved Performance",
      "Modern UI Redesign",
    ],
  },
  {
    version: "v1.1.0",
    date: "May 2026",
    color: "from-blue-500 to-cyan-500",
    icon: Brain,
    changes: [
      "Budget Planning",
      "Income Tracking",
      "Group Expense Management",
      "Dark Mode",
      "Cloud Synchronization",
    ],
  },
  {
    version: "v1.0.0",
    date: "April 2026",
    color: "from-violet-500 to-purple-500",
    icon: Smartphone,
    changes: [
      "Initial Release",
      "Expense Tracking",
      "Income Management",
      "Categories",
      "Secure Authentication",
    ],
  },
];

const upcoming = [
  "AI Spending Predictions",
  "Smart Investment Suggestions",
  "Recurring Bills",
  "Multi-Currency Support",
  "Desktop Application",
  "Wear OS Support",
];

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0">
          <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]" />
          <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
              <Sparkles size={16} />
              Release Notes
            </span>

            <h1 className="mt-8 text-5xl font-bold md:text-6xl">
              MoneyFlow
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Changelog
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Stay updated with the latest features, improvements, bug fixes,
              and upcoming releases of MoneyFlow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6">

          {releases.map((release, index) => {
            const Icon = release.icon;

            return (
              <motion.div
                key={release.version}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative mb-12 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div className="flex items-center gap-5">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${release.color}`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    <div>
                      <h2 className="text-3xl font-bold">
                        {release.version}
                      </h2>

                      <p className="text-slate-400">
                        {release.date}
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                    Latest Features
                  </span>

                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">

                  {release.changes.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-slate-900/50 p-4"
                    >
                      <CheckCircle2 className="h-6 w-6 text-emerald-400" />

                      <span>{item}</span>
                    </div>
                  ))}

                </div>
              </motion.div>
            );
          })}

        </div>
      </section>

      {/* Bug Fixes */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-r from-orange-500/10 to-red-500/10 p-10">

            <div className="flex items-center gap-4">

              <Bug className="h-12 w-12 text-orange-400" />

              <div>
                <h2 className="text-3xl font-bold">
                  Bug Fixes
                </h2>

                <p className="mt-2 text-slate-300">
                  Every release includes performance improvements,
                  security updates, and bug fixes to provide the
                  best experience possible.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Upcoming */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-emerald-500/10 p-10">

            <div className="text-center">

              <ShieldCheck className="mx-auto h-14 w-14 text-cyan-400" />

              <h2 className="mt-6 text-4xl font-bold">
                Coming Soon
              </h2>

              <p className="mt-4 text-slate-300">
                Here's what we're working on next.
              </p>

            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {upcoming.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 text-center"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-6">

          <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12 text-center">

            <h2 className="text-4xl font-bold">
              Ready to Experience the Latest Version?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              Download the latest MoneyFlow app and enjoy all the newest
              features, AI improvements, and performance enhancements.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <Link
                href="/#download"
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-4 font-semibold transition hover:scale-105"
              >
                Download Now
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-8 py-4 font-semibold transition hover:bg-white/5"
              >
                Back Home
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>
      </section>
    </main>
  );
}