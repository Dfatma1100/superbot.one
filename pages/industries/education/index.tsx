import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  Users,
  Sparkles,
  Shield,
  Clock,
  MessageCircle,
  CheckCircle,
  TrendingUp,
  Globe,
  Calendar,
  Book,
  Award,
  ArrowRight,
  Play,
  ChevronRight,
  Zap,
  Phone,
} from "lucide-react";
import EducationSteps from "@/component/EducationSteps";
import VoiceAISection from "@/component/VoiceAISection";

export default function EducationVertical() {
  const [activeTab, setActiveTab] = useState("admissions");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const useCases: any = {
    admissions: {
      title: "Admissions Counseling",
      icon: GraduationCap,
      features: [
        "Course information and eligibility criteria",
        "Fee structure and scholarship details",
        "Hostel and campus facility information",
        "Career prospects and placement statistics",
      ],
    },
    followup: {
      title: "Application Follow-ups",
      icon: Calendar,
      features: [
        "Reminder calls for incomplete applications",
        "Interview and entrance exam scheduling",
        "Document submission reminders",
        "Admission deadline notifications",
      ],
    },
    support: {
      title: "Student Support",
      icon: Book,
      features: [
        "Timetable and exam schedule queries",
        "Fee payment reminders and receipts",
        "Library and resource access information",
        "Event and workshop notifications",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section - Enhanced */}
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
                  Education Solutions
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-gray-900">
                Never Miss a
                <span className="block mt-2 text-[#4591ce]">
                  Student Inquiry
                </span>
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
                Admission season brings a tsunami of calls. Superbot scales
                instantly to handle 10,000+ simultaneous inquiries in multiple
                languages.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-full px-6 py-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#4591ce]" />
                    <span className="font-bold text-2xl text-gray-900">
                      10,000+
                    </span>
                    <span className="text-gray-500 text-sm">
                      Simultaneous Calls
                    </span>
                  </div>
                </div>

                <div className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-full px-6 py-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#4591ce]" />
                    <span className="font-bold text-2xl text-gray-900">
                      73%
                    </span>
                    <span className="text-gray-500 text-sm">
                      Higher Conversion
                    </span>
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
              <div className="absolute -inset-4 bg-linear-to-r from-[#4591ce]/20 to-[#fdcb16]/20 rounded-3xl blur-2xl"></div>

              <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-[#4591ce] rounded-full flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#fdcb16] rounded-full border-2 border-white animate-pulse"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500">
                        AI Agent Active
                      </div>
                      <div className="text-lg font-bold text-gray-900">
                        Admission Counseling
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#4591ce]">
                    01:47
                  </div>
                </div>

                {/* Conversation */}
                <div className="space-y-4 mb-6">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-[#4591ce] rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white">
                      AI
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-5 py-3.5 flex-1">
                      <p className="text-gray-700">
                        Hello! I'm from XYZ University. Are you interested in
                        our Computer Science program?
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end">
                    <div className="bg-[#4591ce]/10 border border-[#4591ce]/20 rounded-2xl rounded-tr-none px-5 py-3.5 max-w-xs">
                      <p className="text-gray-900">
                        Yes! What's the fee structure?
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                      S
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-[#4591ce] font-bold text-lg">
                      Engaged
                    </div>
                    <div className="text-gray-500 text-xs">Sentiment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#4591ce] font-bold text-lg">15+</div>
                    <div className="text-gray-500 text-xs">Languages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#fdcb16] font-bold text-lg">High</div>
                    <div className="text-gray-500 text-xs">Interest</div>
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

      <section className="py-12 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Proven Results Across{" "}
              <span className="text-[#4591ce]">Education Sector</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#fdcb16] to-[#fdcb16] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                value: "10,000+",
                label: "Simultaneous Calls",
                color: "from-[#4591ce] to-[#5aa5db]",
              },
              {
                icon: TrendingUp,
                value: "73%",
                label: "Higher Conversion",
                color: "from-[#fdcb16] to-[#fdb916]",
              },
              {
                icon: Clock,
                value: "24/7",
                label: "Availability",
                color: "from-[#4591ce] to-[#5aa5db]",
              },
              {
                icon: Globe,
                value: "15+",
                label: "Languages",
                color: "from-[#fdcb16] to-[#fdb916]",
              },
            ].map((stat, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity blur-xl"></div>
                <div className="relative bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:border-[#4591ce]/20">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium text-sm">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Stats Section - Enhanced */}

      <section className="py-14 px-4 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-50 text-[#4591ce] px-4 py-2 rounded-full text-xs font-bold mb-3">
              INFINITE SCALABILITY
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Scale <span className="text-[#4591ce]">Without Limits</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Admission season demands instant scalability. Handle thousands of
              inquiries simultaneously without adding staff.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Infinite Scalability",
                description:
                  "From 10 to 10,000 calls per hour. Scale instantly during peak admission season without infrastructure changes.",
                gradient: "from-[#4591ce] to-[#5aa5db]",
              },
              {
                icon: Clock,
                title: "Zero Wait Time",
                description:
                  "Every prospective student gets instant attention. No more busy signals that push students to competitors.",
                gradient: "from-[#fdcb16] to-[#fdcb16]",
              },
              {
                icon: Globe,
                title: "Multilingual Support",
                description:
                  "Communicate in 15+ regional languages. Break language barriers and connect with students nationwide.",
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
      {/* Scale Section - Premium Design */}

      <section className="py-24 px-4 bg-linear-to-br from-gray-50 via-purple-50/30 to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Complete{" "}
              <span className="text-[#4591ce]">Admissions Automation</span>
            </h2>
            <p className="text-lg text-gray-600">
              From first inquiry to enrollment, we handle it all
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
      {/* Use Cases Section - Tabbed Interface */}

      {/* How It Works - Timeline Style */}
     
       <EducationSteps />
       <VoiceAISection />
       {/* <VoiceAISection /> */}
      {/* CTA Section - Premium */}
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
            {/* <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl mb-5 shadow-lg">
              <Sparkles className="w-7 h-7 text-gray-900" strokeWidth={2.5} />
            </div> */}

            {/* Heading */}
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Ready to Transform
              <br />
              <span style={{ color: "#4591ce" }}>Your Collections?</span>
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-8">
              Join 500+ educational institutions using{" "}
              <span className="font-bold text-[#4591ce]">Superbot</span> to
              boost admissions. Start your free trial today.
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
