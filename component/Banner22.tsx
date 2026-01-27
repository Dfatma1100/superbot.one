import React, { useState, useEffect } from 'react';
import { Phone, Bot, ArrowRight, Play, Sparkles, Star, Zap, Users, TrendingUp } from 'lucide-react';

export default function VoiceBotBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
   const BRAND_COLOR = '#4a7fc4';
  const features = [
    {
      title: "24/7 Customer Support",
      desc: "Never miss a call. Handle thousands of conversations simultaneously with instant response time.",
      icon: Phone,
      color: "#4591ce",
      stats: [
        { value: "10k+", label: "Daily Calls" },
        { value: "24/7", label: "Availability" },
        { value: "< 2s", label: "Response Time" }
      ]
    },
    {
      title: "Natural Conversations",
      desc: "AI that understands context, emotion, and intent just like a human agent would.",
      icon: Sparkles,
      color: "#fdcb16",
      stats: [
        { value: "95%", label: "Satisfaction" },
        { value: "50+", label: "Languages" },
        { value: "99%", label: "Accuracy" }
      ]
    },
    {
      title: "Smart Automation",
      desc: "Automate bookings, orders, and customer queries with intelligent AI decision-making.",
      icon: Zap,
      color: "#4591ce",
      stats: [
        { value: "3min", label: "Avg Response" },
        { value: "99.9%", label: "Uptime" },
        { value: "10x", label: "ROI Boost" }
      ]
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" bg-gradient-to-br from-white via-blue-50 to-yellow-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{background: 'radial-gradient(circle, rgba(69,145,206,0.2) 0%, transparent 70%)'}}></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{background: 'radial-gradient(circle, rgba(253,203,22,0.2) 0%, transparent 70%)', animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{background: 'radial-gradient(circle, rgba(69,145,206,0.1) 0%, rgba(253,203,22,0.1) 100%)', animationDelay: '2s'}}></div>
      </div>

      

      {/* Hero Section */}
      <section className={`relative z-10 container mx-auto px-6 py-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg" style={{border: '2px solid #4591ce'}}>
              <Sparkles className="w-4 h-4" style={{color: '#fdcb16'}} />
              <span className="text-sm font-bold text-slate-700">Trusted by 1000+ Global Enterprises</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-black leading-tight">
              <span className="block text-slate-900">Transform</span>
              <span className="block" style={{background: 'linear-gradient(to right, #4591ce, #fdcb16)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                Customer Conversations
              </span>
              <span className="block text-slate-900">with AI VoiceBots</span>
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Deploy intelligent voice agents that handle calls, qualify leads, and boost conversions 24/7 without human intervention.
            </p>

            {/* Stats Row */}
            {/* <div className="grid grid-cols-3 gap-4 py-4">
              <div className="text-center">
                <div className="text-3xl font-black" style={{background: 'linear-gradient(to right, #4591ce, #4591ce)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                  98%
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black" style={{background: 'linear-gradient(to right, #fdcb16, #fdcb16)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                  24/7
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">Always Active</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black" style={{background: 'linear-gradient(to right, #4591ce, #fdcb16)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                  10x
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">ROI Increase</div>
              </div>
            </div> */}

            {/* CTA Buttons */}
            <button
        className="group relative overflow-hidden px-10 py-5 rounded-full text-white font-bold text-lg
                   shadow-2xl transition-all duration-500 ease-out
                   hover:shadow-[0_0_40px_rgba(255,215,0,0.6)]
                   hover:scale-110
                   active:scale-95
                   inline-flex items-center gap-3
                   border-2 border-white/30"
        style={{
          background: `linear-gradient(135deg, ${BRAND_COLOR} 0%, #FF9800 100%)`,
        }}
      >
        {/* Shine Animation - Diagonal Sweep */}
        <span
          className="absolute inset-0 translate-x-[-200%] rotate-12
                     group-hover:translate-x-[200%]
                     transition-transform duration-1000 ease-in-out"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
            width: '50%',
          }}
        />

        {/* Pulsing Glow Effect */}
        <span
          className="absolute inset-0 rounded-full opacity-0
                     group-hover:opacity-100 group-hover:animate-pulse
                     transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
          }}
        />

        {/* Button Text */}
        <span className="relative z-10 group-hover:text-yellow-50 transition-colors duration-300">
          Connect for your free demo now!
        </span>
        
        {/* Arrow Animation */}
        <ArrowRight
          className="relative z-10 w-6 h-6
                     group-hover:translate-x-3 group-hover:scale-125
                     transition-all duration-300 ease-out"
        />

        {/* Rotating Border Effect */}
        <span
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
                     transition-opacity duration-500 animate-rotate"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.4), transparent)',
          }}
        />
      </button>
      

             {/* <div className="pt-6">
                            <button 
                              className="group px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-3"
                              style={{ backgroundColor: BRAND_COLOR }}
                            >
                             Connect for your free demo now! 
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                            </button>
                          </div> */}
            <div className="flex flex-wrap gap-4">
              {/* <button className="group text-white px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-2" style={{background: 'linear-gradient(to right, #4591ce, #fdcb16)'}}>
                 Connect for your free demo now! 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button> */}
              {/* <button className="group bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg border-2 border-slate-200 flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button> */}
            </div>

           
          </div>

          {/* Right Side - Feature Slider */}
          <div className="relative">
            <div className="relative h-[550px]">
              {/* Slider Cards */}
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = index === activeSlide;
                const isPrev = index === (activeSlide - 1 + features.length) % features.length;
                const isNext = index === (activeSlide + 1) % features.length;
                
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      isActive 
                        ? 'opacity-100 translate-x-0 scale-100 z-30' 
                        : isNext
                        ? 'opacity-30 translate-x-16 scale-90 z-20'
                        : isPrev
                        ? 'opacity-0 -translate-x-16 scale-90 z-10'
                        : 'opacity-0 translate-x-32 scale-80 z-0'
                    }`}
                  >
                    <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-2 border-white h-full flex flex-col">
                      
                      {/* Icon Header */}
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shrink-0" style={{backgroundColor: feature.color}}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-black text-slate-900 mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {feature.desc}
                          </p>
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {feature.stats.map((stat, i) => (
                          <div 
                            key={i} 
                            className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-4 text-center transform hover:scale-105 transition-all"
                            style={{transitionDelay: `${i * 100}ms`}}
                          >
                            <div className="text-2xl font-black mb-1" style={{color: feature.color}}>
                              {stat.value}
                            </div>
                            <div className="text-xs text-slate-600 font-semibold">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Waveform Visualization */}
                      <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 flex flex-col">
                        <div className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wide">
                          Live Audio Processing
                        </div>
                        <div className="flex-1 flex gap-1.5 items-end justify-center">
                          {[...Array(20)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 rounded-full animate-pulse"
                              style={{
                                height: `${Math.random() * 60 + 20}px`,
                                animationDelay: `${i * 0.1}s`,
                                animationDuration: '1.5s',
                                background: `linear-gradient(to top, ${feature.color}, ${feature.color}dd)`
                              }}
                            ></div>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-semibold">Processing...</span>
                          <span className="font-bold" style={{color: feature.color}}>
                            Active
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === activeSlide 
                      ? 'w-10 h-3' 
                      : 'w-3 h-3 bg-slate-300 hover:bg-slate-400'
                  }`}
                  style={index === activeSlide ? {background: 'linear-gradient(to right, #4591ce, #fdcb16)'} : {}}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl animate-pulse pointer-events-none" style={{background: 'radial-gradient(circle, rgba(253,203,22,0.3) 0%, transparent 70%)'}}></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full blur-2xl animate-pulse pointer-events-none" style={{background: 'radial-gradient(circle, rgba(69,145,206,0.3) 0%, transparent 70%)', animationDelay: '1s'}}></div>
          </div>

        </div>

       
      </section>

    </div>
  );
}