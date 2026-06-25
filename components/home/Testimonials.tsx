"use client";

import { motion } from "framer-motion";
import {
  Star,
  Quote,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    company: "Ahmedabad",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    review:
      "MoneyFlow completely changed the way I manage my finances. The AI assistant gives me useful spending advice and the analytics are incredibly detailed.",
  },
  {
    name: "Priya Patel",
    role: "Business Owner",
    company: "Surat",
    image: "https://i.pravatar.cc/150?img=32",
    rating: 5,
    review:
      "Budget planning has never been easier. I can track every expense, monitor income, and receive AI recommendations to save more every month.",
  },
  {
    name: "Amit Verma",
    role: "Freelancer",
    company: "Mumbai",
    image: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    review:
      "The voice AI feature is amazing! I simply speak my expenses and MoneyFlow records everything instantly. Highly recommended.",
  },
  {
    name: "Neha Joshi",
    role: "Student",
    company: "Pune",
    image: "https://i.pravatar.cc/150?img=25",
    rating: 5,
    review:
      "As a student, MoneyFlow helps me stay within my monthly budget. The beautiful dashboard makes finance management enjoyable.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () =>
    setActive((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setActive(
      (prev) =>
        (prev - 1 + testimonials.length) %
        testimonials.length
    );

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-slate-950 py-24"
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
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Loved by Thousands of Users
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Discover why people trust MoneyFlow to manage their
            finances, save money, and make smarter financial
            decisions with AI.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mt-20 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          <Quote className="mb-6 h-14 w-14 text-emerald-400" />

          <p className="text-2xl leading-10 text-slate-200">
            "{testimonials[active].review}"
          </p>

          <div className="mt-10 flex flex-col items-center gap-5 md:flex-row">
            <img
              src={testimonials[active].image}
              alt={testimonials[active].name}
              className="h-20 w-20 rounded-full border-2 border-emerald-500 object-cover"
            />

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white">
                {testimonials[active].name}
              </h3>

              <p className="text-slate-400">
                {testimonials[active].role} •{" "}
                {testimonials[active].company}
              </p>

              <div className="mt-3 flex justify-center gap-1 md:justify-start">
                {[...Array(testimonials[active].rating)].map(
                  (_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  )
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={prev}
              className="rounded-full border border-white/10 bg-white/5 p-4 transition hover:bg-emerald-500"
            >
              <ChevronLeft className="text-white" />
            </button>

            <button
              onClick={next}
              className="rounded-full border border-white/10 bg-white/5 p-4 transition hover:bg-emerald-500"
            >
              <ChevronRight className="text-white" />
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(index)}
              className={`cursor-pointer rounded-3xl border p-6 transition-all ${
                active === index
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-white/10 bg-white/5 hover:border-emerald-500/20"
              }`}
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold text-white">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-5 line-clamp-4 text-sm leading-7 text-slate-300">
                {item.review}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-10 text-center md:grid-cols-4"
        >
          <div>
            <h3 className="text-4xl font-bold text-white">
              20K+
            </h3>
            <p className="mt-2 text-slate-300">
              Downloads
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">
              5K+
            </h3>
            <p className="mt-2 text-slate-300">
              Active Users
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">
              4.9★
            </h3>
            <p className="mt-2 text-slate-300">
              Average Rating
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">
              99%
            </h3>
            <p className="mt-2 text-slate-300">
              User Satisfaction
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}