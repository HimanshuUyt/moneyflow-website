"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TrustedCompanies from "@/components/home/TrustedCompanies";
import Statistics from "@/components/home/statistics";
import Features from "@/components/home/Features";
import WhyMoneyFlow from "@/components/home/WhyMoneyFlow";
import AppShowcase from "@/components/home/AppShowcase";
import AISection from "@/components/home/AISection";
import DownloadSection from "@/components/home/DownloadSection";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/layout/Footer";


export default function SplashScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <main className="overflow-x-hidden">
        <Hero />
        <TrustedCompanies />
        <Statistics />
        <Features />
        <WhyMoneyFlow />
        <AppShowcase />
        <AISection />
        <DownloadSection />
        <Testimonials />
        <FAQ />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}