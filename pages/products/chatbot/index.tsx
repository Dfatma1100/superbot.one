import React, { useState, useEffect } from "react";
import { Sparkles, Mic, CheckCircle, Zap, MousePointer, Navigation, Lock, MailOpen, MapPin } from "lucide-react";
import VoiceAISection from "@/component/VoiceAISection";
import { useSEO } from "../../../src/utils/useSEO";
export default function VoiceWeb() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);
  
  useSEO({
    title: "Superbot Chatbot | Voice AI That Speaks India | Superbot",
    description: "Learn why SuperBot is the ultimate solution for businesses seeking to automate processes and workflows.",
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
  
  const steps = [
    {
      id: 1,
      label: "User Command",
      description: "I want to apply for a personal loan.",
      icon: Mic,
      color: "#4591ce"
    },
    {
      id: 2,
      label: "Navigate",
      description: "Superbot navigates to /loans/personal",
      icon: Navigation,
      color: "#4591ce"
    },
    {
      id: 3,
      label: "Scroll & Focus",
      description: "Scrolls to form and focuses 'Name' field",
      icon: MousePointer,
      color: "#fdcb16"
    },
    {
      id: 4,
      label: "Ready",
      description: "Form ready for instant completion",
      icon: CheckCircle,
      color: "#fdcb16"
    }
  ];
  const metrics = [
    { label: "Open Rate", value: "98%", icon: MailOpen },
    { label: "Delivery", value: "<1s", icon: Zap },
    { label: "Encrypted", value: "100%", icon: Lock },
    { label: "Countries", value: "180+", icon: MapPin },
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
      <header className="relative pt-12 pb-12 overflow-hidden bg-[#4591CE] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/img/HERO-BG.webp"
            alt="Voice AI That Speaks India."
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>
        <div className="w-full px-4 lg:px-8 xl:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-[1600px] mx-auto">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4591ce]/20 text-[#4591ce] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#4591ce]/30 backdrop-blur-md">
                <Sparkles size={12} />
                Voice AI That Speaks India
              </div>
              <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
                Turn Your Website into a{" "}
                <span className="text-[#fdcb16]">Concierge</span>
              </h1>
              <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                This isn't a passive screen reader (like UserWay). This is an active agent. It fills forms, navigates pages, and executes tasks.
              </p>
            </div>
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

      {/* --- COMPACT WHATSAPP INTEGRATION SECTION --- */}
      <section className="py-12 bg-gradient-to-br from-slate-50 to-white">
        <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-12">
          
          {/* Compact Section Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border mb-4 hover:shadow-lg transition-shadow" style={{ borderColor: '#4591ce' }}>
              <svg className="w-4 h-4" fill="#4591ce" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span className="text-xs font-bold tracking-wider" style={{ color: '#4591ce' }}>PLATFORM DOMINANCE</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black mb-3 leading-tight">
              Seamless <span style={{ color: '#4591ce' }}>WhatsApp</span> Integration
            </h2>
            <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Rich media, location sharing, and catalog payments—all natively integrated.
            </p>
          </div>

          {/* Compact Main Demo Layout */}
          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            
            {/* Left: Compact Feature Highlights */}
            <div className="space-y-4">
              
              {/* Rich Media */}
              <div className="group bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-blue-300">
                <div className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)' }}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#4591ce] transition-colors">Rich Media Sharing</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-2">Send product catalogs, videos, and images with full preview support.</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">Images</span>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">Videos</span>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">PDFs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Sharing */}
              <div className="group bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-yellow-300">
                <div className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #fdcb16 0%, #e6b800 100%)' }}>
                      <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#fdcb16] transition-colors">Live Location Tracking</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-2">Share branch locations, track deliveries in real-time.</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 text-xs font-semibold rounded-full">Real-time GPS</span>
                      <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 text-xs font-semibold rounded-full">Branch Finder</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Catalog Payments */}
              <div className="group bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-blue-300">
                <div className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)' }}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#4591ce] transition-colors">In-Chat Commerce</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-2">Complete product catalog with instant checkout.</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">Product Catalog</span>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">UPI/Cards</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Compact Phone Mockup */}
            <div className="lg:sticky lg:top-8 h-fit">
              <div className="relative">
                {/* Compact Phone Mockup */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-3 shadow-xl">
                  <div className="bg-white rounded-[2rem] overflow-hidden">
                    {/* Phone Notch */}
                    <div className="bg-slate-900 h-6 flex items-center justify-center">
                      <div className="w-20 h-4 bg-slate-950 rounded-full"></div>
                    </div>
                    
                    {/* Compact Chat Interface */}
                    <div className="bg-slate-100 h-[400px] overflow-y-auto">
                      {/* Compact Chat Header */}
                      <div className="bg-white px-3 py-2 flex items-center gap-2 border-b sticky top-0 z-10 shadow-sm">
                        <div className="w-8 h-8 rounded-full overflow-hidden border" style={{ borderColor: '#4591ce' }}>
                          <img src="/assets/mascot.png" alt="Superbot" className="w-full h-full object-cover bg-gradient-to-br from-blue-100 to-blue-200" />
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-xs text-slate-900">Superbot</div>
                          <div className="text-[10px]" style={{ color: '#4591ce' }}>● Online</div>
                        </div>
                      </div>

                      {/* Compact Messages */}
                      <div className="p-3 space-y-3">
                        {/* User Message */}
                        <div className="flex justify-end">
                          <div className="bg-white rounded-xl rounded-tr-sm px-3 py-2 max-w-[75%] shadow-sm">
                            <p className="text-xs text-slate-800">Show me your loan products</p>
                          </div>
                        </div>

                        {/* Bot Product Card - Compact */}
                        <div className="flex justify-start">
                          <div className="bg-white rounded-xl rounded-tl-sm p-3 max-w-[85%] shadow-md border" style={{ borderColor: '#4591ce' }}>
                            <div className="flex items-center gap-1.5 mb-2">
                              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4591ce' }}>
                                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z"/>
                                  <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd"/>
                                </svg>
                              </div>
                              <span className="text-[10px] font-bold" style={{ color: '#4591ce' }}>PRODUCT</span>
                            </div>
                            
                            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-lg p-2.5 mb-2">
                              <div className="flex items-center gap-2 mb-1.5">
                                <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)' }}>
                                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold text-xs text-slate-900">Personal Loan</div>
                                  <div className="text-[10px] text-slate-600">Up to ₹10 lakhs</div>
                                </div>
                              </div>
                              <div className="text-[10px] text-slate-700">• 8.5% rate • 24hr approval</div>
                            </div>

                            <button className="w-full py-1.5 rounded-lg font-bold text-xs text-white transition-all" style={{ backgroundColor: '#4591ce' }}>
                              Apply Now
                            </button>
                          </div>
                        </div>

                        {/* User Location Request */}
                        <div className="flex justify-end">
                          <div className="bg-white rounded-xl rounded-tr-sm px-3 py-2 max-w-[75%] shadow-sm">
                            <p className="text-xs text-slate-800">Where's your nearest branch?</p>
                          </div>
                        </div>

                        {/* Bot Location - Compact */}
                        <div className="flex justify-start">
                          <div className="bg-white rounded-xl rounded-tl-sm p-3 max-w-[85%] shadow-md border" style={{ borderColor: '#fdcb16' }}>
                            <div className="flex items-center gap-1.5 mb-2">
                              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#fdcb16' }}>
                                <svg className="w-2.5 h-2.5 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <span className="text-[10px] font-bold" style={{ color: '#fdcb16' }}>LOCATION</span>
                            </div>
                            
                            <div className="bg-gradient-to-br from-yellow-50 to-slate-50 rounded-lg p-2 mb-2">
                              <div className="bg-slate-200 rounded h-16 mb-1.5 flex items-center justify-center">
                                <svg className="w-6 h-6" style={{ color: '#4591ce' }} fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <div className="font-bold text-xs text-slate-900">Connaught Place</div>
                              <div className="text-[10px] text-slate-600">2.5 km • Open till 6 PM</div>
                            </div>

                            <button className="w-full py-1.5 rounded-lg font-bold text-xs text-slate-900 transition-all" style={{ backgroundColor: '#fdcb16' }}>
                              Get Directions
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact Floating Badge */}
                <div className="absolute -bottom-3 -right-3 bg-white rounded-xl px-4 py-2.5 shadow-xl border" style={{ borderColor: '#4591ce' }}>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl">💬</div>
                    <div>
                      <div className="text-xl font-black" style={{ color: '#4591ce' }}>2B+</div>
                      <div className="text-[10px] text-slate-600 font-bold">Users Worldwide</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          

          {/* Compact Bottom Stats */}
          

        </div>
      </section>
       <section className="conversations-section pt-10 pb-0 bg-white">
      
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
      </section>

      <VoiceAISection />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wave {
          0%, 100% { height: 20px; }
          50% { height: 50px; }
        }
        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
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