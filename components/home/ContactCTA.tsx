"use client";

import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    MessageCircle,
    ArrowRight,
    Send,
    Sparkles,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
} from "react-icons/fa6";

const contactInfo = [
    {
        icon: Mail,
        title: "Email",
        value: "support@moneyflow.app",
        href: "mailto:support@moneyflow.app",
        color: "from-emerald-500 to-green-500",
    },
    {
        icon: Phone,
        title: "Phone",
        value: "+91 98765 43210",
        href: "tel:+919876543210",
        color: "from-cyan-500 to-blue-500",
    },
    {
        icon: MapPin,
        title: "Location",
        value: "Surat, Gujarat, India",
        href: "#",
        color: "from-violet-500 to-indigo-500",
    },
];

const socials = [
    {
        icon: FaGithub,
        href: "https://github.com/yourusername",
        label: "GitHub",
    },
    {
        icon: FaLinkedin,
        href: "https://linkedin.com/in/yourusername",
        label: "LinkedIn",
    },
    {
        icon: FaInstagram,
        href: "https://instagram.com/yourusername",
        label: "Instagram",
    },
];

export default function ContactCTA() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black py-24"
        >
            {/* Background Glow */}
            <div className="absolute inset-0">
                <div className="absolute left-10 top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[150px]" />
                <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6">
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">
                            <Sparkles size={16} />
                            Contact Us
                        </span>

                        <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
                            Let's Build
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                                {" "}
                                Smarter Finance
                            </span>{" "}
                            Together
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            Have questions, feedback, or suggestions? We'd love to hear from
                            you. Reach out to the MoneyFlow team and we'll get back to you as
                            soon as possible.
                        </p>

                        <div className="mt-10 space-y-5">
                            {contactInfo.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <a
                                        key={item.title}
                                        href={item.href}
                                        className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:border-emerald-500/30 hover:bg-white/10"
                                    >
                                        <div
                                            className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color}`}
                                        >
                                            <Icon className="h-6 w-6 text-white" />
                                        </div>

                                        <div>
                                            <p className="text-sm text-slate-400">
                                                {item.title}
                                            </p>

                                            <h4 className="font-semibold text-white">
                                                {item.value}
                                            </h4>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>

                        {/* Socials */}
                        <div className="mt-10 flex gap-4">
                            {socials.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-500 hover:text-white hover:scale-110"
                                    >
                                        <Icon className="h-6 w-6" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                            <h3 className="text-3xl font-bold text-white">
                                Send us a Message
                            </h3>

                            <p className="mt-3 text-slate-400">
                                We'll reply as soon as possible.
                            </p>

                            <form className="mt-8 space-y-6">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-emerald-500"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-emerald-500"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        placeholder="Subject"
                                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-emerald-500"
                                    />
                                </div>

                                <div>
                                    <textarea
                                        rows={5}
                                        placeholder="Write your message..."
                                        className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-emerald-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-4 font-semibold text-white transition hover:scale-[1.02]"
                                >
                                    <Send className="h-5 w-5" />
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </motion.div>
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
                        <MessageCircle className="h-10 w-10 text-white" />
                    </div>

                    <h3 className="mt-8 text-4xl font-bold text-white">
                        Ready to Take Control of Your Finances?
                    </h3>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                        Download MoneyFlow today and experience AI-powered personal finance
                        management with beautiful analytics, budgeting, and smart insights.
                    </p>

                    <div className="mt-10 flex flex-wrap justify-center gap-5">
                        <a
                            href="#download"
                            className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 px-8 py-4 font-semibold text-white transition hover:scale-105"
                        >
                            Download MoneyFlow
                            <ArrowRight className="h-5 w-5" />
                        </a>

                        <a
                            href="#features"
                            className="rounded-xl border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/5"
                        >
                            Explore Features
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}