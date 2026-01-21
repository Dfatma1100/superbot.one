import React, { useState, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  User,
  Globe,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";

export default function SuperbotHero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const animatedTexts = [
    "Automate all your calling with Superbot",
    "Own an AI Powered Virtual Call Centre at Zero Infrastructure Cost",
    "Reduce your AHT by 70% to witness an Exponential Increase in CSAT",
    "VoiceBots to drive your entire customer journey",
    "Own an AI Powered Virtual Call Centre at Zero Infrastructure Cost",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % animatedTexts.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Section with Dark Blue Gradient */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%,#4591ce  40%, #4591ce 100%)",
        }}
      >
        {/* Animated Wave Background */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <svg
            className="absolute bottom-0 left-0 w-full h-full"
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  style={{ stopColor: "#4591ce", stopOpacity: 0.4 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "#2563eb", stopOpacity: 0.1 }}
                />
              </linearGradient>
            </defs>
            <path
              fill="url(#grad1)"
              d="M0,400 C300,350 600,450 900,400 C1200,350 1440,400 1440,400 L1440,800 L0,800 Z"
            >
              <animate
                attributeName="d"
                dur="10s"
                repeatCount="indefinite"
                values="M0,400 C300,350 600,450 900,400 C1200,350 1440,400 1440,400 L1440,800 L0,800 Z;
                        M0,450 C300,400 600,500 900,450 C1200,400 1440,450 1440,450 L1440,800 L0,800 Z;
                        M0,400 C300,350 600,450 900,400 C1200,350 1440,400 1440,400 L1440,800 L0,800 Z"
              />
            </path>
          </svg>
        </div>

        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white">
                {/* Animated Text as Main Heading */}
                <div className="mb-8 min-h-[140px] flex items-center">
                  <h1
                    className="text-3xl lg:text-5xl font-black leading-tight transition-all duration-500"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateX(0)"
                        : "translateX(-20px)",
                    }}
                  >
                    <span className="text-white">
                      {animatedTexts[currentTextIndex]
                        .split(" ")
                        .slice(0, -2)
                        .join(" ")}{" "}
                    </span>
                    <span style={{ color: "#fdcb16" }}>
                      {animatedTexts[currentTextIndex]
                        .split(" ")
                        .slice(-2)
                        .join(" ")}
                    </span>
                  </h1>
                </div>

                <p className="text-lg lg:text-xl mb-10 text-blue-100 leading-relaxed">
                  Deploy intelligent voice agents that handle calls, qualify
                  leads, and boost conversions 24/7 without human intervention.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button
                    className="px-10 py-4 rounded-full font-bold text-gray-900 shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: "#fdcb16" }}
                  >
                    Request a free Demo
                  </button>
                </div>
              </div>

              {/* Right Content - Cards Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Voice AI Card */}
                <div
                  className="backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    Agentic Voice AI
                  </h3>
                  <p className="text-sm text-blue-100 mb-6">
                    Natural conversations at the level of your top
                    representatives
                  </p>

                  {/* Waveform Visualization */}
                  <div className="flex items-center justify-center gap-1 h-20">
                    {[
                      4, 8, 12, 16, 20, 24, 20, 16, 12, 8, 4, 8, 12, 16, 12, 8,
                    ].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 rounded-full"
                        style={{
                          height: `${h * 2}px`,
                          backgroundColor: "#fdcb16",
                          animation: `pulse ${
                            1 + i * 0.1
                          }s ease-in-out infinite alternate`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Chat AI Card */}
                <div
                  className="backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    Agentic Chat AI
                  </h3>
                  <p className="text-sm text-blue-100 mb-6">
                    AI Search, Transactions and AI Co-Browsing
                  </p>

                  {/* Chat Bubbles */}
                  <div className="space-y-3">
                    <div
                      className="backdrop-blur rounded-2xl px-4 py-2 text-xs text-white max-w-[85%]"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                    >
                      How can I help you today?
                    </div>
                    <div
                      className="backdrop-blur rounded-2xl px-4 py-2 text-xs text-white max-w-[70%] ml-auto text-right"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                    >
                      What's my balance?
                    </div>
                  </div>
                </div>

                {/* Employee AI Card */}
                <div
                  className="backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    Agentic Employee AI
                  </h3>
                  <p className="text-sm text-blue-100 mb-6">
                    Supercharge every employee
                  </p>

                  {/* Employee Icon with Image Placeholder */}
                  <div className="flex items-center justify-center h-16">
                    <div
                      className="w-full h-full rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    >
                      <User className="w-12 h-12 text-white opacity-50" />
                    </div>
                  </div>
                </div>

                {/* Operator Card */}
                <div
                  className="backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 hover:scale-105 flex flex-col"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    Agentic Operator
                  </h3>
                  <p className="text-sm text-blue-100 mb-4">
                    The next step in human-AI collaboration
                  </p>

                  <div className="mt-auto flex items-center justify-end">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                    >
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Online Banking Card - Full Width */}
                <div
                  className="col-span-2 backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        Agentic Online Banking
                      </h3>
                      <p className="text-sm text-blue-100">
                        The new era of online banking
                      </p>
                    </div>
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                    >
                      <Globe className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Educational Hub */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-6">
          <div
            className="max-w-7xl mx-auto"
            style={{ position: "relative", marginTop: "-60px" }}
          >
            <div
              className="backdrop-blur-xl rounded-3xl p-6 lg:p-8 border shadow-xl hover:shadow-2xl transition-all duration-300 bg-no-repeat bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')",
                borderColor: "#e2e8f0",
              }}
            >
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                {/* Left - Bot Icon and Text */}
                <div className="flex items-center gap-4">
                  {/* Bot Icon */}
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center">
                      <img
                        src="https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/request-demo.webp"
                        alt="Superbot AI"
                        className="w-50 h-50 object-contain animate-bounce-slow"
                      />
                    </div>

                    {/* Speech Bubble */}
                    <div className="absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs font-bold shadow-lg bg-[#fdcb16] text-black">
                      Hi there!
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <div
                      className="text-sm font-semibold mb-1"
                      style={{ color: "#64748b" }}
                    >
                      Not All AI is Equal
                    </div>
                    <h3
                      className="text-xl lg:text-2xl font-black"
                      style={{ color: "#4591ce" }}
                    >
                      Drive your Business & Boost your Customer Experience with
                      a next-gen calling solution!
                    </h3>
                  </div>
                </div>

                {/* Right - CTA Button */}
                <button
                  className="px-8 py-4 rounded-full font-bold text-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap"
                  style={{ backgroundColor: "#fdcb16" }}
                >
                  Explore the Product
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scaleY(0.5);
            opacity: 0.5;
          }
          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
