import React, { useState, useEffect } from "react";
import { Phone, MessageSquare, Zap, ArrowRight, Bot } from "lucide-react";

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(1);

  const BRAND_COLOR = "#4a7fc4";
  const ACCENT_COLOR = "#d4af37";

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 3);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Bot className="w-14 h-14" />,
      title: "AI-Powered Conversations",
      gradient: "from-[#4591ce] to-[#fdcb16]",
      bgGradient: "from-blue-50 to-blue-100",
    },

    {
      icon: <Zap className="w-14 h-14" />,
      title: "Real-time Connect",
      gradient: "from-[#fdcb16] to-[#4591ce]",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      icon: <Phone className="w-14 h-14" />,
      title: "Automated Calling",
      gradient: "from-[#4591ce] to-[#fdcb16]",
      bgGradient: "from-blue-50 to-blue-100",
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-20 left-10 w-40 h-40 rounded-full"
          style={{ backgroundColor: BRAND_COLOR }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-60 h-60 rounded-full"
          style={{ backgroundColor: ACCENT_COLOR }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`${isVisible ? "animate-slideInLeft" : "opacity-0"}`}>
            <div className="space-y-6">
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border-2"
                style={{ borderColor: BRAND_COLOR }}
              >
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: BRAND_COLOR }}
                ></div>
                <span
                  className="text-sm font-semibold"
                  style={{ color: BRAND_COLOR }}
                >
                  Next-Gen Communication
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Embrace the future of{" "}
                <span style={{ color: BRAND_COLOR }}>communication</span>
              </h2>

              {/* Description */}
              <p className="text-xl text-gray-600 leading-relaxed">
                Leverage{" "}
                <span className="font-semibold" style={{ color: BRAND_COLOR }}>
                  calling automation
                </span>{" "}
                to redefine how you{" "}
                <span className="font-semibold" style={{ color: ACCENT_COLOR }}>
                  engage with your customers.
                </span>
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 pt-4">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-5 py-3 bg-white rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                    style={{
                      border:
                        activeCard === idx
                          ? `2px solid ${BRAND_COLOR}`
                          : "2px solid transparent",
                      backgroundColor: activeCard === idx ? "#f0f7ff" : "white",
                    }}
                  >
                    <div
                      className="transition-transform duration-300 group-hover:scale-110"
                      style={{ color: BRAND_COLOR }}
                    >
                      {React.cloneElement(feature.icon, {
                        className: "w-5 h-5",
                      })}
                    </div>
                    <span className="font-medium text-gray-700 group-hover:text-gray-900">
                      {feature.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-6">
                <button
                  className="group px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-3"
                  style={{ backgroundColor: BRAND_COLOR }}
                >
                  Get Started Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Cards - Overlapping Design */}
          <div
            className={`relative ${
              isVisible ? "animate-slideInRight" : "opacity-0"
            }`}
          >
            <div className="relative h-[550px] flex items-center justify-center">
              {/* Card 1 - Left */}
              <div
                className="absolute left-0 w-72 h-96 rounded-3xl shadow-2xl transition-all duration-700 cursor-pointer"
                style={{
                  transform:
                    activeCard === 0
                      ? "translateX(30px) translateY(-10px) rotate(-2deg) scale(1.05)"
                      : "translateX(0) translateY(20px) rotate(-5deg) scale(0.95)",
                  zIndex: activeCard === 0 ? 30 : 10,
                }}
                onClick={() => setActiveCard(0)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${features[0].bgGradient} rounded-3xl`}
                ></div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${features[0].gradient} flex items-center justify-center mb-6 shadow-xl`}
                  >
                    <div className="text-white">{features[0].icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {features[0].title}
                  </h3>
                  <p className="text-gray-600 mt-3">
                    Streamline outreach with automation
                  </p>
                </div>
              </div>

              {/* Card 2 - Center (Main) */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-80 h-[420px] rounded-3xl shadow-2xl transition-all duration-700 cursor-pointer"
                style={{
                  transform:
                    activeCard === 1
                      ? "translateX(-50%) translateY(-20px) scale(1.1)"
                      : "translateX(-50%) translateY(0) scale(1)",
                  zIndex: activeCard === 1 ? 30 : 20,
                }}
                onClick={() => setActiveCard(1)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${features[1].bgGradient} rounded-3xl`}
                ></div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${features[1].gradient} flex items-center justify-center mb-6 shadow-xl animate-float`}
                  >
                    <div className="text-white">{features[1].icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {features[1].title}
                  </h3>
                  <p className="text-gray-600 mt-3">
                    AI-powered conversations that connect
                  </p>
                </div>
              </div>

              {/* Card 3 - Right */}
              <div
                className="absolute right-0 w-72 h-96 rounded-3xl shadow-2xl transition-all duration-700 cursor-pointer"
                style={{
                  transform:
                    activeCard === 2
                      ? "translateX(-30px) translateY(-10px) rotate(2deg) scale(1.05)"
                      : "translateX(0) translateY(20px) rotate(5deg) scale(0.95)",
                  zIndex: activeCard === 2 ? 30 : 10,
                }}
                onClick={() => setActiveCard(2)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${features[2].bgGradient} rounded-3xl`}
                ></div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${features[2].gradient} flex items-center justify-center mb-6 shadow-xl`}
                  >
                    <div className="text-white">{features[2].icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {features[2].title}
                  </h3>
                  <p className="text-gray-600 mt-3">
                    Instant connections that drive results
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        {/* <div
          className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 ${
            isVisible ? "animate-fadeInUp" : "opacity-0"
          }`}
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { value: "1M+", label: "Calls Per Day" },
            { value: "24/7", label: "Availability" },
            { value: "95%", label: "Success Rate" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <h3
                className="text-4xl font-bold mb-2"
                style={{ color: BRAND_COLOR }}
              >
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default CTASection;
