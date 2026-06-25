"use client";

import { motion } from "framer-motion";
import {
  Download,
  Smartphone,
  ShieldCheck,
  Users,
  Star,
  ArrowDownCircle,
} from "lucide-react";

const statistics = [
  {
    icon: <Users className="h-8 w-8" />,
    value: "5K+",
    label: "Active Users",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <ArrowDownCircle className="h-8 w-8" />,
    value: "20K+",
    label: "Downloads",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: <Star className="h-8 w-8" />,
    value: "4.9★",
    label: "User Rating",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    value: "100%",
    label: "Secure & Private",
    color: "from-violet-500 to-purple-500",
  },
];

export default function Statistics() {
  return (
    <section
      id="download"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute right-20 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
            Download MoneyFlow
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Manage Your Finances Anywhere
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Download the <span className="font-semibold text-emerald-400">MoneyFlow</span> mobile app
            to track your income, expenses, budgets, groups and AI financial
            insights. Admins can also download the{" "}
            <span className="font-semibold text-cyan-400">
              MoneyFlow Admin
            </span>{" "}
            application to manage users, reports, analytics and categories.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div
                className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white`}
              >
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-slate-400">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Download Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* MoneyFlow */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-emerald-900/10 p-10"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white">
              <Smartphone size={32} />
            </div>

            <h3 className="text-3xl font-bold text-white">
              MoneyFlow App
            </h3>

            <p className="mt-4 text-slate-300">
              Personal Finance Tracker with AI insights, budgeting, expenses,
              income tracking, reports, analytics, voice assistant and cloud
              synchronization.
            </p>

            <ul className="mt-6 space-y-3 text-slate-300">
              <li>✔ Smart Expense Tracking</li>
              <li>✔ AI Financial Assistant</li>
              <li>✔ Budget Management</li>
              <li>✔ Beautiful Analytics</li>
            </ul>

            <a
              href="/downloads/MoneyFlow.apk"
              download
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-white transition hover:bg-emerald-600"
            >
              <Download size={20} />
              Download MoneyFlow
            </a>
          </motion.div>

          {/* Admin */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-sky-900/10 p-10"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500 text-white">
              <ShieldCheck size={32} />
            </div>

            <h3 className="text-3xl font-bold text-white">
              MoneyFlow Admin
            </h3>

            <p className="mt-4 text-slate-300">
              Manage users, monitor transactions, view reports, analytics,
              categories, groups and system performance through the Admin
              application.
            </p>

            <ul className="mt-6 space-y-3 text-slate-300">
              <li>✔ User Management</li>
              <li>✔ Reports & Analytics</li>
              <li>✔ Category Management</li>
              <li>✔ Admin Dashboard</li>
            </ul>

            <a
              href="/downloads/MoneyFlowAdmin.apk"
              download
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-white transition hover:bg-cyan-600"
            >
              <Download size={20} />
              Download Admin App
            </a>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl"
        >
          <h3 className="text-3xl font-bold text-white">
            Start Your Smart Finance Journey Today
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Download MoneyFlow and experience AI-powered personal finance
            management. If you're an administrator, download MoneyFlow Admin to
            monitor and manage the entire platform.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/downloads/MoneyFlow.apk"
              download
              className="rounded-xl bg-emerald-500 px-7 py-4 font-semibold text-white transition hover:bg-emerald-600"
            >
              Download MoneyFlow
            </a>

            <a
              href="/downloads/MoneyFlowAdmin.apk"
              download
              className="rounded-xl border border-cyan-500 px-7 py-4 font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-white"
            >
              Download Admin
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}