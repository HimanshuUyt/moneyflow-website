"use client";

import Link from "next/link";
import {
  Wallet,
  Download,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa6";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Screenshots", href: "/screenshots" },
  { name: "Download", href: "/download" },
  { name: "FAQ", href: "/faq" },
];

const supportLinks = [
  { name: "Documentation", href: "/docs" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

const featureLinks = [
  "Expense Tracking",
  "Income Tracking",
  "Budget Planning",
  "AI Assistant",
  "Analytics",
  "Cloud Backup",
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600">
                <Wallet className="h-6 w-6" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">MoneyFlow</h2>
                <p className="text-sm text-slate-400">
                  Smart Expense Tracker
                </p>
              </div>
            </div>

            <p className="mt-6 leading-7 text-slate-400">
              Manage your income, expenses, budgets, reports, analytics and AI
              insights with a beautiful and secure finance management platform.
            </p>

            <Link
              href="/apk/moneyflow.apk"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
            >
              <Download size={18} />
              Download APK
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-slate-400 transition hover:text-white"
                  >
                    <ArrowUpRight size={15} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Features</h3>

            <ul className="space-y-3">
              {featureLinks.map((feature) => (
                <li
                  key={feature}
                  className="text-slate-400 transition hover:text-white"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Contact</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-blue-400" />
                <span className="text-slate-400">
                  support@moneyflow.com
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-blue-400" />
                <span className="text-slate-400">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-blue-400" />
                <span className="text-slate-400">
                  Surat, Gujarat, India
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex gap-4">
              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-blue-600"
              >
                <FaGithub size={20} />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-blue-600"
              >
                <FaLinkedin size={20} />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-pink-600"
              >
                <FaInstagram size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Support Links */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            {supportLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} MoneyFlow. All rights reserved.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-sm text-slate-500 md:flex-row">
          <span>
            Made with ❤️ in India using Next.js, Tailwind CSS & Flutter.
          </span>

          <span>Version 1.0.0</span>
        </div>
      </div>
    </footer>
  );
}