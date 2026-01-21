import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle, Settings, Zap, ArrowRight, Menu, X, PlayCircle, Star, Sparkles } from 'lucide-react';

export default function SuperBotLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      number: "01",
      title: "Choose Use Case",
      subtitle: "Pick Your Perfect Template",
      description: "Browse pre-built solutions or start from scratch with our intuitive builder",
      icon: CheckCircle,
      stats: "50+ Templates"
    },
    {
      number: "02",
      title: "Configure",
      subtitle: "Set Your Preferences",
      description: "Customize settings, integrations, and workflows in minutes",
      icon: Settings,
      stats: "100+ Integrations"
    },
    {
      number: "03",
      title: "Build Agent",
      subtitle: "Train Your AI",
      description: "Design personality, scripts, and responses that match your brand",
      icon: Zap,
      stats: "AI-Powered"
    },
    {
      number: "04",
      title: "Go Live",
      subtitle: "Launch & Scale",
      description: "Deploy instantly and handle unlimited calls with confidence",
      icon: Phone,
      stats: "Zero Downtime"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-xl z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-[#fdcb16] blur-lg opacity-50 animate-pulse"></div>
                <div className="relative w-11 h-11 rounded-xl flex items-center justify-center bg-[#4591ce] shadow-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-gray-900">SUPER<span className="text-[#4591ce]">BOT</span></span>
                <div className="text-xs text-gray-500 font-semibold -mt-1">AI Call Center</div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-[#4591ce] transition font-medium">Home</a>
              <a href="#" className="text-gray-600 hover:text-[#4591ce] transition font-medium">Industries</a>
              <a href="#" className="text-gray-600 hover:text-[#4591ce] transition font-medium">Product</a>
              <a href="#" className="text-gray-600 hover:text-[#4591ce] transition font-medium">Company</a>
            </div>

            <button className="hidden md:flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-gray-900 bg-[#fdcb16] hover:shadow-xl hover:scale-105 transition-all">
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>
      

      {/* Hero Section */}
      <div className="pt-20 pb-00 px-6 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#4591ce] rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#fdcb16] rounded-full opacity-10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white rounded-full shadow-lg mb-8 border-2 border-[#fdcb16]">
              <Sparkles className="w-4 h-4 text-[#fdcb16]" />
              <span className="text-sm font-bold text-gray-900">Launch Your Call Center in 30 Minutes</span>
              <Star className="w-4 h-4 text-[#fdcb16]" />
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-none">
              <span className="text-gray-900">Build Your</span>
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-[#4591ce]">Virtual Call</span>
                <div className="absolute bottom-2 left-0 w-full h-6 bg-[#fdcb16] opacity-30 -rotate-1"></div>
              </span>
              <br />
              <span className="text-gray-900">Center Today</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-0 leading-relaxed">
              No coding. No complexity. Just <span className="font-bold text-[#4591ce]">30 minutes</span> to revolutionize 
              your customer service with our <span className="font-bold text-[#fdcb16]">DIY Platform</span>
            </p>

          </div>
        </div>
      </div>
      <div className="relative py-10 px-6 overflow-hidden">
  
  {/* Soft background glow */}
  <div className="absolute inset-0"></div>

  <div className="relative max-w-7xl mx-auto text-center">
    
    {/* Heading */}
    {/* <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10">
      AI Agent Builder for <span className="text-[#4a7fc4]">High-Impact Use Cases</span>
    </h2> */}

    {/* GIF Container */}
    <div className="relative w-full">
      <img
        src="/assets/ai-agent-builder-high-impact.gif"
        alt="AI Agent Builder for High-Impact Use Cases"
        className=""
        loading="lazy"
      />

      {/* Optional gradient fade bottom */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  </div>
</div>

      {/* Roadmap Section */}
      <div className="py-14 px-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4591ce] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#fdcb16] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 bg-[#4591ce] text-white rounded-full font-bold text-sm mb-4">
              YOUR JOURNEY
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              Simple <span className="text-[#fdcb16]">4-Step</span> Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Follow our proven roadmap to launch your AI-powered call center
            </p>
          </div>

          {/* Desktop Roadmap - Horizontal */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-32 left-0 right-0 h-2 bg-gradient-to-r from-[#4591ce] via-[#fdcb16] to-[#4591ce] opacity-20 rounded-full"></div>
              
              <div className="grid grid-cols-4 gap-8 relative">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isHovered = hoveredStep === index;
                  const colors = ['#4591ce', '#fdcb16', '#4591ce', '#fdcb16'];
                  
                  return (
                    <div
                      key={index}
                      className="relative"
                      onMouseEnter={() => setHoveredStep(index)}
                      onMouseLeave={() => setHoveredStep(null)}
                    >
                      {/* Floating Card */}
                      <div className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 ${isHovered ? 'scale-105 -translate-y-6' : ''}`}
                        style={{ borderColor: isHovered ? colors[index] : '#e5e7eb' }}
                      >
                        {/* Number Badge */}
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl text-white"
                          style={{ background: colors[index] }}
                        >
                          {step.number}
                        </div>

                        {/* Icon */}
                        <div className={`mt-8 mb-6 w-20 h-20 rounded-2xl mx-auto flex items-center justify-center transition-transform ${isHovered ? 'scale-110 rotate-6' : ''}`}
                          style={{ background: `${colors[index]}15` }}
                        >
                          <Icon className="w-10 h-10" style={{ color: colors[index] }} />
                        </div>

                        {/* Content */}
                        <div className="text-center">
                          <div className="inline-block px-4 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600 mb-3">
                            {step.stats}
                          </div>
                          <h3 className="text-2xl font-black text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <p className="font-semibold text-gray-500 mb-4 text-sm">
                            {step.subtitle}
                          </p>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {step.description}
                          </p>
                        </div>

                        {/* Hover Effect */}
                        {isHovered && (
                          <div className="absolute inset-0 rounded-3xl opacity-10 blur-xl" style={{ background: colors[index] }}></div>
                        )}
                      </div>

                      {/* Arrow Between Steps */}
                      {index < 3 && (
                        <div className="absolute top-36 -right-4 z-10">
                          <ArrowRight className="w-8 h-8 text-gray-300" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Roadmap - Vertical */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = ['#4591ce', '#fdcb16', '#4591ce', '#fdcb16'];
              
              return (
                <div key={index} className="relative pl-12">
                  {/* Timeline Line */}
                  {index < 3 && (
                    <div className="absolute left-6 top-24 w-1 h-full bg-gradient-to-b from-[#4591ce] to-[#fdcb16] opacity-20"></div>
                  )}

                  {/* Number Circle */}
                  <div className="absolute left-0 top-8 w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shadow-lg text-white"
                    style={{ background: colors[index] }}
                  >
                    {step.number}
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border-2" style={{ borderColor: colors[index] }}>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center"
                        style={{ background: `${colors[index]}15` }}
                      >
                        <Icon className="w-8 h-8" style={{ color: colors[index] }} />
                      </div>
                      <div className="flex-1">
                        <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600 mb-2">
                          {step.stats}
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-1">{step.title}</h3>
                        <p className="font-semibold text-gray-500 mb-2 text-sm">{step.subtitle}</p>
                        <p className="text-gray-600 text-sm">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Final CTA */}
      <div className="py-14 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-[#fdcb16] blur-2xl opacity-30 animate-pulse"></div>
            <h2 className="relative text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Ready to <span className="text-[#4591ce]">Transform</span><br />
              Your Customer Service?
            </h2>
          </div>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Join thousands of businesses already using SuperBot to deliver exceptional customer experiences
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="px-12 py-5 bg-[#fdcb16] text-gray-900 rounded-2xl font-black text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
              Start Free Trial →
            </button>
            <button className="px-12 py-5 bg-[#4591ce] text-white rounded-2xl font-black text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>

      


    </div>
  );
}