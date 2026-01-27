import React, { useState } from "react";
import {
  Languages,
  Zap,
  Clock,
  CheckCircle,
  Phone,
  Database,
  Settings,
  MessageCircle,
  Globe,
  Shield,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const SuperbotFeatures = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      id: 1,
      title: 'The "Hinglish" Fluency',
      subtitle: "Voice AI that Speaks Your Language",
      description:
        "Superbot seamlessly blends Hindi + English with regional languages (Kannada, Tamil, Telugu, Marathi, Gujarati). It understands code-mixing naturally, just like your customers speak.",
      badge: "MULTILINGUAL",
      icon: Languages,
      primaryColor: "#4591ce",
      mainVisual: (
        <div
          className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 shadow-xl hover:shadow-2xl transition-all duration-500"
          style={{ borderColor: "#4591ce" }}
        >
          <div
            className="absolute top-6 right-6 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg"
            style={{
              background: "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
            }}
          >
            6+ Languages
          </div>

          {/* Central Hub with pulse effect */}
          <div className="relative">
            <div
              className="absolute inset-0 h-32 w-32 rounded-full animate-ping opacity-10"
              style={{ backgroundColor: "#4591ce" }}
            ></div>
            <div
              className="relative h-32 w-32 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300"
              style={{
                background: "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
              }}
            >
              <Languages size={52} className="text-white" strokeWidth={2} />
            </div>

            {/* Language Bubbles with staggered animation */}
            <div
              className="absolute -top-12 -left-28 bg-white rounded-2xl px-6 py-3 shadow-xl text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float border-2"
              style={{ borderColor: "#4591ce" }}
            >
              Hindi
            </div>
            <div
              className="absolute -top-12 -right-28 bg-white rounded-2xl px-6 py-3 shadow-xl text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float-delayed border-2"
              style={{ borderColor: "#fdcb16" }}
            >
              English
            </div>
            <div
              className="absolute top-28 -left-32 bg-white rounded-2xl px-6 py-3 shadow-xl text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float border-2"
              style={{ borderColor: "#4591ce" }}
            >
              தமிழ்
            </div>
            <div
              className="absolute top-28 -right-32 bg-white rounded-2xl px-6 py-3 shadow-xl text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float-delayed border-2"
              style={{ borderColor: "#fdcb16" }}
            >
              ಕನ್ನಡ
            </div>
            <div
              className="absolute top-44 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-6 py-3 shadow-xl text-sm font-bold text-slate-800 hover:scale-110 transition-transform border-2"
              style={{ borderColor: "#4591ce" }}
            >
              తెలుగు
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-6 left-6 flex gap-2">
            <div
              className="h-3 w-20 rounded-full shadow-md"
              style={{ backgroundColor: "#4591ce" }}
            ></div>
            <div
              className="h-3 w-12 rounded-full shadow-md"
              style={{ backgroundColor: "#fdcb16" }}
            ></div>
            <div
              className="h-3 w-10 rounded-full shadow-md"
              style={{ backgroundColor: "#4591ce" }}
            ></div>
          </div>
        </div>
      ),
      highlights: [
        "Prevents hallucinations with guardrails",
        "Verifies accuracy in real-time",
        "Contextual response validation",
        "Ensures reliable information",
      ],
    },
    {
      id: 2,
      title: "Sophisticated Function Calling",
      subtitle: "Voice AI That Actually Works",
      description:
        "Superbot doesn't just talk; it works. It performs real-time validations, pushes data to your CRM instantly, and fetches account details—all while maintaining a natural conversation flow.",
      badge: "THE USP",
      icon: Zap,
      primaryColor: "#fdcb16",
      mainVisual: (
        <div
          className="relative w-full h-80 bg-gradient-to-br from-yellow-50 to-slate-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 shadow-xl hover:shadow-2xl transition-all duration-500"
          style={{ borderColor: "#fdcb16" }}
        >
          {/* Integration Flow */}
          <div className="relative w-full flex items-center justify-center">
            {/* Left: Database */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 group">
              <div
                className="bg-white rounded-2xl p-6 shadow-xl hover:scale-110 transition-all duration-300 border-2"
                style={{ borderColor: "#4591ce" }}
              >
                <Database
                  size={44}
                  style={{ color: "#4591ce" }}
                  strokeWidth={2}
                  className="group-hover:scale-110 transition-transform"
                />
                <div className="text-sm font-bold text-slate-800 mt-3">
                  Database
                </div>
              </div>
            </div>

            {/* Center: Superbot with glow */}
            <div className="relative z-10">
              <div
                className="absolute inset-0 rounded-2xl blur-2xl opacity-40 animate-pulse"
                style={{ backgroundColor: "#fdcb16" }}
              ></div>
              <div
                className="relative h-44 w-44 rounded-2xl flex flex-col items-center justify-center shadow-2xl transform hover:rotate-3 transition-transform duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #fdcb16 0%, #e6b800 100%)",
                }}
              >
                <Phone
                  size={56}
                  className="text-slate-900 mb-3"
                  strokeWidth={2.5}
                />
                <div className="text-slate-900 text-base font-bold">
                  Superbot
                </div>
              </div>
              <div
                className="absolute -top-4 -right-4 h-10 w-10 rounded-full flex items-center justify-center shadow-lg animate-bounce"
                style={{ backgroundColor: "#4591ce" }}
              >
                <CheckCircle
                  size={24}
                  className="text-white"
                  strokeWidth={2.5}
                />
              </div>
            </div>

            {/* Right: CRM */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 group">
              <div
                className="bg-white rounded-2xl p-6 shadow-xl hover:scale-110 transition-all duration-300 border-2"
                style={{ borderColor: "#fdcb16" }}
              >
                <Settings
                  size={44}
                  style={{ color: "#fdcb16" }}
                  strokeWidth={2}
                  className="group-hover:rotate-90 transition-transform duration-500"
                />
                <div className="text-sm font-bold text-slate-800 mt-3">CRM</div>
              </div>
            </div>

            {/* Animated Connection Lines */}
            <div className="absolute top-1/2 left-28 w-24">
              <div
                className="border-t-4 border-dashed animate-dash"
                style={{ borderColor: "#fdcb16" }}
              ></div>
            </div>
            <div className="absolute top-1/2 right-28 w-24">
              <div
                className="border-t-4 border-dashed animate-dash"
                style={{ borderColor: "#fdcb16" }}
              ></div>
            </div>
          </div>

          {/* Status Messages with animation */}
          <div
            className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-3 shadow-xl text-sm animate-slide-up border-2"
            style={{ borderColor: "#4591ce" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full animate-pulse"
                style={{ backgroundColor: "#4591ce" }}
              ></div>
              <span className="text-slate-800 font-bold">Verifying DOB...</span>
            </div>
          </div>
          <div
            className="absolute top-6 right-6 bg-white rounded-xl px-5 py-3 shadow-xl text-sm animate-slide-down border-2"
            style={{ borderColor: "#fdcb16" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full animate-pulse"
                style={{ backgroundColor: "#fdcb16" }}
              ></div>
              <span className="text-slate-800 font-bold">
                API Response: &lt;2s
              </span>
            </div>
          </div>
        </div>
      ),
      highlights: [
        "Verifies Dates of Birth, Pincodes, and IDs mid-call",
        "Pushes data to your CRM instantly",
        "Fetches account details in real-time",
        "Seamless API orchestration",
      ],
    },
    {
      id: 3,
      title: "Human-Like Flow Control",
      subtitle: "Smart Hold & Resume Technology",
      description:
        'When a user says "Wait, let me find my wallet," Superbot waits. It listens for the "Hello" hotword to resume naturally. No awkward timeouts, no robotic interruptions—just natural conversation.',
      badge: "INTELLIGENT",
      icon: Clock,
      primaryColor: "#4591ce",
      mainVisual: (
        <div
          className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 shadow-xl hover:shadow-2xl transition-all duration-500"
          style={{ borderColor: "#4591ce" }}
        >
          {/* Conversation Flow */}
          <div className="relative w-full h-full flex flex-col justify-between">
            {/* User Message */}
            <div
              className="bg-white rounded-2xl rounded-tl-sm p-6 shadow-xl max-w-xs border-2 hover:border-slate-300 transition-colors animate-slide-right"
              style={{ borderColor: "#4591ce" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="h-11 w-11 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)",
                  }}
                >
                  U
                </div>
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#4591ce" }}
                >
                  User
                </span>
              </div>
              <p className="text-base text-slate-800 font-medium">
                "Wait, let me find my wallet..."
              </p>
            </div>

            {/* Pause Indicator with pulse */}
            <div className="self-center">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-30 animate-pulse"
                  style={{ backgroundColor: "#fdcb16" }}
                ></div>
                <div
                  className="relative rounded-2xl px-10 py-5 shadow-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, #fdcb16 0%, #e6b800 100%)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Clock
                      size={28}
                      className="text-slate-900 animate-pulse"
                      strokeWidth={2.5}
                    />
                    <span className="text-slate-900 font-bold text-xl">
                      Paused
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Trigger */}
            <div
              className="self-end bg-white rounded-2xl rounded-br-sm p-6 shadow-xl max-w-xs border-2 hover:border-yellow-400 transition-colors animate-slide-left"
              style={{ borderColor: "#fdcb16" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="h-11 w-11 rounded-full flex items-center justify-center text-sm font-bold shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, #fdcb16 0%, #e6b800 100%)",
                  }}
                >
                  <span className="text-slate-900">U</span>
                </div>
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#fdcb16" }}
                >
                  User
                </span>
              </div>
              <p className="text-base text-slate-800 font-bold">"Hello!"</p>
              <div className="mt-3 flex items-center gap-2">
                <div
                  className="h-2.5 w-2.5 rounded-full animate-bounce"
                  style={{ backgroundColor: "#4591ce" }}
                ></div>
                <div
                  className="h-2.5 w-2.5 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s", backgroundColor: "#4591ce" }}
                ></div>
                <div
                  className="h-2.5 w-2.5 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s", backgroundColor: "#4591ce" }}
                ></div>
                <span
                  className="text-sm ml-2 font-bold"
                  style={{ color: "#4591ce" }}
                >
                  Resuming...
                </span>
              </div>
            </div>

            {/* Wave Animation */}
            <div className="absolute top-1/2 right-8 flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-2.5 rounded-full animate-wave shadow-lg"
                  style={{
                    height: `${Math.random() * 30 + 20}px`,
                    animationDelay: `${i * 0.1}s`,
                    background: i % 2 === 0 ? "#4591ce" : "#fdcb16",
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      ),
      highlights: [
        "Context-aware intelligent pausing",
        '"Hello" hotword detection for resume',
        "Zero awkward timeouts",
        "Natural conversation rhythm",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with enhanced styling */}
      <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-12 py-20 lg:py-28 text-center">
        <div
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-yellow-50 text-sm font-bold px-6 py-3 rounded-full mb-8 border-2 shadow-lg hover:shadow-xl transition-shadow"
          style={{ color: "#4591ce", borderColor: "#4591ce" }}
        >
          <Sparkles size={18} strokeWidth={2.5} />
          ENGINEERED FOR IMPACT
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight">
          Voice AI that's Fast, Accurate, and
          <br />
          <span className="italic" style={{ color: "#4591ce" }}>
            Contextually Relevant
          </span>
        </h1>
        <p className="text-md lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Experience the future of customer interactions with AI that
          understands, adapts, and delivers.
        </p>
      </div>

      {/* Features Section with improved layout */}
      <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-12 pb-24 lg:pb-32">
        {features.map((feature, index) => {
          const IconComponent = feature.icon;
          const isEven = index % 2 === 0;
          const isBlue = feature.primaryColor === "#4591ce";

          return (
            <div
              key={feature.id}
              className={`mb-32 lg:mb-40 last:mb-0 flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-20 items-center`}
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              {/* Visual Side */}
              <div className="w-full lg:w-1/2 transform hover:scale-105 transition-transform duration-500">
                {feature.mainVisual}
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6 lg:space-y-8">
                <div>
                  <div
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full mb-0 shadow-lg hover:shadow-xl transition-shadow border-2`}
                    style={{
                      backgroundColor: isBlue
                        ? "rgba(69, 145, 206, 0.1)"
                        : "rgba(253, 203, 22, 0.1)",
                      color: feature.primaryColor,
                      borderColor: feature.primaryColor,
                    }}
                  >
                    <IconComponent size={22} strokeWidth={2.5} />
                    <span className="text-sm font-bold tracking-wider">
                      {feature.badge}
                    </span>
                  </div>
                </div>

                <h2
                  className="text-2xl md:text-2xl lg:text-2xl font-black mb-2 lg:mb-6 leading-tight"
                  style={{ color: "#4591ce" }}
                >
                  {feature.title}
                </h2>

                <p className="text-gray-600 text-md leading-relaxed mb-5 group-hover:text-gray-800 transition-colors duration-300">
                  {feature.description}
                </p>

                <div className="space-y-3">
                  {feature.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 py-1 group"
                    >
                      <div className="relative flex-shrink-0">
                        <div
                          className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity"
                          style={{ backgroundColor: "#fdcb16" }}
                        ></div>

                        <CheckCircle
                          size={14}
                          className="relative"
                          style={{ color: "#fdcb16" }}
                          strokeWidth={2.5}
                        />
                      </div>

                      <span className="text-gray-600 text-md leading-snug group-hover:text-gray-800 transition-colors duration-300">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enhanced CTA Section */}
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
                backgroundSize: "24px 24px",
              }}
            ></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-black mb-4">
              Ready to Transform Your Customer Experience?
            </h3>

            <p className="text-slate-200 text-base lg:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
              Join leading companies using Superbot to deliver exceptional voice
              AI experiences.
            </p>

            <button
              className="group px-8 py-4 font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center gap-3 text-base"
              style={{ backgroundColor: "#fdcb16", color: "#1e293b" }}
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
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        @keyframes dash {
          0% {
            stroke-dashoffset: 100;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes slide-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes slide-down {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes slide-right {
          from {
            transform: translateX(-30px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slide-left {
          from {
            transform: translateX(30px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes wave {
          0%,
          100% {
            height: 20px;
          }
          50% {
            height: 40px;
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        .animate-dash {
          stroke-dasharray: 100;
          animation: dash 2s linear infinite;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        .animate-slide-down {
          animation: slide-down 0.8s ease-out;
        }
        .animate-slide-right {
          animation: slide-right 0.8s ease-out;
        }
        .animate-slide-left {
          animation: slide-left 0.8s ease-out;
        }
        .animate-wave {
          animation: wave 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SuperbotFeatures;
