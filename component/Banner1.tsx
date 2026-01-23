import React, { useState, useEffect } from 'react';
import { Play, Volume2, Sparkles, ChevronRight, Star } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  // YouTube video ID
  const youtubeVideoId = "h2w20mTnIGc";

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#4591ce] via-[#1e3a5f] to-[#0a1628]">
        
        {/* Background Effects */}
        <div className="absolute inset-0">
  <div 
    className="absolute inset-0 opacity-10"
    style={{
      backgroundImage: "url('/assets/img/HERO-BG.webp')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}
  />
  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4591ce] opacity-10 rounded-full blur-3xl" />
  <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#fdcb16] opacity-10 rounded-full blur-3xl" />
</div>

        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: 'linear-gradient(#4591ce 1px, transparent 1px), linear-gradient(90deg, #4591ce 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} 
        />

        {/* Content */}
        <div className="relative z-10">
          
          {/* Top Badge */}
          <div className="container mx-auto px-6 pt-8">
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
                <Star className="w-4 h-4 text-[#fdcb16] fill-[#fdcb16]" />
                <span className="text-sm font-semibold text-white/90">
                  India's Most Advanced AI Platform
                </span>
              </div>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="container mx-auto px-6 py-20">
            <div className="max-w-7xl mx-auto">
              
              {/* Headline Section */}
              <div className="text-center mb-16">
                {/* Animated Main Heading */}
                <h1 
                  className={`text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight transition-all duration-1000 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  Voice AI That Speaks{' '}
                  <span className="relative inline-block">
                    <span className="text-[#fdcb16]">India</span>
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#fdcb16] via-[#fdb916] to-[#4591ce] rounded-full" />
                  </span>
                </h1>
                
                {/* Animated Subheading */}
                <p 
                  className={`text-2xl lg:text-3xl font-bold text-white/80 mb-8 transition-all duration-1000 delay-300 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  Native. Sovereign. <span className="text-[#fdcb16]">Infinite.</span>
                </p>

                {/* Animated Description */}
                <p 
                  className={`text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-12 transition-all duration-1000 delay-500 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  The only <span className="font-bold text-white">full-stack Conversational AI platform</span> built entirely in-house. 
                  No external APIs. No latency. Human-like intelligence for{' '}
                  <span className="font-bold text-[#fdcb16]">1.4 billion voices</span>.
                </p>

                {/* YouTube Video Player Section */}
                <div 
                  className={`max-w-5xl mx-auto mb-12 transition-all duration-1000 delay-700 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 backdrop-blur-xl">
                    
                    {/* YouTube Embed - Proper 16:9 Aspect Ratio */}
                    <div className="relative w-full h-0" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0&modestbranding=1`}
                        title="Superbot AI Demo"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div 
                  className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-1000 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <button className="group px-10 py-5 bg-gradient-to-r from-[#fdcb16] to-[#fdb916] text-gray-900 font-bold rounded-full shadow-2xl shadow-[#fdcb16]/30 hover:shadow-[#fdcb16]/50 hover:scale-105 transition-all flex items-center gap-3">
                    <span className="text-lg">Request a Demo</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <button className="group px-10 py-5 bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white font-bold rounded-full hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    <span>Explore Products</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;