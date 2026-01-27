import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import Contact from "@/component/Icons/Contact";
import Call from "@/component/Icons/Call";
import Time from "@/component/Icons/Time";
import Phone from "@/component/Icons/Phone";
import Reduce from "@/component/Icons/Reduce";
import Roi from "@/component/Icons/Roi";
import VoiceAISection from "@/component/VoiceAISection";
import Feature from "@/component/Feature";
import Feature1 from "@/component/Feature1";
import Dashboard from "@/component/Dashboard";
import { useSEO } from "../../../src/utils/useSEO";

export default function ProductPage() {
  const BRAND_COLOR = "#4a7fc4";
  const GOLD_COLOR = "#fdcb16";
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  useSEO({
    title: "Telephonic Agent | Voice AI That Speaks India | Superbot",
    description: "SuperBot, the AI Voice Bot & Conversational AI Platform...",
    keywords: [
      "Superbot",
      "Voice AI That Speaks India",
      "Product",
      "Technology",
      "India",
      "aivoicebot",
      "voicebot",
    ],
    // image: "https://superbot.one/assets/img/og-about.jpg",  // 👈 Ya image URL
    url: "https://superbot.one/products/telephonic-agent",
  });
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-[#4591ce]/10">
      {/* --- HERO BANNER (With Image Integration) --- */}
      <header className="relative pt-12 pb-12 overflow-hidden bg-[#4591CE] text-white">
        {/* Banner Image as Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/img/HERO-BG.webp"
            alt="Voice AI That Speaks India."
            className="w-full h-full object-cover opacity-50"
          />
          {/* Subtle dark gradient for text clarity */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4591ce]/20 text-[#4591ce] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#4591ce]/30 backdrop-blur-md">
                <Sparkles size={12} />
                Voice AI That Speaks India
              </div>
              <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
                Scale Your Call
                <span className="text-[#4591ce]"> Center to Infinity</span>
              </h1>
              <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                Built entirely in-house for the 1.4 billion voices of Bharat.
                Native. Sovereign. Infinite.
              </p>
            </div>
            {/* Right Images */}
            <div className="hidden lg:block relative">
              <img
                src="/assets/img/mascot.webp"
                alt="Voice AI That Speaks India."
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </header>

      {/* --- ROI SECTION: Turn Efficiency into Profit --- */}
      <main className="container mx-auto px-6 -mt-12 relative z-20 pb-0">
        <Feature />
        <Feature1 />
        <Dashboard />

        <div className="bg-gradient-to-br from-[#4591ce]/5 via-white to-[#4591ce]/5 rounded-3xl  p-8 lg:p-16 border border-[#4591ce]/10">
          {/* Section Header */}
          <div className="flex justify-center mb-12">
            <div className="max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4591ce]/10 text-[#4591ce] text-xs font-bold uppercase tracking-wide mb-4 border border-[#4591ce]/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill="#FDCB16"
                    d="M8 1.5A6.5 6.5 0 1 0 14.5 8 6.507 6.507 0 0 0 8 1.5zm.75 9.5H8.5v.5a.5.5 0 0 1-1 0V11h-1a.5.5 0 0 1 0-1h2.25a.75.75 0 1 0 0-1.5h-1.5a1.75 1.75 0 1 1 0-3.5h.25v-.5a.5.5 0 1 1 1 0V5h1a.5.5 0 0 1 0 1H7.25a.75.75 0 0 0 0 1.5h1.5a1.75 1.75 0 1 1 0 3.5z"
                  ></path>
                </svg>
                Success-Driven
              </div>
              <header
                className={`text-center mb-16 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Turn <span style={{ color: BRAND_COLOR }}>Efficiency</span>{" "}
                  <span style={{ color: GOLD_COLOR }}>Profit</span>
                </h1>
                <div
                  className="w-20 h-1 mx-auto rounded-full mb-6 shimmer-line"
                  style={{ backgroundColor: BRAND_COLOR }}
                ></div>
              </header>
            </div>
          </div>

          {/* Stats Grid - 3 Columns */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* Card 1: 50% */}
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Contact />
                <h3 className="text-4xl font-black text-600 mb-2">50%</h3>
                <p className="text-slate-600 font-medium leading-snug">
                  Bring down Errors & Inaccuracies by 50%
                </p>
              </div>

              {/* Card 2: 90% */}
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Call />
                <h3 className="text-4xl font-black text-600 mb-2">90%</h3>
                <p className="text-slate-600 font-medium leading-snug">
                  Automate Inbound/Outbound Calls by 90%
                </p>
              </div>
            </div>

            {/* CENTER COLUMN */}
            <div className="space-y-6">
              {/* Card 3: 70% */}
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Time />
                <h3 className="text-4xl font-black text-600 mb-2">70%</h3>
                <p className="text-slate-600 font-medium leading-snug">
                  Decrease Average Handling Time (AHT) by 70%
                </p>
              </div>

              {/* Center ROI Image with Connecting Lines */}
              <div className="flex items-center justify-center">
                <div className="relative">
                  {/* Top Line */}
                  <svg
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6"
                    width="2"
                    height="24"
                    viewBox="0 0 2 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path opacity="0.48" d="M1 24L1 0" stroke="#FDCB16"></path>
                  </svg>

                  {/* Left Line */}
                  <svg
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6"
                    width="24"
                    height="2"
                    viewBox="0 0 24 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path opacity="0.48" d="M0 1H24" stroke="#FDCB16"></path>
                  </svg>

                  {/* Right Line */}
                  <svg
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6"
                    width="24"
                    height="2"
                    viewBox="0 0 24 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path opacity="0.48" d="M0 1H24" stroke="#FDCB16"></path>
                  </svg>

                  {/* Center Image */}
                  <Roi />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* Card 4: 55% */}
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Phone />
                <h3 className="text-4xl font-black text-600 mb-2">55%</h3>
                <p className="text-slate-600 font-medium leading-snug">
                  Drop Call Abandonment Rates by 55%
                </p>
              </div>

              {/* Card 5: 80% */}
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Reduce />
                <h3 className="text-4xl font-black text-600 mb-2">80%</h3>
                <p className="text-slate-600 font-medium leading-snug">
                  Reduce Customer Effort Score (CES) by 80%
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <VoiceAISection />
    </div>
  );
}
