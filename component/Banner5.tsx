import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, Link2 } from 'lucide-react';

export default function YellowAIHero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brandLogos = [
    'Domino\'s', 'Flipkart', 'Airtel', 'Accenture', 'Sony', 
    'Hyundai', 'Emirates', 'HDFC', 'Tata', 'Mahindra',
    'Samsung', 'LG', 'Vodafone', 'ICICI', 'Axis'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Badge */}
        <div className="text-center mb-6 animate-fade-in">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-500/20 text-purple-200 border border-purple-400/30 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Enterprise-grade Agentic AI Platform
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 animate-slide-up">
          <span className="text-white">Smarter Interactions with</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 animate-gradient">
            AI Agents
          </span>
          <br />
          <span className="text-white">That Think, Act, and Resolve</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 text-center max-w-4xl mx-auto mb-8 animate-fade-in animation-delay-500">
          Transform CX & EX with Yellow.ai's Agentic AI platform to autonomously drive human-like conversations at scale
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in animation-delay-1000">
          <div className="flex items-center px-5 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
            <Zap className="w-5 h-5 text-yellow-400 mr-2" />
            <span className="text-white font-medium">15+ cutting-edge LLMs</span>
          </div>
          <div className="flex items-center px-5 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
            <Sparkles className="w-5 h-5 text-purple-400 mr-2" />
            <span className="text-white font-medium">Human-like conversations</span>
          </div>
          <div className="flex items-center px-5 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
            <Link2 className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-white font-medium">150+ integrations</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-16 animate-fade-in animation-delay-1500">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-bold text-lg rounded-full overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50">
            <span className="relative z-10">Book a Demo</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Trusted By Section */}
        <div className="animate-fade-in animation-delay-2000">
          <p className="text-center text-gray-400 text-sm mb-6 font-medium">
            Trusted by 1300+ global brands
          </p>
          
          {/* Scrolling Logos */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-infinite">
              {[...brandLogos, ...brandLogos].map((brand, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-8 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <span className="text-white font-semibold text-lg whitespace-nowrap">
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 animate-float">
          <div className="w-20 h-20 bg-purple-500/20 backdrop-blur-md rounded-2xl border border-purple-400/30 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-purple-400" />
          </div>
        </div>
        
        <div className="absolute top-1/3 right-10 animate-float animation-delay-1000">
          <div className="w-16 h-16 bg-yellow-500/20 backdrop-blur-md rounded-xl border border-yellow-400/30 flex items-center justify-center">
            <Zap className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-scroll-infinite {
          animation: scroll-infinite 30s linear infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out forwards;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
          opacity: 0;
        }
        
        .animation-delay-1500 {
          animation-delay: 1.5s;
          opacity: 0;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}