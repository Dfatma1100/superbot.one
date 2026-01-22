import React, { useState } from 'react';
import { Languages, Zap, Clock, CheckCircle, Phone, Database, Settings, MessageCircle, Globe, Shield, ArrowRight, Sparkles } from 'lucide-react';

const SuperbotFeatures = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: 1,
      title: 'The "Hinglish" Fluency',
      subtitle: 'Voice AI that Speaks Your Language',
      description: 'Superbot seamlessly blends Hindi + English with regional languages (Kannada, Tamil, Telugu, Marathi, Gujarati). It understands code-mixing naturally, just like your customers speak.',
      badge: 'MULTILINGUAL',
      icon: Languages,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-cyan-500',
      mainVisual: (
        <div className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-shadow duration-500">
          <div className="absolute top-6 right-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
            6+ Languages
          </div>
          
          {/* Central Hub with pulse effect */}
          <div className="relative">
            <div className="absolute inset-0 h-28 w-28 bg-blue-400 rounded-full animate-ping opacity-20"></div>
            <div className="relative h-28 w-28 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
              <Languages size={48} className="text-white" />
            </div>
            
            {/* Language Bubbles with staggered animation */}
            <div className="absolute -top-10 -left-24 bg-white rounded-2xl px-5 py-3 shadow-xl border-2 border-blue-300 text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float">
              Hindi
            </div>
            <div className="absolute -top-10 -right-24 bg-white rounded-2xl px-5 py-3 shadow-xl border-2 border-cyan-300 text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float-delayed">
              English
            </div>
            <div className="absolute top-24 -left-28 bg-white rounded-2xl px-5 py-3 shadow-xl border-2 border-blue-300 text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float">
              தமிழ்
            </div>
            <div className="absolute top-24 -right-28 bg-white rounded-2xl px-5 py-3 shadow-xl border-2 border-cyan-300 text-sm font-bold text-slate-800 hover:scale-110 transition-transform animate-float-delayed">
              ಕನ್ನಡ
            </div>
            <div className="absolute top-40 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-5 py-3 shadow-xl border-2 border-blue-300 text-sm font-bold text-slate-800 hover:scale-110 transition-transform">
              తెలుగు
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-6 left-6 flex gap-2">
            <div className="h-3 w-16 bg-blue-400 rounded-full shadow-md"></div>
            <div className="h-3 w-10 bg-cyan-400 rounded-full shadow-md"></div>
            <div className="h-3 w-8 bg-blue-500 rounded-full shadow-md"></div>
          </div>
        </div>
      ),
      highlights: [
        'Prevents hallucinations with guardrails',
        'Verifies accuracy in real-time',
        'Contextual response validation',
        'Ensures reliable information'
      ]
    },
    {
      id: 2,
      title: 'Sophisticated Function Calling',
      subtitle: 'Voice AI That Actually Works',
      description: 'Superbot doesn\'t just talk; it works. It performs real-time validations, pushes data to your CRM instantly, and fetches account details—all while maintaining a natural conversation flow.',
      badge: 'THE USP',
      icon: Zap,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      gradientFrom: 'from-amber-500',
      gradientTo: 'to-yellow-500',
      mainVisual: (
        <div className="relative w-full h-80 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 border-amber-200 shadow-xl hover:shadow-2xl transition-shadow duration-500">
          {/* Integration Flow */}
          <div className="relative w-full flex items-center justify-center">
            {/* Left: Database */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 group">
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-amber-300 hover:border-amber-400 transition-all hover:scale-110 duration-300">
                <Database size={40} className="text-amber-600 group-hover:scale-110 transition-transform" />
                <div className="text-sm font-bold text-slate-800 mt-3">Database</div>
              </div>
            </div>

            {/* Center: Superbot with glow */}
            <div className="relative z-10">
              <div className="absolute inset-0 bg-amber-400 rounded-2xl blur-xl opacity-40 animate-pulse"></div>
              <div className="relative h-40 w-40 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-2xl flex flex-col items-center justify-center shadow-2xl transform hover:rotate-3 transition-transform duration-300">
                <Phone size={48} className="text-white mb-3" />
                <div className="text-white text-sm font-bold">Superbot</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-green-500 h-8 w-8 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <CheckCircle size={20} className="text-white" />
              </div>
            </div>

            {/* Right: CRM */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 group">
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-amber-300 hover:border-amber-400 transition-all hover:scale-110 duration-300">
                <Settings size={40} className="text-amber-600 group-hover:rotate-90 transition-transform duration-500" />
                <div className="text-sm font-bold text-slate-800 mt-3">CRM</div>
              </div>
            </div>

            {/* Animated Connection Lines */}
            <div className="absolute top-1/2 left-24 w-20">
              <div className="border-t-4 border-dashed border-amber-400 animate-dash"></div>
            </div>
            <div className="absolute top-1/2 right-24 w-20">
              <div className="border-t-4 border-dashed border-amber-400 animate-dash"></div>
            </div>
          </div>

          {/* Status Messages with animation */}
          <div className="absolute bottom-6 left-6 bg-white rounded-xl px-4 py-3 shadow-xl text-sm border-2 border-green-200 animate-slide-up">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-slate-800 font-bold">Verifying DOB...</span>
            </div>
          </div>
          <div className="absolute top-6 right-6 bg-white rounded-xl px-4 py-3 shadow-xl text-sm border-2 border-blue-200 animate-slide-down">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-slate-800 font-bold">API Response: &lt;2s</span>
            </div>
          </div>
        </div>
      ),
      highlights: [
        'Verifies Dates of Birth, Pincodes, and IDs mid-call',
        'Pushes data to your CRM instantly',
        'Fetches account details in real-time',
        'Seamless API orchestration'
      ]
    },
    {
      id: 3,
      title: 'Human-Like Flow Control',
      subtitle: 'Smart Hold & Resume Technology',
      description: 'When a user says "Wait, let me find my wallet," Superbot waits. It listens for the "Hello" hotword to resume naturally. No awkward timeouts, no robotic interruptions—just natural conversation.',
      badge: 'INTELLIGENT',
      icon: Clock,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      gradientFrom: 'from-green-500',
      gradientTo: 'to-emerald-500',
      mainVisual: (
        <div className="relative w-full h-80 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 flex items-center justify-center overflow-hidden border-2 border-green-200 shadow-xl hover:shadow-2xl transition-shadow duration-500">
          {/* Conversation Flow */}
          <div className="relative w-full h-full flex flex-col justify-between">
            {/* User Message */}
            <div className="bg-white rounded-2xl rounded-tl-sm p-5 shadow-xl max-w-xs border-2 border-slate-200 hover:border-slate-300 transition-colors animate-slide-right">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md">
                  U
                </div>
                <span className="text-sm text-slate-600 font-semibold">User</span>
              </div>
              <p className="text-base text-slate-800 font-medium">"Wait, let me find my wallet..."</p>
            </div>

            {/* Pause Indicator with pulse */}
            <div className="self-center">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-40 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl px-8 py-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <Clock size={24} className="text-white animate-pulse" />
                    <span className="text-white font-bold text-lg">Paused</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Trigger */}
            <div className="self-end bg-white rounded-2xl rounded-br-sm p-5 shadow-xl max-w-xs border-2 border-green-300 hover:border-green-400 transition-colors animate-slide-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md">
                  U
                </div>
                <span className="text-sm text-slate-600 font-semibold">User</span>
              </div>
              <p className="text-base text-slate-800 font-bold">"Hello!"</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-bounce"></div>
                <div className="h-2 w-2 bg-green-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="h-2 w-2 bg-green-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                <span className="text-sm text-green-600 ml-2 font-bold">Resuming...</span>
              </div>
            </div>

            {/* Wave Animation */}
            <div className="absolute top-1/2 right-8 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-2 bg-gradient-to-t from-green-400 to-emerald-400 rounded-full animate-wave shadow-lg"
                  style={{
                    height: `${Math.random() * 30 + 20}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      ),
      highlights: [
        'Context-aware intelligent pausing',
        '"Hello" hotword detection for resume',
        'Zero awkward timeouts',
        'Natural conversation rhythm'
      ]
    }
  ];

  return (
    <div className="min-h-screen  from-white  to-white">
      {/* Hero Section with enhanced styling */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-50 to-orange-50 text-sm font-bold px-6 py-3 rounded-full mb-8 border-2 shadow-lg hover:shadow-xl transition-shadow" style={{color: '#4591ce', borderColor: '#4591ce'}}>
          <Sparkles size={18} />
          ENGINEERED FOR IMPACT
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
          Voice AI that's Fast, Accurate, and<br />
          <span className="italic" style={{color: '#4591ce'}}>
            Contextually Relevant
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Experience the future of customer interactions with AI that understands, adapts, and delivers.
        </p>
      </div>

      {/* Features Section with improved layout */}
      <div className="max-w-7xl mx-auto px-4 pb-24">
        {features.map((feature, index) => {
          const IconComponent = feature.icon;
          const isEven = index % 2 === 0;

          return (
            <div 
              key={feature.id}
              className={`mb-32 last:mb-0 flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              {/* Visual Side */}
              <div className="w-full lg:w-1/2 transform hover:scale-105 transition-transform duration-500">
                {feature.mainVisual}
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <div className={`inline-flex items-center gap-2 ${feature.iconBg} ${feature.iconColor} px-5 py-2.5 rounded-full mb-6 shadow-md hover:shadow-lg transition-shadow`}>
                    <IconComponent size={22} />
                    <span className="text-sm font-bold">{feature.badge}</span>
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight" style={{color: '#4591ce'}}>
                  {feature.title}
                </h2>
                
                <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                  {feature.description}
                </p>

                <div className="space-y-3">
                  {feature.highlights.map((highlight, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 py-2"
                    >
                      <CheckCircle size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-base">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enhanced CTA Section */}
      

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes dash {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-down {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-right {
          from { transform: translateX(-30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slide-left {
          from { transform: translateX(30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes wave {
          0%, 100% { height: 20px; }
          50% { height: 40px; }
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