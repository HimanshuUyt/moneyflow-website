"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const faqs = [
  {
    question: "What is MoneyFlow?",
    answer:
      "MoneyFlow is an AI-powered personal finance management application that helps you track income, expenses, budgets, savings, analytics, and financial goals in one place.",
  },
  {
    question: "Is MoneyFlow completely free to use?",
    answer:
      "Yes. MoneyFlow is free to download and use. Future premium features may be introduced, but the core finance tracking features remain available for everyone.",
  },
  {
    question: "How does the AI Financial Assistant work?",
    answer:
      "MoneyFlow AI analyzes your income, expenses, budgets, and spending patterns to provide personalized financial insights, savings recommendations, and intelligent answers to your finance-related questions.",
  },
  {
    question: "Is my financial data secure?",
    answer:
      "Absolutely. Your data is protected using secure authentication, encrypted cloud storage, and modern security practices to keep your financial information private.",
  },
  {
    question: "Can I track both income and expenses?",
    answer:
      "Yes. MoneyFlow allows you to record income, expenses, recurring transactions, budgets, and savings with detailed categories and reports.",
  },
  {
    question: "Does MoneyFlow support group expenses?",
    answer:
      "Yes. You can create groups, split bills with friends or family, manage shared expenses, and calculate balances automatically.",
  },
  {
    question: "Can I use Voice AI?",
    answer:
      "Yes. Voice AI allows you to add expenses, ask financial questions, and interact with the AI assistant using natural voice commands.",
  },
  {
    question: "What is MoneyFlow Admin?",
    answer:
      "MoneyFlow Admin is a separate application for administrators. It provides user management, analytics, reports, category management, system monitoring, and overall platform administration.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
            <Sparkles size={16} />
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Got Questions?
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              We've Got Answers
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Everything you need to know about MoneyFlow, AI features,
            security, downloads, and finance management.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="mt-20 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = open === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <button
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-7 py-6 text-left transition hover:bg-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-emerald-500/10 p-3">
                      <HelpCircle className="h-5 w-5 text-emerald-400" />
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {faq.question}
                    </h3>
                  </div>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown className="h-6 w-6 text-slate-300" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                    >
                      <div className="border-t border-white/10 px-7 pb-7 pt-5">
                        <p className="leading-8 text-slate-300">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-cyan-500/10 p-10 text-center"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500">
            <ShieldCheck className="h-10 w-10 text-white" />
          </div>

          <h3 className="mt-8 text-3xl font-bold text-white">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            We're always happy to help. Download MoneyFlow today and
            experience smart AI-powered personal finance management.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="#download"
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 px-8 py-4 font-semibold text-white transition hover:scale-105"
            >
              Download MoneyFlow
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/5"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}