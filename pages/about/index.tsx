import React, { useState, useEffect, } from "react";
import {
  Newspaper,
  Radio,
  ShieldCheck,
  Mic,
  Zap,
  Server,
  Waves,
  Brain,
  Code,
  Sparkles,
  ArrowRight,
  Network,
  Headphones,
  MessageSquare,
  Settings,
  Bot
} from "lucide-react";
import { useSEO } from "../../src/utils/useSEO";


export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
 useSEO({
  title: "About Us | Voice AI That Speaks India | Superbot",
  description: "SuperBot, the AI Voice Bot & Conversational AI Platform...",
  keywords: ["Superbot", "Voice AI That Speaks India", "About", "Technology", "India", "aivoicebot", "voicebot"],
  // image: "https://superbot.one/assets/img/og-about.jpg",  // 👈 Ya image URL
  url: "https://superbot.one/about"
});

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans">
      {/* Compact Header */}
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
                <Sparkles size={12} /> Bharat's Sovereign Voice AI
              </div>
              <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
                Engineering <br />
                <span className="text-[#4591ce]">Sovereignty</span>
              </h1>
              <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                We didn't just build a bot. We built the infrastructure that powers it.
              </p>
            </div>

            {/* Right Images */}
            <div className="hidden lg:block relative">
              <img
                src="/assets/img/mascot.webp"
                alt="Voice AI That Speaks India."
                className="w-full h-auto rounded-lg "
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 lg:px-6 -mt-8 relative z-20 pb-12 pt-8">
        {/* Stack Visualization Section with Images */}
        <section className="py-12 overflow-hidden">
          <div className="w-full max-w-7xl mx-auto">
            {/* Section Heading */}
            <div
              className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4591ce]/10 border border-[#4591ce]/20 mb-4">
                <Sparkles className="w-4 h-4 text-[#4591ce]" />
                <span className="text-sm font-bold text-[#4591ce] uppercase tracking-wider">
                  Our Technology
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black mb-3">
                The <span className="text-[#4591ce]">Stack</span>
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto text-base leading-relaxed px-4">
                Vertically integrated infrastructure powering Superbot — from telecom rails to intelligent agents.
              </p>
            </div>

            {/* Stack Layers with Images - Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 px-4">
              {/* Left Column - Vertical Stack */}
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0f172a] via-[#4591ce] to-[#fdcb16] opacity-20 hidden md:block"></div>

                {/* Stack Items */}
                <div className="space-y-5">
                  {[
                    {
                      title: "Physical Telecom Infrastructure",
                      desc: "SIP Trunks, VoIP Servers, Carrier-grade routing",
                      color: "#fdcb16",
                      gradient: "from-[#fdcb16] to-[#e6b800]",
                      icon: Server,
                      delay: "0ms",
                    },
                    {
                      title: "Acoustic Models",
                      desc: "Noise cancellation, accent & intent detection",
                      color: "#4591ce",
                      gradient: "from-[#4591ce] to-[#3a7ab8]",
                      icon: Waves,
                      delay: "100ms",
                    },
                    {
                      title: "Proprietary ASR / TTS Engine",
                      desc: "Code-mixed speech engine built for India",
                      color: "#fdcb16",
                      gradient: "from-[#fdcb16] to-[#e6b800]",
                      icon: Brain,
                      delay: "200ms",
                    },
                    {
                      title: "Logic Layer",
                      desc: "Functions, validations, workflows, API bridge",
                      color: "#4591ce",
                      gradient: "from-[#4591ce] to-[#3a7ab8]",
                      icon: Code,
                      delay: "300ms",
                    },
                    {
                      title: "The Superbot Agent",
                      desc: "Autonomous conversational intelligence",
                      color: "#fdcb16",
                      gradient: "from-[#fdcb16] to-[#e6b800]",
                      icon: Zap,
                      textDark: true,
                      iconDark: true,
                      delay: "400ms",
                    },
                  ].map((layer, i) => {
                    const IconComponent = layer.icon;
                    return (
                      <div
                        key={i}
                        className={`relative group transition-all duration-700 ${
                          isVisible
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-10"
                        }`}
                        style={{ transitionDelay: layer.delay }}
                      >
                        {/* Card */}
                        <div className="relative rounded-2xl shadow-lg bg-white border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${layer.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                          ></div>

                          {/* Content */}
                          <div className="relative p-4 lg:p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
                            {/* Icon Circle */}
                            <div className="relative flex-shrink-0">
                              <div
                                className={`absolute inset-0 bg-gradient-to-br ${layer.gradient} rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
                              ></div>
                              <div
                                className={`relative w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-gradient-to-br ${layer.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}
                              >
                                <IconComponent
                                  className={`w-6 h-6 lg:w-7 lg:h-7 ${layer.iconDark ? "text-slate-900" : "text-white"}`}
                                  strokeWidth={2}
                                />
                              </div>
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                                <h3
                                  className={`text-lg lg:text-xl font-bold ${
                                    layer.textDark
                                      ? "text-slate-900"
                                      : "text-slate-800"
                                  } group-hover:text-[#4591ce] transition-colors duration-300`}
                                >
                                  {layer.title}
                                </h3>
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200 flex-shrink-0 self-start sm:self-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#4591ce] animate-pulse"></div>
                                  Layer {i + 1}
                                </span>
                              </div>
                              <p className="text-slate-600 text-sm lg:text-base leading-relaxed">
                                {layer.desc}
                              </p>
                            </div>
                          </div>

                          {/* Bottom Border Accent */}
                          <div
                            className={`h-1 bg-gradient-to-r ${layer.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}
                          ></div>
                        </div>

                        {/* Connector Dot */}
                        <div
                          className="absolute left-6 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-3 border-white shadow-lg hidden md:block z-10 group-hover:scale-125 transition-transform duration-300"
                          style={{
                            backgroundColor: layer.color,
                            boxShadow: "0 0 0 3px rgba(69, 145, 206, 0.1)",
                          }}
                        ></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column - Visual Representation */}
              <div className="hidden lg:flex flex-col justify-center gap-8">
                {/* Infrastructure Visual */}
                <div
                  className={`transition-all duration-1000 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
                  style={{ transitionDelay: "200ms" }}
                >
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl border border-slate-700">
                    <div className="absolute inset-0 opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                          backgroundSize: "20px 20px",
                        }}
                      ></div>
                    </div>
                    <div className="relative flex flex-col items-center text-center space-y-6">
                      {/* Network Icon Cluster */}
                      <div className="flex gap-4 items-center justify-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fdcb16] to-[#e6b800] flex items-center justify-center shadow-lg">
                          <Network className="w-6 h-6 text-slate-900" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] flex items-center justify-center shadow-lg">
                          <Server className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fdcb16] to-[#e6b800] flex items-center justify-center shadow-lg">
                          <Radio className="w-6 h-6 text-slate-900" strokeWidth={2} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">Carrier-Grade Infrastructure</h4>
                        <p className="text-slate-400 text-sm">Physical telecom network with 99.99% uptime</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Processing Visual */}
                <div
                  className={`transition-all duration-1000 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
                  style={{ transitionDelay: "400ms" }}
                >
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] p-8 shadow-2xl">
                    <div className="absolute inset-0 opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                          backgroundSize: "20px 20px",
                        }}
                      ></div>
                    </div>
                    <div className="relative flex flex-col items-center text-center space-y-6">
                      {/* Audio Processing Icons */}
                      <div className="flex gap-4 items-center justify-center">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <Waves className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <Headphones className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <Brain className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">Intelligent Processing</h4>
                        <p className="text-blue-100 text-sm">Advanced acoustic models & speech recognition</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Agent Visual */}
                <div
                  className={`transition-all duration-1000 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
                  style={{ transitionDelay: "600ms" }}
                >
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#fdcb16] to-[#e6b800] p-8 shadow-2xl">
                    <div className="absolute inset-0 opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,0,0,0.3) 1px, transparent 0)`,
                          backgroundSize: "20px 20px",
                        }}
                      ></div>
                    </div>
                    <div className="relative flex flex-col items-center text-center space-y-6">
                      {/* Agent Icons */}
                      <div className="flex gap-4 items-center justify-center">
                        <div className="w-12 h-12 rounded-xl bg-slate-900/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <Bot className="w-6 h-6 text-slate-900" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-slate-900/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <MessageSquare className="w-6 h-6 text-slate-900" strokeWidth={2} />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-slate-900/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <Zap className="w-6 h-6 text-slate-900" strokeWidth={2} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Superbot Intelligence</h4>
                        <p className="text-slate-800 text-sm">Autonomous conversational AI agent</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why It Matters */}
            <div
              className={`mt-16 w-full max-w-6xl mx-auto px-4 transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="text-center mb-10">
                <h3 className="text-2xl lg:text-4xl font-black mb-3">
                  Why <span className="text-[#4591ce]">Full-Stack</span> Matters
                </h3>
                <p className="text-slate-600 max-w-2xl mx-auto text-base">
                  Complete control over every layer means unmatched performance, security, and reliability.
                </p>
              </div>

              {/* Benefits Grid */}
              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                <div className="group bg-white rounded-2xl p-6 lg:p-7 shadow-lg border border-slate-200 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #4591ce 1px, transparent 0)`,
                        backgroundSize: "20px 20px",
                      }}
                    ></div>
                  </div>

                  <div className="relative w-14 h-14 lg:w-16 lg:h-16 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-xl bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] shadow-lg transition-all duration-500">
                      <Radio className="w-7 h-7 lg:w-8 lg:h-8 text-white group-hover:scale-110 transition-transform duration-500" strokeWidth={2} />
                    </div>
                  </div>

                  <h4 className="text-lg lg:text-xl font-bold mb-3 text-slate-900 group-hover:text-[#4591ce] transition-colors duration-300">
                    Rock-Solid Stability
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                    We don't break when an API updates. Full ownership means predictable uptime and zero external dependencies.
                  </p>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4591ce] to-[#3a7ab8] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                <div className="group bg-white rounded-2xl p-6 lg:p-7 shadow-lg border border-slate-200 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #fdcb16 1px, transparent 0)`,
                        backgroundSize: "20px 20px",
                      }}
                    ></div>
                  </div>

                  <div className="relative w-14 h-14 lg:w-16 lg:h-16 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#fdcb16] to-[#e6b800] rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-xl bg-gradient-to-br from-[#fdcb16] to-[#e6b800] shadow-lg transition-all duration-500">
                      <ShieldCheck className="w-7 h-7 lg:w-8 lg:h-8 text-slate-900 group-hover:scale-110 transition-transform duration-500" strokeWidth={2} />
                    </div>
                  </div>

                  <h4 className="text-lg lg:text-xl font-bold mb-3 text-slate-900 group-hover:text-[#e6b800] transition-colors duration-300">
                    Fort Knox Security
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                    Financial and customer data stays inside our hardened perimeter. No third-party access, ever.
                  </p>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#fdcb16] to-[#e6b800] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                <div className="group bg-white rounded-2xl p-6 lg:p-7 shadow-lg border border-slate-200 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #4591ce 1px, transparent 0)`,
                        backgroundSize: "20px 20px",
                      }}
                    ></div>
                  </div>

                  <div className="relative w-14 h-14 lg:w-16 lg:h-16 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-xl bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] shadow-lg transition-all duration-500">
                      <Mic className="w-7 h-7 lg:w-8 lg:h-8 text-white group-hover:scale-110 transition-transform duration-500" strokeWidth={2} />
                    </div>
                  </div>

                  <h4 className="text-lg lg:text-xl font-bold mb-3 text-slate-900 group-hover:text-[#4591ce] transition-colors duration-300">
                    Lightning Speed
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                    No network hops across oceans. Just instant, low-latency response for seamless conversations.
                  </p>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4591ce] to-[#3a7ab8] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom CTA */}
      <div className="w-full max-w-6xl mx-auto px-4 lg:px-6 pb-12">
        <div className="relative rounded-2xl p-8 lg:p-12 text-center overflow-hidden shadow-xl text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/img/HERO-BG.webp"
              alt="Background"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#4591ce]/80 via-[#4591ce]/60 to-transparent"></div>
          </div>

          <div className="absolute inset-0 opacity-10 z-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '24px 24px'
              }}
            ></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-black mb-4">
              Built Different. Built Better
            </h3>

            <p className="text-slate-200 text-base lg:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
              Experience the power of true vertical integration. Every layer optimized, every component owned.
            </p>

            <button
              className="group px-8 py-4 font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center gap-3 text-base"
              style={{ backgroundColor: '#fdcb16', color: '#1e293b' }}
            >
              Get Started Today
              <ArrowRight
                size={20}
                className="group-hover:translate-x-2 transition-transform duration-300"
                strokeWidth={2.5}
              />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}