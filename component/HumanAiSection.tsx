import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Filter } from 'lucide-react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'wistia-player': any;
    }
  }
}

const HumanAiSection = () => {
  useEffect(() => {
    const script1 = document.createElement("script");
    script1.src = "https://fast.wistia.com/player.js";
    script1.async = true;
    const script2 = document.createElement("script");
    script2.src = "https://fast.wistia.com/embed/28yviliyp7.js";
    script2.async = true;
    script2.type = "module";
    document.body.appendChild(script1);
    document.body.appendChild(script2);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Purple Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br"></div>
      
      {/* Animated Background Blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Create Frictionless Digital Journeys
            <span className="block text-[#4591ce] mt-2">with Voice AI</span>
          </h2>
          <p className="text-lg text-gray-600">
            Resolve queries instantly across website & apps with{" "}
            <strong>India's most human-sounding Voice AI.</strong>
          </p>
        </div>

        {/* Main Content Area */}
        <div className="relative min-h-[600px] flex items-center justify-center">
          
          {/* Central Browser Mockup */}
          <div className="relative z-10 w-full max-w-3xl">
            {/* Browser Window */}
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Browser Chrome */}
              <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 mx-4 bg-gray-700 rounded px-3 py-1 text-xs text-gray-400">
                  superbot.ai/demo
                </div>
              </div>
              
              {/* Browser Content - Wistia Video */}
              <div className="bg-black aspect-video">
                <style>{`
                  wistia-player:not(:defined) {
                    background: center / cover no-repeat
                      url('https://fast.wistia.com/embed/medias/28yviliyp7/swatch');
                    display: block;
                    padding-top: 56.25%;
                  }
                `}</style>
                <wistia-player
                  media-id="28yviliyp7"
                  aspect="1.7777777777777777"
                ></wistia-player>
              </div>
            </div>
          </div>

          {/* Floating Benefit Cards */}
          
          {/* Card 1 - Top Left */}
          <div className="absolute left-0 top-12 md:top-20 w-72 md:w-80 z-20 animate-float">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#fdcb16] to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-base leading-snug">
                    Humanlike support that elevates trust & satisfaction
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Top Right */}
          <div className="absolute right-0 top-8 md:top-16 w-72 md:w-80 z-20 animate-float animation-delay-1000">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#4591ce] to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-base leading-snug">
                    Accelerates decisions & boosts journey completion
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 - Bottom Right */}
          <div className="absolute right-0 bottom-12 md:bottom-20 w-72 md:w-80 z-20 animate-float animation-delay-2000">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#fdcb16] from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Filter className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-base leading-snug">
                    Higher-quality conversions at a lower cost
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="/in-app-voice-ai-assistant"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#fdcb16] text-black font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Explore Now
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -30px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(30px, 10px) scale(1.05);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-blob {
          animation: blob 20s infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default HumanAiSection;