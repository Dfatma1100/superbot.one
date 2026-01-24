import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  Clock,
  Languages,
  Users,
  Phone,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";

const ConversationsAtScaleSection = () => {
  const [count, setCount] = useState(0);
  const targetCount = 798330;
  const BRAND_COLOR = "#4591ce";

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetCount / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);
 const features = [
    {
      title: 'Multi-Channel Support',
      description: 'Seamlessly handle calls across phone, WhatsApp, and web',
      icon: Phone
    },
    {
      title: 'Real-Time Analytics',
      description: 'Track performance metrics and optimize conversations',
      icon: BarChart3
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance ready',
      icon: Shield
    },
    {
      title: 'Instant Scaling',
      description: 'Handle 10,000+ simultaneous calls effortlessly',
      icon: Zap
    }
  ];
  const metrics = [
    { label: "Conversations/Day", value: "7,98,050+", icon: MessageSquare },
    { label: "Response Time", value: "<2 sec", icon: Clock },
    { label: "Languages Supported", value: "12+", icon: Languages },
    { label: "Active Users", value: "1M+", icon: Users },
  ];

  return (
    <>
      {/* CSS for SVG background */}
      <style>{`
        .conversations-section {
          position: relative;
          overflow: hidden;
        }

        .conversations-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url("https://cdn.prod.website-files.com/61ada822ee423f58765cdd17/68d68bedaaf9d8705daa4f90_conversations-bg.svg")
            center bottom no-repeat;
          background-size: cover;
          opacity: 0.25; /* 🔥 yahin control karo */
          z-index: 2;
          pointer-events: none;
        }

        .bg-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
        }
      `}</style>

      {/* ================= MAIN SECTION ================= */}
      <section className="conversations-section py-24 px-4 bg-white">
        {/* 🔹 Background Video */}
        <video
          className="bg-video"
          src="https://cdn.prod.website-files.com/61ada822ee423f58765cdd17%2F68d9004efd520f7aa42468ab_Waveform_01-transcode.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        {/* 🔹 Content */}
        <div className="relative z-10 container mx-auto text-center px-6">
          {/* Counter */}
          <div
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6"
            style={{
              background: "linear-gradient(135deg, #4591ce, #4591ce)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {count.toLocaleString("en-IN")}
          </div>

          <p className="text-xl md:text-3xl font-bold text-gray-900 mb-12">
            Conversations. Every Day. At Scale.
          </p>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, idx) => {
              const Icon = metric.icon;
              const isBlue = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className="bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl animate-fadeInUp border-2"
                  style={{ 
                    animationDelay: `${idx * 0.1}s`,
                    borderColor: isBlue ? '#4591ce30' : '#fdcb1630'
                  }}
                >
                  <div 
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl mx-auto mb-3 md:mb-4 flex items-center justify-center shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${isBlue ? '#4591ce' : '#fdcb16'} 0%, ${isBlue ? '#4591ce' : '#fdcb16'} 100%)`
                    }}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div 
                    className="text-2xl md:text-3xl font-black mb-1 md:mb-2"
                    style={{ color: isBlue ? '#4591ce' : '#fdcb16' }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-xs md:text-sm font-semibold text-gray-600">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-12 md:py-20 px-4 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4 px-2">
              Create Frictionless Digital Journeys<br />
              <span style={{ color: BRAND_COLOR }}>with Voice AI</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 px-4">
              Transform customer experience across every touchpoint
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isBlue = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  className="group bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 shadow-lg"
                  style={{ 
                    borderColor: isBlue ? '#4591ce30' : '#fdcb1630'
                  }}
                >
                  <div 
                    className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${isBlue ? '#4591ce' : '#fdcb16'} 0%, ${isBlue ? '#4591ce' : '#fdcb16'} 100%)`
                    }}
                  >
                    <Icon className="w-5 h-5 md:w-8 md:h-8 text-white" strokeWidth={2} />
                  </div>
                  <h3 
                    className="text-lg md:text-xl font-black mb-2 md:mb-3"
                    style={{ color: isBlue ? '#4591ce' : '#fdcb16' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default ConversationsAtScaleSection;
