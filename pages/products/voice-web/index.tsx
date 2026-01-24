import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Mic,
  ArrowRight,
  CheckCircle,
  Zap,
  MousePointer,
  ArrowDown,
  Navigation,
} from "lucide-react";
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

export default function VoiceWeb() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps = [
    {
      id: 1,
      label: "User Command",
      description: "I want to apply for a personal loan.",
      icon: Mic,
      color: "#4591ce",
    },
    {
      id: 2,
      label: "Navigate",
      description: "Superbot navigates to /loans/personal",
      icon: Navigation,
      color: "#4591ce",
    },
    {
      id: 3,
      label: "Scroll & Focus",
      description: "Scrolls to form and focuses 'Name' field",
      icon: MousePointer,
      color: "#fdcb16",
    },
    {
      id: 4,
      label: "Ready",
      description: "Form ready for instant completion",
      icon: CheckCircle,
      color: "#fdcb16",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-[#4591ce]/10">
      {/* --- HERO BANNER (With Image Integration) --- */}
      <header className="relative pt-12 pb-24 overflow-hidden bg-[#4591CE] text-white">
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
              <h1 className="text-5xl lg:text-7xl font-black mb-6 tracking-tighter leading-[1.1]">
                Turn Your Website
                <span className="text-[#4591ce]"> into a Concierge</span>
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                This isn't a passive screen reader (like UserWay). This is an
                active agent. It fills forms, navigates pages, and executes
                tasks.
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

      {/* --- INTERACTIVE USE CASE DEMO --- */}
      <main className="container mx-auto px-6 -mt-12 relative z-20">
        <section className="py-16 lg:py-20">
          <div className="w-full max-w-[1600px] mx-auto">
            {/* Compact Section Header */}
            <div className="text-center mb-12">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border mb-6"
                style={{ borderColor: "#4591ce" }}
              >
                <Zap size={16} strokeWidth={2.5} style={{ color: "#4591ce" }} />
                <span
                  className="text-xs font-bold tracking-wider"
                  style={{ color: "#4591ce" }}
                >
                  SEE IT IN ACTION
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-tight">
                <span style={{ color: "#4591ce" }}>Voice Command</span> to{" "}
                <span style={{ color: "#fdcb16" }}>Instant Action</span>
              </h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Watch how Superbot transforms a simple voice command into
                intelligent website interaction.
              </p>
            </div>

            {/* Main Demo Area */}
            <div className="relative">
              {/* Connection Lines Background */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent hidden lg:block"></div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Left Side - Compact Steps */}
                <div className="lg:col-span-4 space-y-4">
                  {steps.map((step, index) => {
                    const StepIcon = step.icon;
                    const isActive = activeStep === index;
                    const isPast = index < activeStep;

                    return (
                      <div
                        key={step.id}
                        className={`relative group cursor-pointer transition-all duration-500 ${
                          isActive ? "scale-105" : "scale-100 hover:scale-102"
                        }`}
                        onClick={() => setActiveStep(index)}
                      >
                        {/* Simple Card */}
                        <div
                          className={`relative bg-white rounded-2xl p-5 border-2 transition-all duration-500 ${
                            isActive ? "shadow-xl" : "shadow-md hover:shadow-lg"
                          }`}
                          style={{
                            borderColor: isActive ? step.color : "#e2e8f0",
                          }}
                        >
                          <div className="flex items-center gap-4">
                            {/* Compact Icon */}
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-all duration-500 flex-shrink-0 ${
                                isActive ? "scale-110" : ""
                              }`}
                              style={{
                                background:
                                  isActive || isPast
                                    ? `linear-gradient(135deg, ${step.color} 0%, ${step.color}dd 100%)`
                                    : "#f1f5f9",
                              }}
                            >
                              <StepIcon
                                size={24}
                                className={`${isActive || isPast ? "text-white" : "text-slate-400"}`}
                                strokeWidth={2.5}
                              />
                            </div>

                            {/* Compact Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className="text-xs font-bold"
                                  style={{
                                    color: isActive ? step.color : "#64748b",
                                  }}
                                >
                                  {step.label}
                                </span>
                                {isActive && (
                                  <div className="flex gap-1">
                                    <div
                                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                                      style={{ backgroundColor: step.color }}
                                    ></div>
                                    <div
                                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                                      style={{
                                        animationDelay: "0.2s",
                                        backgroundColor: step.color,
                                      }}
                                    ></div>
                                    <div
                                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                                      style={{
                                        animationDelay: "0.4s",
                                        backgroundColor: step.color,
                                      }}
                                    ></div>
                                  </div>
                                )}
                                {isPast && !isActive && (
                                  <CheckCircle
                                    size={14}
                                    style={{ color: "#4591ce" }}
                                    strokeWidth={2.5}
                                  />
                                )}
                              </div>
                              <p className="text-sm text-slate-600 leading-snug line-clamp-2">
                                {step.description}
                              </p>
                            </div>
                          </div>

                          {/* Active Indicator */}
                          {isActive && (
                            <div
                              className="absolute left-0 top-0 w-1.5 h-full rounded-l-2xl"
                              style={{ backgroundColor: step.color }}
                            ></div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Side - Compact Browser */}
                <div className="lg:col-span-8">
                  <div className="sticky top-8">
                    {/* Simpler Browser */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-slate-200">
                      {/* Minimal Browser Chrome */}
                      <div className="bg-slate-50 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="flex-1 bg-white rounded-lg px-4 py-2 text-xs font-mono text-slate-500 flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: "#4591ce" }}
                          ></div>
                          {activeStep >= 1
                            ? "example.com/loans/personal"
                            : "example.com"}
                        </div>
                      </div>

                      {/* Compact Content Area */}
                      <div className="bg-gradient-to-br from-slate-50 to-white p-6 min-h-[320px] relative">
                        {/* Step 0: Listening */}
                        {activeStep === 0 && (
                          <div className="text-center py-12 animate-fade-in">
                            <div
                              className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg"
                              style={{
                                background:
                                  "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
                              }}
                            >
                              <Mic
                                size={36}
                                className="text-white animate-pulse"
                                strokeWidth={2.5}
                              />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">
                              Listening...
                            </h3>
                            <p className="text-sm text-slate-600">
                              Say anything to get started
                            </p>
                          </div>
                        )}

                        {/* Step 1: Voice Command */}
                        {activeStep === 1 && (
                          <div className="animate-fade-in space-y-4">
                            <div
                              className="bg-white rounded-xl p-5 shadow-lg border-2"
                              style={{ borderColor: "#4591ce" }}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md"
                                  style={{
                                    background:
                                      "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
                                  }}
                                >
                                  <span className="text-white font-bold">
                                    U
                                  </span>
                                </div>
                                <div className="flex-1">
                                  <div
                                    className="text-xs font-bold mb-1"
                                    style={{ color: "#4591ce" }}
                                  >
                                    YOU SAID
                                  </div>
                                  <p className="text-base text-slate-800 font-medium">
                                    "I want to apply for a personal loan."
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 px-2">
                              <div className="flex gap-1">
                                <div
                                  className="w-2 h-2 rounded-full animate-bounce"
                                  style={{ backgroundColor: "#4591ce" }}
                                ></div>
                                <div
                                  className="w-2 h-2 rounded-full animate-bounce"
                                  style={{
                                    animationDelay: "0.2s",
                                    backgroundColor: "#4591ce",
                                  }}
                                ></div>
                                <div
                                  className="w-2 h-2 rounded-full animate-bounce"
                                  style={{
                                    animationDelay: "0.4s",
                                    backgroundColor: "#4591ce",
                                  }}
                                ></div>
                              </div>
                              <span className="text-sm font-bold text-slate-600">
                                Processing...
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Step 2: Navigate */}
                        {activeStep === 2 && (
                          <div className="animate-fade-in space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                                style={{
                                  background:
                                    "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
                                }}
                              >
                                <Navigation
                                  size={20}
                                  className="text-white"
                                  strokeWidth={2.5}
                                />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-500">
                                  NAVIGATING TO
                                </div>
                                <div
                                  className="text-base font-bold"
                                  style={{ color: "#4591ce" }}
                                >
                                  /loans/personal
                                </div>
                              </div>
                            </div>

                            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
                              <h3 className="text-xl font-bold text-slate-800 mb-2">
                                Personal Loans
                              </h3>
                              <p className="text-sm text-slate-600 mb-4">
                                Get instant approval up to ₹10 lakhs
                              </p>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="h-16 bg-slate-100 rounded-lg animate-pulse"></div>
                                <div className="h-16 bg-slate-100 rounded-lg animate-pulse"></div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Step 3: Form Focus */}
                        {activeStep === 3 && (
                          <div className="animate-fade-in space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                                style={{
                                  background:
                                    "linear-gradient(135deg, #fdcb16 0%, #e6b800 100%)",
                                }}
                              >
                                <MousePointer
                                  size={20}
                                  className="text-slate-900"
                                  strokeWidth={2.5}
                                />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-500">
                                  SCROLLING & FOCUSING
                                </div>
                                <div
                                  className="text-base font-bold"
                                  style={{ color: "#fdcb16" }}
                                >
                                  Application Form
                                </div>
                              </div>
                            </div>

                            <div
                              className="bg-white rounded-xl p-6 shadow-lg border-2"
                              style={{ borderColor: "#fdcb16" }}
                            >
                              <h3 className="text-lg font-bold text-slate-800 mb-4">
                                Loan Application
                              </h3>
                              <div className="space-y-3">
                                <div className="relative">
                                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                    Full Name *
                                  </label>
                                  <input
                                    type="text"
                                    className="w-full px-4 py-2.5 border-2 rounded-lg text-sm"
                                    style={{ borderColor: "#fdcb16" }}
                                    placeholder="Enter your name"
                                  />
                                  <div
                                    className="absolute -right-2 -top-2 w-7 h-7 rounded-full flex items-center justify-center shadow-lg animate-bounce"
                                    style={{ backgroundColor: "#fdcb16" }}
                                  >
                                    <MousePointer
                                      size={14}
                                      className="text-slate-900"
                                      strokeWidth={2.5}
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-xs font-bold text-slate-500 mb-1.5">
                                    Email
                                  </label>
                                  <input
                                    type="email"
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm"
                                    placeholder="your@email.com"
                                    disabled
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Edge Computing Badge - Original Floating Style */}
                    <div className="absolute -bottom-6 -right-6 hidden lg:block">
                      <div className="relative">
                        <div
                          className="absolute inset-0 rounded-2xl blur-xl opacity-40 animate-pulse"
                          style={{ backgroundColor: "#f4f8fc" }}
                        ></div>
                        <div
                          className="relative bg-white rounded-2xl px-6 py-4 shadow-2xl border-2"
                          style={{ borderColor: "#4591ce" }}
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg overflow-hidden"
                              style={{
                                background:
                                  "linear-gradient(135deg, #f4f8fc 0%, #f4f8fc 100%)",
                              }}
                            >
                              <img
                                src="/assets/mascot.png"
                                alt="Superbot Mascot"
                                className="h-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="text-xs font-black text-slate-500 uppercase tracking-wider">
                                Edge Computing
                              </div>
                              <div className="text-base font-black text-slate-800">
                                Instant Response
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Technical Info Section */}
            <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-12  mt-16">
              <div className="relative rounded-3xl p-12 lg:p-20 text-center overflow-hidden shadow-2xl text-white">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="/assets/img/HERO-BG.webp"
                    alt="Background"
                    className="w-full h-full object-cover opacity-50"
                  />

                  {/* Gradient Overlay (same as header) */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#4591ce]/80 via-[#4591ce]/60 to-transparent"></div>
                </div>

                {/* Dotted Pattern */}
                <div className="absolute inset-0 opacity-10 z-0">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                      backgroundSize: "32px 32px",
                    }}
                  ></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                    style={{
                      borderColor: "#fdcb16",
                      backgroundColor: "rgba(253, 203, 22, 0.1)",
                    }}
                  >
                    <Zap
                      size={18}
                      style={{ color: "#fdcb16" }}
                      strokeWidth={2.5}
                    />
                    <span
                      className="text-xs font-bold tracking-wider"
                      style={{ color: "#fdcb16" }}
                    >
                      TECHNICAL EDGE
                    </span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-black mb-4">
                    Browser-Based{" "}
                    <span style={{ color: "#fdcb16" }}>Intelligence</span>
                  </h3>

                  <p className="text-base lg:text-lg text-white-300 leading-relaxed">
                    Superbot runs directly on the browser edge, ensuring{" "}
                    <span className="font-bold" style={{ color: "#fdcb16" }}>
                      instant interaction with zero latency
                    </span>
                    . No server round-trips. <br></br>No delays. Just pure,
                    lightning-fast voice-to-action conversion.
                  </p>

                  <button
                    className="group px-10 py-5 font-bold mt-3 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 inline-flex items-center gap-3 text-lg"
                    style={{ backgroundColor: "#fdcb16", color: "#1e293b" }}
                  >
                    Get Started Today
                    <ArrowRight
                      size={24}
                      className="group-hover:translate-x-2 transition-transform duration-300"
                      strokeWidth={2.5}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <VoiceAISection />

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes wave {
          0%,
          100% {
            height: 20px;
          }
          50% {
            height: 50px;
          }
        }
        @keyframes typing {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-wave {
          animation: wave 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
