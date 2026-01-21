import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, Zap, TrendingUp, Shield } from 'lucide-react';

const IndustriesShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [designStyle, setDesignStyle] = useState('glassmorphism'); // glassmorphism, gradient, minimal, cards

  const industries = [
    {
      title: "EDUCATION",
      image: "https://uploads.superbot.one/site-static/files/shares/education_v1.png",
      description: "Be it verifying applicants' data or nurturing leads via drip marketing. Do all of it in parallel with the help of one single agent and Boost your Admissions.",
      highlights: ["Nurturing leads via drip marketing", "Boost your Admissions"],
      icon: "📚",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50"
    },
    {
      title: "HEALTHCARE",
      image: "https://uploads.superbot.one/site-static/files/shares/health1.png",
      description: "Be it appointment booking, appointment reminders, promoting services like healthcare packages or collecting feedback. With Superbot do all of it in parallel by placing 1M+ calls a day.",
      highlights: ["Appointment booking & reminders", "1M+ calls a day"],
      icon: "⚕️",
      color: "from-green-500 to-teal-500",
      bgColor: "bg-green-50"
    },
    {
      title: "E-COMMERCE/D2C",
      image: "https://uploads.superbot.one/site-static/files/shares/eccomerce1.png",
      description: "Reduce Cart Abandonment, Increase Customer Retention as well as enhance your Customer Experience. Do all of it by hiring just one single voice agent which can cater to all your inbound and outbound calling needs.",
      highlights: ["Reduce Cart Abandonment", "Increase Customer Retention"],
      icon: "🛒",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50"
    },
    {
      title: "BFSI",
      image: "https://uploads.superbot.one/site-static/files/shares/bfsi1.png",
      description: "Opt for 24×7 connectivity and zero wait time for your customers with Superbot. Address their queries, conduct fraud detection, pay payment reminder calls as well as promote your offers in parallel with the help of our Intelligent Communication Agent.",
      highlights: ["24×7 connectivity", "Zero wait time"],
      icon: "💰",
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-50"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % industries.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + industries.length) % industries.length);

  // Design 1: Glassmorphism Style
  const GlassmorphismDesign = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-500"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-medium">Premium Solutions</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Industries We <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">Transform</span>
          </h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">Empowering businesses across sectors with AI-powered communication</p>
        </div>

        {/* Main Card */}
        <div className="relative">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-8 md:p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left - Image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <img 
                    src={industries[currentSlide].image}
                    alt={industries[currentSlide].title}
                    className="w-full h-80 object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 text-6xl animate-bounce">{industries[currentSlide].icon}</div>
                </div>
              </div>

              {/* Right - Content */}
              <div>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full text-sm font-bold text-gray-900 mb-4">
                  {industries[currentSlide].title}
                </div>
                <h3 className="text-4xl font-bold text-white mb-6 leading-tight">
                  Revolutionize Your <br />
                  <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                    Business Operations
                  </span>
                </h3>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  {industries[currentSlide].description}
                </p>

                {/* Highlights */}
                <div className="space-y-4 mb-8">
                  {industries[currentSlide].highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3 backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-5 h-5 text-gray-900" />
                      </div>
                      <span className="text-white font-semibold">{highlight}</span>
                    </div>
                  ))}
                </div>

                <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 font-bold rounded-full overflow-hidden shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore More
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button onClick={prevSlide} className="w-14 h-14 backdrop-blur-xl bg-white/10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <div className="flex gap-3">
              {industries.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    idx === currentSlide 
                      ? 'w-12 h-3 bg-gradient-to-r from-yellow-400 to-orange-400' 
                      : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button onClick={nextSlide} className="w-14 h-14 backdrop-blur-xl bg-white/10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Design 2: Bold Gradient Cards
  const GradientCardsDesign = () => (
    <div className="min-h-screen bg-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Industries We
            <br />
            <span className={`bg-gradient-to-r ${industries[currentSlide].color} bg-clip-text text-transparent`}>
              Dominate
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {industries.map((industry, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`group cursor-pointer relative overflow-hidden rounded-3xl transition-all duration-500 ${
                idx === currentSlide ? 'md:col-span-2 scale-100' : 'scale-95 opacity-60 hover:opacity-80'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-90`}></div>
              <div className="relative p-8 md:p-12">
                <div className={`grid ${idx === currentSlide ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-8 items-center`}>
                  <div>
                    <div className="text-6xl mb-4">{industry.icon}</div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{industry.title}</h3>
                    {idx === currentSlide && (
                      <>
                        <p className="text-white/90 text-lg mb-6 leading-relaxed">{industry.description}</p>
                        <div className="space-y-3 mb-6">
                          {industry.highlights.map((highlight, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                              <span className="text-white font-semibold">{highlight}</span>
                            </div>
                          ))}
                        </div>
                        <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-full hover:scale-105 transition-transform">
                          Learn More →
                        </button>
                      </>
                    )}
                  </div>
                  {idx === currentSlide && (
                    <div>
                      <img 
                        src={industry.image}
                        alt={industry.title}
                        className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Design 3: Minimal Modern
  const MinimalDesign = () => (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-1 bg-black"></div>
            <span className="text-sm font-bold uppercase tracking-wider">Industries</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-black leading-none mb-4">
            Superbot<br />Caters To
          </h2>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-12 gap-8 items-center mb-12">
          <div className="md:col-span-5">
            <div className="space-y-6">
              <div className="text-8xl">{industries[currentSlide].icon}</div>
              <h3 className="text-5xl font-bold text-black">{industries[currentSlide].title}</h3>
              <p className="text-xl text-gray-600 leading-relaxed">{industries[currentSlide].description}</p>
              
              <div className="space-y-4 pt-6">
                {industries[currentSlide].highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-lg font-medium text-black">{highlight}</span>
                  </div>
                ))}
              </div>

              <button className="mt-8 px-12 py-4 bg-black text-white font-bold text-lg hover:bg-gray-800 transition-colors inline-flex items-center gap-3">
                Explore More
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl transform rotate-3"></div>
              <img 
                src={industries[currentSlide].image}
                alt={industries[currentSlide].title}
                className="relative w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-4">
          <button onClick={prevSlide} className="w-16 h-16 border-2 border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex-1 flex gap-2">
            {industries.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`flex-1 h-2 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-black' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button onClick={nextSlide} className="w-16 h-16 border-2 border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );

  // Design 4: 3D Card Stack
  const CardStackDesign = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold text-white mb-4">
            Industries <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Transformed</span>
          </h2>
          <p className="text-gray-400 text-xl">Swipe to explore different sectors</p>
        </div>

        <div className="relative h-[600px] flex items-center justify-center">
          {industries.map((industry, idx) => {
            const offset = idx - currentSlide;
            const isActive = idx === currentSlide;
            
            return (
              <div
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`absolute transition-all duration-500 cursor-pointer ${
                  isActive ? 'z-30 scale-100' : 'z-10 scale-90'
                }`}
                style={{
                  transform: `translateX(${offset * 100}px) translateY(${Math.abs(offset) * 20}px) rotateY(${offset * 15}deg)`,
                  opacity: Math.abs(offset) > 1 ? 0 : 1 - Math.abs(offset) * 0.3
                }}
              >
                <div className={`w-96 bg-gradient-to-br ${industry.color} rounded-3xl p-8 shadow-2xl`}>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <img 
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  </div>
                  <div className="text-5xl mb-4">{industry.icon}</div>
                  <h3 className="text-3xl font-bold text-white mb-4">{industry.title}</h3>
                  {isActive && (
                    <>
                      <p className="text-white/90 mb-4">{industry.description}</p>
                      <button className="w-full py-3 bg-white text-gray-900 font-bold rounded-full hover:scale-105 transition-transform">
                        Explore →
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {industries.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide ? 'w-12 bg-cyan-400' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Design Selector */}
      <div className="fixed top-4 right-4 z-50 bg-white rounded-2xl shadow-2xl p-4">
        <p className="text-sm font-bold mb-3 text-gray-700">Choose Design:</p>
        <div className="space-y-2">
          <button onClick={() => setDesignStyle('glassmorphism')} className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${designStyle === 'glassmorphism' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            🌟 Glassmorphism
          </button>
          <button onClick={() => setDesignStyle('gradient')} className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${designStyle === 'gradient' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            🎨 Bold Gradient
          </button>
          <button onClick={() => setDesignStyle('minimal')} className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${designStyle === 'minimal' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            ⚡ Minimal Modern
          </button>
          <button onClick={() => setDesignStyle('cards')} className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${designStyle === 'cards' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            🎴 3D Card Stack
          </button>
        </div>
      </div>

      {/* Render Selected Design */}
      {designStyle === 'glassmorphism' && <GlassmorphismDesign />}
      {designStyle === 'gradient' && <GradientCardsDesign />}
      {designStyle === 'minimal' && <MinimalDesign />}
      {designStyle === 'cards' && <CardStackDesign />}
    </div>
  );
};

export default IndustriesShowcase;