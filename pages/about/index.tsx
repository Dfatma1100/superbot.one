import React, { useState, useEffect } from "react";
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
  ArrowRight
} from "lucide-react";

export default function AboutPage() {
  const [itemsToShow, setItemsToShow] = useState(8);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans">
      {/* Header */}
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
                      <Sparkles size={12} /> Bharat's Sovereign Voice AI
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black mb-6 tracking-tighter leading-[1.1]">
                     Engineering <br />
                      <span className="text-[#4591ce]">Sovereignty</span>
                    </h1>
                    <p className="text-lg text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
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
      <main className="w-full px-4 lg:px-8 xl:px-12 -mt-12 relative z-20 pb-20">
        {/* Enhanced Stack Visualization Section */}
        <section className="py-24 overflow-hidden">
          <div className="w-full max-w-[1600px] mx-auto">
            {/* Section Heading with Animation */}
            <div
              className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4591ce]/10 border border-[#4591ce]/20 mb-6">
                <Sparkles className="w-4 h-4 text-[#4591ce]" />
                <span className="text-sm font-bold text-[#4591ce] uppercase tracking-wider">
                  Our Technology
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-black mb-6">
                The <span className="text-[#4591ce]">Stack</span>
              </h2>
              <p className="text-slate-600 max-w-4xl mx-auto text-lg leading-relaxed px-4">
                Vertically integrated infrastructure powering Superbot — from
                telecom rails to intelligent agents.
              </p>
            </div>

            {/* Stack Layers with Enhanced Design */}
            <div className="relative w-full max-w-6xl mx-auto px-4">
              {/* Connecting Line */}
              <div className="absolute left-8 lg:left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0f172a] via-[#4591ce] to-[#fdcb16] opacity-20 hidden lg:block"></div>

              {/* Stack Items */}
              <div className="space-y-8 lg:space-y-10">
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
                      <div className="relative rounded-3xl shadow-xl bg-white border border-slate-200 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                        {/* Background Gradient Glow */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${layer.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                        ></div>

                        {/* Content */}
                        <div className="relative p-4 lg:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 lg:gap-8">
                          {/* Icon Circle */}
                          <div className="relative flex-shrink-0">
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${layer.gradient} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
                            ></div>
                            <div
                              className={`relative w-16 h-16 lg:w-18 lg:h-18 rounded-2xl bg-gradient-to-br ${layer.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}
                            >
                              <IconComponent
                                className={`w-8 h-8 lg:w-8 lg:h-8 ${layer.iconDark ? "text-slate-900" : "text-white"}`}
                                strokeWidth={2}
                              />
                            </div>
                          </div>

                          {/* Text Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                              <h3
                                className={`text-1xl lg:text-2xl font-bold ${
                                  layer.textDark
                                    ? "text-slate-900"
                                    : "text-slate-800"
                                } group-hover:text-[#4591ce] transition-colors duration-300`}
                              >
                                {layer.title}
                              </h3>
                              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-bold border border-slate-200 flex-shrink-0 self-start sm:self-center">
                                <div className="w-2 h-2 rounded-full bg-[#4591ce] animate-pulse"></div>
                                Layer {i + 1}
                              </span>
                            </div>
                            <p className="text-slate-600 text-base lg:text-lg leading-relaxed">
                              {layer.desc}
                            </p>
                          </div>

                          {/* Decorative Element */}
                          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent via-transparent to-white/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        </div>

                        {/* Bottom Border Accent */}
                        <div
                          className={`h-1.5 bg-gradient-to-r ${layer.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}
                        ></div>
                      </div>

                      {/* Connector Dot */}
                      <div
                        className="absolute left-8 lg:left-12 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow-lg hidden lg:block z-10 group-hover:scale-125 transition-transform duration-300"
                        style={{
                          backgroundColor: layer.color,
                          boxShadow: "0 0 0 4px rgba(69, 145, 206, 0.1)",
                        }}
                      ></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Why It Matters - Enhanced */}
            <div
              className={`mt-32 w-full max-w-7xl mx-auto px-4 transition-all duration-1000 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              {/* Section Title */}
              <div className="text-center mb-16">
                <h3 className="text-3xl lg:text-5xl font-black mb-6">
                  Why <span className="text-[#4591ce]">Full-Stack</span> Matters
                </h3>
                <p className="text-slate-600 max-w-3xl mx-auto text-lg">
                  Complete control over every layer means unmatched performance,
                  security, and reliability.
                </p>
              </div>

              {/* Benefits Grid */}
              <div className="grid md:grid-cols-3 gap-8 lg:gap-12 xl:gap-16">
                {/* Stability */}
                <div className="group bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-slate-200 text-center hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #4591ce 1px, transparent 0)`,
                        backgroundSize: "24px 24px",
                      }}
                    ></div>
                  </div>

                  {/* Icon */}
                  <div className="relative w-16 h-16 lg:w-22 lg:h-22 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] shadow-lg transition-all duration-500">
                      <Radio
                        className="w-8 h-8 lg:w-10 lg:h-10 text-white group-hover:scale-110 transition-transform duration-500"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl lg:text-1xl font-bold mb-4 text-slate-900 group-hover:text-[#4591ce] transition-colors duration-300">
                    Rock-Solid Stability
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
                    We don't break when an API updates. Full ownership means
                    predictable uptime and zero external dependencies.
                  </p>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4591ce] to-[#3a7ab8] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                {/* Security */}
                <div className="group bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-slate-200 text-center hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #fdcb16 1px, transparent 0)`,
                        backgroundSize: "24px 24px",
                      }}
                    ></div>
                  </div>

                  {/* Icon */}
                   <div className="relative w-16 h-16 lg:w-22 lg:h-22 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#fdcb16] to-[#e6b800] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#fdcb16] to-[#e6b800] shadow-lg transition-all duration-500">
                      <ShieldCheck
                        className="w-8 h-8 lg:w-10 lg:h-10 text-slate-900 group-hover:scale-110 transition-transform duration-500"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl lg:text-1xl font-bold mb-4 text-slate-900 group-hover:text-[#e6b800] transition-colors duration-300">
                    Fort Knox Security
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
                    Financial and customer data stays inside our hardened
                    perimeter. No third-party access, ever.
                  </p>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#fdcb16] to-[#e6b800] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                <div className="group bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-slate-200 text-center hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #4591ce 1px, transparent 0)`,
                        backgroundSize: "24px 24px",
                      }}
                    ></div>
                  </div>

                  {/* Icon */}
                   <div className="relative w-16 h-16 lg:w-22 lg:h-22 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-full h-full flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] shadow-lg transition-all duration-500">
                      <Mic
                        className="w-8 h-8 lg:w-10 lg:h-10 text-white group-hover:scale-110 transition-transform duration-500"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl lg:text-1xl font-bold mb-4 text-slate-900 group-hover:text-[#4591ce] transition-colors duration-300">
                    Lightning Speed
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
                    No network hops across oceans. Just instant, low-latency
                    response for seamless conversations.
                  </p>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4591ce] to-[#3a7ab8] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
                {/* Speed */}
              </div>
            </div>

            {/* Bottom CTA Section */}
            
          </div>
        </section>
      </main>

<div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-12 pb-24">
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
          backgroundSize: '32px 32px'
        }}
      ></div>
    </div>

    {/* Content */}
    <div className="relative z-10">
      <h3 className="text-3xl lg:text-5xl font-black mb-6">
        Built Different. Built Better
      </h3>

      <p className="text-slate-200 text-lg lg:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
        Experience the power of true vertical integration. Every layer optimized, every component owned.
      </p>

      <button
        className="group px-10 py-5 font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 inline-flex items-center gap-3 text-lg"
        style={{ backgroundColor: '#fdcb16', color: '#1e293b' }}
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

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes pulse {
          0%,
          100% {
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
