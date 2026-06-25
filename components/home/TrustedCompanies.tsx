"use client";

import { motion } from "framer-motion";
import {
  SiFlutter,
  SiFirebase,
  SiNodedotjs,
  SiMongodb,
  SiNextdotjs,
  SiOpenai,
} from "react-icons/si";

const technologies = [
  {
    name: "Flutter",
    icon: SiFlutter,
    color: "text-sky-500",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "text-amber-500",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-500",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-600",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "text-black dark:text-white",
  },
  {
    name: "AI Powered",
    icon: SiOpenai,
    color: "text-violet-500",
  },
];

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
            Built With Modern Technologies
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 dark:text-white md:text-5xl">
            Powered By The Best Technologies
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600 dark:text-slate-400">
            MoneyFlow is built using modern, secure and scalable technologies
            to deliver a fast, reliable and intelligent finance management
            experience.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: .5,
                  delay: index * .1,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-blue-500 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex justify-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-50 dark:bg-slate-800 dark:group-hover:bg-slate-700">

                    <Icon
                      className={`text-5xl ${tech.color}`}
                    />

                  </div>

                </div>

                <h3 className="mt-8 text-center text-xl font-bold text-slate-900 dark:text-white">
                  {tech.name}
                </h3>

                <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
                  Modern & Secure
                </p>

              </motion.div>
            );
          })}
        </div>

        {/* Bottom Card */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .7,
          }}
          viewport={{
            once: true,
          }}
          className="mt-20 rounded-[35px] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-10 py-14 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl font-black">
            Secure • Fast • AI Powered
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-blue-100">
            From authentication to cloud storage, AI assistance and analytics,
            MoneyFlow is engineered with enterprise-grade technologies for the
            best user experience.
          </p>
        </motion.div>

      </div>
    </section>
  );
}