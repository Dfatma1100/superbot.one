import React, { useState, useEffect } from 'react';
import { Phone, Headphones, MessageSquare } from 'lucide-react';

const TrinityProductSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const products = [
    {
      id: 1,
      icon: Phone,
      title: 'Telephonic Agent',
      heading: 'Your Best Tele-Caller is Artificial.',
      tagline: 'Inbound. Outbound. Zero Downtime.',
      color: '#1f2937',
      lightColor: '#f3f4f6',
      gradient: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)'
    },
    {
      id: 2,
      icon: Headphones,
      title: 'Voice Assistant',
      heading: 'The Concierge for Your Website.',
      tagline: 'Don\'t just browse. Command.',
      color: '#4591ce',
      lightColor: '#dbeafe',
      gradient: 'linear-gradient(135deg, #4591ce 0%, #3b82f6 100%)'
    },
    {
      id: 3,
      icon: MessageSquare,
      title: 'Chatbot',
      heading: 'The Omnichannel Connector.',
      tagline: 'Web & WhatsApp. Synced perfectly.',
      color: '#fdcb16',
      lightColor: '#fef3c7',
      gradient: 'linear-gradient(135deg, #fdcb16 0%, #f59e0b 100%)'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-20 px-4 overflow-hidden bg-white">
      {/* Animated CSS */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .shimmer-effect {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #4591ce 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
          className="w-full h-full"
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
            The "Trinity"
            <br />
            <span style={{ color: '#4591ce' }}>Product Overview</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-yellow-500 rounded-full mx-auto mt-6"></div>
        </header>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <article
              key={product.id}
              className={`trinity-card relative ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {/* Card */}
              <div 
                className="relative rounded-3xl p-8 text-white overflow-hidden group cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                style={{ 
                  background: product.gradient,
                  boxShadow: `0 10px 40px ${product.color}30`
                }}
              >
                {/* Shimmer Effect on Hover */}
                <div className="shimmer-effect absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                {/* Decorative Corner Circle */}
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 bg-white group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10">
                  {/* Icon Container */}
                  <div className="mb-6 float-animation">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                      <product.icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Product Title */}
                  <div className="mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-2">
                      {product.title}
                    </h3>
                  </div>

                  {/* Main Heading */}
                  <div className="mb-8">
                    <p className="text-2xl md:text-3xl font-black leading-tight group-hover:scale-105 transition-transform duration-300">
                      {product.heading}
                    </p>
                  </div>

                  {/* Tagline */}
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-lg font-semibold text-white/90">
                      {product.tagline}
                    </p>
                  </div>
                </div>

                {/* Bottom Decorative Dots */}
                <div className="absolute bottom-4 right-4 flex gap-1 opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>

                {/* Hover Glow Effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl blur-xl"
                  style={{ background: 'white' }}
                ></div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-100 to-blue-50 rounded-full border-2 border-gray-200 shadow-sm">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-white"></div>
            </div>
            <span className="text-sm font-bold text-gray-700">
              3 Products. Infinite Possibilities.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrinityProductSection;