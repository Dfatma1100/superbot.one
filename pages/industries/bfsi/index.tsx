import React, { useState, useEffect } from "react";
import {
  Phone,
  Shield,
  Clock,
  TrendingUp,
  CheckCircle,
  Users,
  FileText,
  Target,
  BarChart3,
  ArrowRight,
  Play,
  ChevronRight,
  Zap,
  Award,
  Sparkles,
  MailOpen,
  MapPin,
  Icon,
  Lock
} from "lucide-react";
import ProcessSteps from "@/component/ProcessStep";
import ProcessStep from "@/component/ProcessStep";
import { useSEO } from "../../../src/utils/useSEO";
export default function BFSIVertical() {
  const [activeTab, setActiveTab] = useState("debt");
  const [isVisible, setIsVisible] = useState(false);

  useSEO({
    title: "BFSI | Voice AI That Speaks India | Superbot",
    description:
      "Deploy Superbot for contact center automation and automate KYC verification, fraud detection, &amp;amp; 24x7 customer support processes, etc. to elevate customer experience. Request a demo to explore Conversational AI in BFSI.",
    keywords: [
      "Superbot",
      "Voice AI That Speaks India",
      "Product",
      "Technology",
      "India",
      "aivoicebot",
      "voicebot",
    ],
    // image: "",
    url: "https://superbot.one/products/chatbot",
  });
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const useCases: any = {
    debt: {
      title: "Debt Collection",
      icon: TrendingUp,
      features: [
        "Negotiates payment plans based on real-time eligibility",
        "Sends payment links and confirmations via SMS",
        "Escalates to human agents for complex situations",
        "Multilingual support for regional customers",
      ],
    },
    kyc: {
      title: "KYC Verification",
      icon: Users,
      features: [
        "Verifies customer details through conversational AI",
        "Collects additional documentation via secure channels",
        "Integrates with your CRM and banking systems",
        "Reduces verification time from days to minutes",
      ],
    },
    fraud: {
      title: "Fraud Detection",
      icon: Shield,
      features: [
        "Instant alerts for suspicious transactions",
        "Two-factor authentication via voice calls",
        "Immediate card blocking with customer confirmation",
        "Transaction verification and dispute resolution",
      ],
    },
  };
   const metrics = [
    { label: "Higher Recovery Rate", value: "47%", icon: TrendingUp },
    { label: "RBI Compliant", value: "<1s", icon: Shield },
    { label: "Active Hours", value: "100%", icon: Clock },
    { label: "Cost Reduction", value: "180+", icon: BarChart3 },
  ];


  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section - Compact */}
      <section className="relative py-12 md:py-16 px-4 overflow-hidden bg-gradient-to-br from-[#4591ce]/90 via-[#4591ce]/80 to-white">
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4591ce]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#fdcb16]/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/40 rounded-full blur-2xl"></div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:40px_40px]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white/40 rounded-full px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#fdcb16] opacity-75"></span>
                </span>
                <span className="text-sm font-semibold text-gray-800">
                  BFSI Solutions
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-gray-900">
                Recover Debt with
                <span className="block mt-2 text-[#4591ce]">
                  Empathy, Not Aggression
                </span>
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
                AI voice agents that comply with RBI guidelines, operate 24/7,
                and maintain the perfect balance of persistence and politeness.
              </p>

              <div className="flex flex-wrap gap-3">
                <div className="bg-white/70 backdrop-blur-md border border-white rounded-full px-5 py-2.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#4591ce]" />
                    <span className="font-bold text-xl text-gray-900">47%</span>
                    <span className="text-gray-600 text-sm">
                      Higher Recovery
                    </span>
                  </div>
                </div>
                <div className="bg-white/70 backdrop-blur-md border border-white rounded-full px-5 py-2.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#4591ce]" />
                    <span className="font-bold text-xl text-gray-900">
                      100%
                    </span>
                    <span className="text-gray-600 text-sm">RBI Compliant</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button className="bg-[#fdcb16] text-black px-6 py-3 rounded-xl font-bold hover:brightness-105 transition-all flex items-center gap-2 shadow-lg">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-[#4591ce]/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#4591ce] rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">
                        AI Agent Active
                      </div>
                      <div className="text-base font-bold text-gray-900">
                        Debt Collection Call
                      </div>
                    </div>
                  </div>
                  <div className="text-base font-mono font-bold text-[#4591ce]">
                    02:34
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-xl px-4 py-2.5 text-gray-800 text-sm">
                    Good afternoon! I understand payment can be challenging. Can
                    we discuss a flexible plan that works for you?
                  </div>
                  <div className="bg-[#fdcb16]/30 rounded-xl px-4 py-2.5 text-gray-900 w-fit ml-auto text-sm">
                    Yes, I'd like to pay in installments.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-4 px-4 bg-[#0A1A3F] border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-6 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span>ISO Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-green-400" />
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-green-400" />
              <span>99.9% Uptime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Compact */}
     
      <section className="py-12 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Proven Results Across{" "}
              <span className="text-[#4591ce]">BFSI Sector</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#fdcb16] to-[#fdcb16] mx-auto rounded-full"></div>
          </div>

           <div className="relative z-10 container mx-auto text-center px-6">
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
        </div>
      </section>

      {/* Compliance Section - Compact */}
      <section className="py-14 px-4 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-50 text-[#4591ce] px-4 py-2 rounded-full text-xs font-bold mb-3">
              REGULATORY COMPLIANCE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Built for{" "}
              <span className="text-[#4591ce]">Strict Compliance</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Adheres strictly to RBI guidelines. Calls only during permitted
              hours. Polite, persistent, and audit-ready.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "RBI Guideline Adherence",
                description:
                  "Automated protocols ensure no harassment, correct language, and ethical collection standards at all times.",
                gradient: "from-[#4591ce] to-[#5aa5db]",
              },
              {
                icon: Clock,
                title: "Smart Time Windows",
                description:
                  "Calls are strictly placed between 7 AM and 7 PM, respecting borrower privacy and legal mandates.",
                gradient: "from-[#fdcb16] to-[#fdcb16]",
              },
              {
                icon: FileText,
                title: "Complete Audit Trails",
                description:
                  "Every call is recorded and transcribed with sentiment analysis for immediate regulatory review.",
                gradient: "from-[#4591ce] to-[#5aa5db]",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-[#4591ce]/30 transition-all hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce]/0 to-[#4591ce]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section - Compact */}
      <section className="py-14 px-4 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Comprehensive{" "}
              <span className="text-[#4591ce]">BFSI Solutions</span>
            </h2>
            <p className="text-lg text-gray-600">
              From debt recovery to customer verification, we've got you covered
            </p>
          </div>

          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {Object.entries(useCases).map(([key, data]: any) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all text-sm ${
                  activeTab === key
                    ? "bg-[#4591ce] text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow"
                }`}
              >
                <data.icon className="w-4 h-4" />
                {data.title}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  {React.createElement(useCases[activeTab].icon, {
                    className: "w-10 h-10 text-[#4591ce]",
                  })}
                  <h3 className="text-2xl font-bold text-gray-900">
                    {useCases[activeTab].title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {useCases[activeTab].features.map((feature: any, i: any) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-green-500 transition-colors">
                        <CheckCircle className="w-3 h-3 text-green-600 group-hover:text-white" />
                      </div>
                      <p className="text-gray-700 text-base leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4591ce]/20 to-purple-600/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-2xl">
                  <div className="bg-black/30 rounded-xl p-5 border border-gray-700 mb-3">
                    <p className="text-gray-100 leading-relaxed italic text-sm">
                      "I understand you're facing financial difficulties. Let me
                      check what payment plans we can offer based on your
                      eligibility..."
                    </p>
                  </div>
                  <div className="flex items-center justify-end text-sm">
                    <span className="text-green-400 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      Real-time
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProcessStep />
      <div
        className={`relative max-w-5xl mx-auto ${
          isVisible ? "animate-fadeInUp" : "opacity-0"
        }`}
        style={{ animationDelay: "0.3s" }}
      >
        {/* Gradient Blur Background */}
        <div
          className="absolute inset-0 rounded-2xl blur-2xl opacity-10"
          style={{
            background: "linear-gradient(to right, #4591ce, #60a5e0, #4591ce)",
          }}
        ></div>

        {/* Main Card */}
        <div
          className="relative backdrop-blur-sm rounded-2xl p-8 md:p-10 border-2 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white bg-cover bg-center"
          style={{
            borderColor: "#E5E7EB",
            backgroundImage:
              "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')",
          }}
        >
          <div className="text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl mb-5 shadow-lg">
              <Sparkles className="w-7 h-7 text-gray-900" strokeWidth={2.5} />
            </div>

            {/* Heading */}
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Ready to Transform
              <br />
              <span style={{ color: "#4591ce" }}>Your Collections?</span>
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-8">
              Join leading banks and NBFCs using{" "}
              <span className="font-bold text-[#4591ce]">Superbot</span> to
              recover more with empathy. Start your free trial today.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-6">
              <button className="bg-[#fdcb16] text-black px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:brightness-105 hover:shadow-xl hover:scale-105">
                Start Free Trial →
              </button>

              <button className="bg-white border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">
                Talk to Sales
              </button>
            </div>

            {/* Trust Points */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#4591ce]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#4591ce]" />
                <span>Setup in 30 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#4591ce]" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
