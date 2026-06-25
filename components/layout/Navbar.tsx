"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Download, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/layout/ThemeToggle";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Why MoneyFlow", href: "/#why-moneyflow" },
  { label: "Showcase", href: "/#showcase" },
  { label: "AI", href: "/#ai" },
  { label: "Download", href: "/#download" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-white/80 shadow-lg backdrop-blur-xl dark:bg-slate-950/70"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-xl font-extrabold text-white shadow-[0_10px_30px_rgba(59,130,246,.45)]">
              M
            </div>

            <div>
              <h2 className="text-xl font-bold">MoneyFlow</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Smart Expense Tracker
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Theme placeholder */}
            <ThemeToggle />

            <Link
              href="/admin"
              className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition hover:bg-gray-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <ShieldCheck size={18} />
              Admin
            </Link>

            <Link
              href="/apk/moneyflow.apk"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
            >
              <Download size={18} />
              Download APK
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 24 }}
              className="fixed right-0 top-0 z-50 flex h-screen w-[85%] max-w-sm flex-col bg-slate-950 shadow-2xl lg:hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-xl font-bold text-white shadow-lg">
                    M
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-white">
                      MoneyFlow
                    </h2>

                    <p className="text-xs text-slate-400">
                      Smart Finance
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X size={28} />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto px-6 py-6">
                <div className="space-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-slate-300 transition hover:bg-blue-600 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </nav>

              {/* Footer */}
              <div className="border-t border-slate-800 p-6">
                <div className="mb-4">
                  <ThemeToggle />
                </div>

                <div className="space-y-3">
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-3 font-semibold text-white transition hover:bg-slate-800"
                  >
                    <ShieldCheck size={18} />
                    Admin Panel
                  </Link>

                  <Link
                    href="/apk/moneyflow.apk"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                  >
                    <Download size={18} />
                    Download APK
                  </Link>
                </div>

                <p className="mt-5 text-center text-xs text-slate-500">
                  © 2026 MoneyFlow
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}