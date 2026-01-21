// components/HeroSection.tsx
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaRocket, FaPhone, FaChartLine, FaCheckCircle, FaStar } from 'react-icons/fa';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://uploads.superbot.one/site-static/files/shares/banner-bg.jpg)'
        }}
      ></div>
      
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-900/70 to-slate-800/80"></div>
      
      {/* Blue Tint Overlay for brand color */}
      <div className="absolute inset-0 bg-[#568fce]/10"></div>
      
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl animate-mesh-1"
          style={{
            background: `radial-gradient(circle, #568fce 0%, transparent 70%)`,
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
        ></div>
        <div 
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl animate-mesh-2"
          style={{
            background: `radial-gradient(circle, #fdcb16 0%, transparent 70%)`,
            transform: `translate(-${mousePosition.x}px, -${mousePosition.y}px)`
          }}
        ></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl animate-mesh-3"
          style={{
            background: `radial-gradient(circle, #568fce 0%, transparent 70%)`
          }}
        ></div>
      </div>

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-grid-glow opacity-20"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className={`text-white space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Trending Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#568fce]/20 to-[#fdcb16]/20 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10 shadow-lg hover:scale-105 transition-transform">
              <div className="flex items-center gap-1">
                <FaStar className="text-[#fdcb16] text-xs animate-pulse" />
                <FaStar className="text-[#fdcb16] text-xs animate-pulse" style={{animationDelay: '0.2s'}} />
                <FaStar className="text-[#fdcb16] text-xs animate-pulse" style={{animationDelay: '0.4s'}} />
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                #1 AI Voice Platform 2025
              </span>
            </div>

            {/* Main Heading with Gradient Text */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black leading-[1.1] mb-4">
                <span className="inline-block animate-slide-up">Drive your</span>
                <br />
                <span className="inline-block animate-slide-up" style={{animationDelay: '0.1s'}}>
                  <span className="bg-gradient-to-r from-[#568fce] via-[#6ea5e0] to-[#568fce] bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">
                    Business
                  </span>
                </span>{' '}
                <span className="inline-block animate-slide-up" style={{animationDelay: '0.2s'}}>Growth</span>
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-300 animate-slide-up" style={{animationDelay: '0.3s'}}>
                with{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#fdcb16] to-[#ffd700] bg-clip-text text-transparent">
                    AI Voice Agents
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-3 bg-[#fdcb16]/30 blur-md"></span>
                </span>
              </h2>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 animate-fade-in" style={{animationDelay: '0.4s'}}>
              {['24/7 Available', 'Zero Wait Time', '10K+ Concurrent Calls', 'ISO Certified'].map((feature, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:bg-white/10 transition-all hover:scale-105"
                >
                  <FaCheckCircle className="text-[#fdcb16] text-sm" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p className="text-xl text-slate-300 leading-relaxed max-w-xl animate-fade-in" style={{animationDelay: '0.5s'}}>
              Transform customer communication with next-gen AI calling solutions. 
              <span className="text-white font-semibold"> Reduce AHT by 40%</span>, handle unlimited concurrent calls, 
              and deliver exceptional CX at zero infrastructure cost.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <Link 
                href="/demo" 
                className="group relative px-8 py-5 bg-gradient-to-r from-[#fdcb16] to-[#ffd700] text-slate-900 font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#fdcb16]/50"
              >
                <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                  <FaRocket className="group-hover:rotate-12 transition-transform" />
                  Get Free Demo Now
                </span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Link>
              
              <Link 
                href="/contact" 
                className="group px-8 py-5 bg-white/5 backdrop-blur-md text-white font-bold rounded-2xl border-2 border-white/20 transition-all duration-300 hover:bg-white/10 hover:scale-105 hover:border-[#568fce] flex items-center justify-center gap-3 text-lg"
              >
                <FaPhone className="group-hover:rotate-12 transition-transform" />
                Talk to Expert
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-4 animate-fade-in" style={{animationDelay: '0.7s'}}>
              <div className="flex -space-x-3">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-[#568fce] to-[#4a7fc4] border-2 border-slate-900 flex items-center justify-center text-white font-bold shadow-lg">
                    {i === 5 ? '5+' : ''}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-2xl font-bold text-white">150+ Organisations</div>
                <div className="text-sm text-slate-400">Trust SuperBot Daily</div>
              </div>
            </div>
          </div>

          {/* Right Side - 3D Phone Mockup */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            
            <div className="relative perspective-1000">
              {/* Main Device */}
              <div className="relative mx-auto w-[320px] sm:w-[360px] transform-gpu animate-float-3d" 
                   style={{transformStyle: 'preserve-3d'}}>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#568fce] to-[#fdcb16] rounded-[3rem] blur-3xl opacity-40 animate-pulse-glow"></div>
                
                {/* Phone Frame */}
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] p-2 shadow-2xl border border-white/10">
                  <div className="bg-slate-950 rounded-[2.5rem] overflow-hidden">
                    
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-3 bg-slate-900/50 backdrop-blur-sm">
                      <span className="text-xs text-white/60">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                        <div className="w-4 h-4 bg-white/40 rounded-full"></div>
                        <div className="w-4 h-4 bg-white/60 rounded-full"></div>
                        <div className="w-4 h-4 bg-white/80 rounded-full"></div>
                      </div>
                    </div>

                    {/* App Content */}
                    <div className="p-6 space-y-6 h-[600px] bg-gradient-to-b from-slate-900 to-slate-950">
                      
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold text-lg">SuperBot AI</h3>
                          <p className="text-green-400 text-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Online • Ready to help
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#568fce] to-[#4a7fc4] flex items-center justify-center shadow-lg animate-bounce-slow">
                          <span className="text-2xl"><img src ="/assets/mascot.png" /></span>
                        </div>
                      </div>

                      {/* Stats Cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gradient-to-br from-[#568fce]/20 to-[#568fce]/5 backdrop-blur-md rounded-2xl p-4 border border-[#568fce]/20">
                          <div className="text-3xl font-bold text-white">10K+</div>
                          <div className="text-xs text-slate-400">Active Calls</div>
                        </div>
                        <div className="bg-gradient-to-br from-[#fdcb16]/20 to-[#fdcb16]/5 backdrop-blur-md rounded-2xl p-4 border border-[#fdcb16]/20">
                          <div className="text-3xl font-bold text-white">0 sec</div>
                          <div className="text-xs text-slate-400">Wait Time</div>
                        </div>
                      </div>

                      {/* Live Chat Demo */}
                      <div className="space-y-3">
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl rounded-tl-sm p-4 border border-white/5 animate-message-in">
                          <p className="text-sm text-white">👋 Hello! How can I assist you today?</p>
                        </div>
                        <div className="bg-gradient-to-r from-[#568fce] to-[#4a7fc4] rounded-2xl rounded-tr-sm p-4 ml-auto max-w-[80%] shadow-lg animate-message-in-delayed">
                          <p className="text-sm text-white">I need help with appointment booking</p>
                        </div>
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl rounded-tl-sm p-4 border border-white/5 animate-message-in-more">
                          <p className="text-sm text-white">✅ Perfect! I can help you schedule that right away...</p>
                        </div>
                      </div>

                      {/* Voice Wave Animation */}
                      <div className="flex justify-center items-end gap-1.5 h-16">
                        {[...Array(12)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 bg-gradient-to-t from-[#568fce] to-[#fdcb16] rounded-full animate-sound-wave"
                            style={{
                              animationDelay: `${i * 0.1}s`,
                              height: `${20 + (i % 3) * 10}px`
                            }}
                          ></div>
                        ))}
                      </div>

                      {/* Quick Actions */}
                      <div className="flex gap-2 justify-center">
                        <button className="flex-1 py-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-all">
                          📞 Call
                        </button>
                        <button className="flex-1 py-3 bg-gradient-to-r from-[#568fce] to-[#4a7fc4] rounded-xl text-white text-sm font-medium shadow-lg hover:shadow-xl transition-all">
                          💬 Chat
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-8 -left-8 w-20 h-20 bg-gradient-to-br from-[#fdcb16] to-[#ffd700] rounded-2xl shadow-2xl flex items-center justify-center animate-float-icon transform rotate-12">
                <FaChartLine className="text-white text-3xl" />
              </div>
              
              <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-gradient-to-br from-[#568fce] to-[#4a7fc4] rounded-2xl shadow-2xl flex items-center justify-center animate-float-icon-delayed transform -rotate-12">
                <FaPhone className="text-white text-3xl" />
              </div>

              {/* Achievement Badge */}
              <div className="absolute top-0 -right-12 bg-white rounded-2xl p-4 shadow-2xl animate-bounce-in hidden xl:block">
                <div className="text-center">
                  <div className="text-3xl mb-1">🏆</div>
                  <div className="text-xs font-bold text-slate-900">20M+</div>
                  <div className="text-[10px] text-slate-600">Conversations</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Custom Advanced Animations */}
      <style jsx>{`
        @keyframes mesh-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -50px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
        }
        
        @keyframes mesh-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 40px) scale(1.05); }
          66% { transform: translate(40px, -40px) scale(0.95); }
        }
        
        @keyframes mesh-3 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.2); }
        }
        
        @keyframes particle {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) scale(1); opacity: 0; }
        }
        
        @keyframes float-3d {
          0%, 100% { transform: translateY(0) rotateY(0deg); }
          50% { transform: translateY(-20px) rotateY(5deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes message-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes sound-wave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
        
        @keyframes float-icon {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(18deg); }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .animate-mesh-1 { animation: mesh-1 20s ease-in-out infinite; }
        .animate-mesh-2 { animation: mesh-2 18s ease-in-out infinite; }
        .animate-mesh-3 { animation: mesh-3 15s ease-in-out infinite; }
        .animate-particle { animation: particle linear infinite; }
        .animate-float-3d { animation: float-3d 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 4s ease-in-out infinite; }
        .animate-gradient-x { animation: gradient-x 3s linear infinite; }
        .animate-slide-up { animation: slide-up 0.8s ease-out backwards; }
        .animate-fade-in { animation: fade-in 1s ease-out backwards; }
        .animate-message-in { animation: message-in 0.5s ease-out; }
        .animate-message-in-delayed { animation: message-in 0.5s ease-out 0.5s backwards; }
        .animate-message-in-more { animation: message-in 0.5s ease-out 1s backwards; }
        .animate-sound-wave { animation: sound-wave 1.2s ease-in-out infinite; }
        .animate-float-icon { animation: float-icon 4s ease-in-out infinite; }
        .animate-float-icon-delayed { animation: float-icon 4s ease-in-out infinite 1s; }
        .animate-bounce-in { animation: bounce-in 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) 1.5s backwards; }
        
        .perspective-1000 { perspective: 1000px; }
        
        .bg-grid-glow {
          background-image: 
            linear-gradient(rgba(86, 143, 206, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(86, 143, 206, 0.1) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: grid-flow 20s linear infinite;
        }
        
        @keyframes grid-flow {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;