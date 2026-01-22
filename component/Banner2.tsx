import React, { useState, useEffect } from 'react';
import { Play, Volume2, Sparkles, ChevronRight, Star } from 'lucide-react';

const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Replace this with your actual video URL
  const videoUrl = "YOUR_VIDEO_URL_HERE.mp4";

  useEffect(() => {
    // Trigger animation on mount
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#4591ce] via-[#1e3a5f] to-[#0a1628]">
        
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'url(https://interface.ai/wp-content/uploads/2025/05/HERO-BG.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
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

                {/* Video Player Section */}
                <div 
                  className={`max-w-4xl mx-auto mb-12 transition-all duration-1000 delay-700 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-xl bg-white/5">
                    
                    {/* Video Player */}
                    <div className="relative aspect-video">
                      <video
                        className="w-full h-full object-cover"
                        controls
                        poster="https://6939121.fs1.hubspotusercontent-na1.net/hub/6939121/hubfs/custom-video-thumbnails/skit_2-1-thumb.jpeg"
                        preload="metadata"
                      >
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>

                      {/* Custom Play Button Overlay (optional) */}
                      {!isPlaying && (
                        <div 
                          className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer group"
                          onClick={() => setIsPlaying(true)}
                        >
                          <div className="relative">
                            <div className="absolute inset-0 bg-[#fdcb16] rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                            <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#fdcb16] to-[#fdb916] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                              <Play className="w-10 h-10 text-gray-900 ml-1" fill="#0a1628" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Video Caption */}
                   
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

      {/* Bottom CTA Section */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto relative -mt-20">
            <div 
              className="backdrop-blur-xl rounded-3xl p-6 lg:p-8 border border-gray-200 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-white bg-cover bg-center"
              style={{
                backgroundImage: "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')"
              }}
            >
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div className="relative flex-shrink-0">
                    <img
                      src="https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/request-demo.webp"
                      alt="Superbot AI"
                      className="w-24 h-24 object-contain"
                    />
                    <div className="absolute -top-2 -right-2 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg bg-[#fdcb16] text-black animate-bounce">
                      Hi there!
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="text-sm font-semibold mb-1 text-gray-600">
                      Not All AI is Equal
                    </div>
                    <h3 className="text-xl lg:text-2xl font-black text-[#4591ce]">
                      Drive your Business & Boost Customer Experience with next-gen AI!
                    </h3>
                  </div>
                </div>

                <button className="px-8 py-4 rounded-full font-bold text-gray-900 bg-[#fdcb16] shadow-lg hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap">
                  Explore Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;