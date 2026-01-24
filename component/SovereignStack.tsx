import React, { useState, useEffect } from 'react';
import { Mic, Radio, ShieldCheck } from 'lucide-react';

const SovereignStackSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const sovereignSteps = [
    {
      id: 1,
      icon: Mic,
      title: 'Proprietary ASR',
      subtitle: 'Built In-House',
      description: 'Tuned for background noise and low-bandwidth Indian telecom lines.',
      stats: '99.8% Accuracy',
      color: '#4591ce'
    },
    {
      id: 2,
      icon: Radio,
      title: 'In-House Telecom',
      subtitle: 'We Own The Pipes',
      description: 'Calls connect faster, clearer, and cheaper than any competitor.',
      stats: '50ms Latency',
      color: '#fdcb16'
    },
    {
      id: 3,
      icon: ShieldCheck,
      title: 'Data Sovereignty',
      subtitle: '100% Secure',
      description: 'Your data never leaves our secure ecosystem. Complete control.',
      stats: 'Zero Leaks',
      color: '#4591ce'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-12 px-4 overflow-hidden bg-white">
      {/* Enhanced Animated CSS */}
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(69, 145, 206, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(69, 145, 206, 0.6);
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

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .shimmer-blue {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(69, 145, 206, 0.1),
            transparent
          );
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }

        .shimmer-gold {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(253, 203, 22, 0.1),
            transparent
          );
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }

        .count-badge {
          position: absolute;
          top: 15px;
          right: 20px;
          height: 50px;
          width: 60px;
          text-align: center;
          color: transparent;
          -webkit-text-stroke: 2px #fdcb16;
          font-size: 52px;
          line-height: 50px;
          font-weight: 800;
          transition: all 500ms ease;
          z-index: 2;
        }

        .sovereign-card:hover .count-badge {
          color: #fdcb16;
          -webkit-text-stroke: 0px;
          transform: scale(1.1) rotate(5deg);
        }

        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #4591ce 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
          className="w-full h-full"
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header with Enhanced Animation */}
        <header className={`text-center mb-10 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-sky-50 rounded-full mb-6 border-2 border-blue-200 shadow-sm pulse-glow">
            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-bold text-gray-600 uppercase tracking-wider">
              The Sovereign Stack
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Owned Intelligence.
            <br />
            <span style={{ color: '#4591ce' }}>
              Not Rented.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            While competitors wrap generic APIs,{' '}
            <span className="font-bold text-gray-900">we forged our own.</span>
          </p>
        </header>

        {/* Sovereign Cards with Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {sovereignSteps.map((step, index) => (
            <article
              key={step.id}
              className={`sovereign-card relative ${
                isVisible 
                  ? index === 0 
                    ? 'animate-slideInLeft' 
                    : index === 2 
                      ? 'animate-slideInRight' 
                      : 'animate-fadeInUp' 
                  : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card */}
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer border-2 border-gray-100 overflow-hidden group h-full">
                {/* Count Badge */}
                <div className="count-badge">
                  0{index + 1}
                </div>

                {/* Gradient Corner Accent */}
                <div className="absolute top-0 left-0 w-28 h-28 overflow-hidden">
                  <div 
                    className="absolute -top-14 -left-14 w-36 h-36 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ backgroundColor: step.color }}
                  ></div>
                </div>

                {/* Shimmer effect on hover */}
                <div 
                  className={`absolute inset-0 ${step.color === '#4591ce' ? 'shimmer-blue' : 'shimmer-gold'} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                ></div>

                {/* Content */}
                <div className="relative z-10 p-6">
                  {/* Icon - Left Aligned */}
                  <div className="mb-5">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500"
                      style={{ 
                        backgroundColor: step.color
                      }}
                    >
                      <step.icon 
                        className={`w-7 h-7 ${step.color === '#fdcb16' ? 'text-black' : 'text-white'}`} 
                        strokeWidth={2} 
                      />
                    </div>
                  </div>

                  {/* Subtitle Badge - Left Aligned */}
                  <div className="mb-3">
                    <span 
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${step.color === '#fdcb16' ? 'text-black' : ''}`}
                      style={{
                        background: `${step.color}15`,
                        color: step.color === '#fdcb16' ? undefined : step.color
                      }}
                    >
                      {step.subtitle}
                    </span>
                  </div>

                  {/* Title - Left Aligned */}
                  <h2 
                    className="text-xl font-bold text-gray-900 mb-3 transition-colors duration-300"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = step.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#111827';
                    }}
                  >
                    {step.title}
                  </h2>

                  {/* Description - Left Aligned */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-5 group-hover:text-gray-800 transition-colors duration-300">
                    {step.description}
                  </p>

                  {/* Stats Badge - Left Aligned */}
                  <div className="mb-4">
                    <div 
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl font-bold text-sm ${step.color === '#fdcb16' ? 'text-black' : ''}`}
                      style={{
                        background: `${step.color}15`,
                        color: step.color === '#fdcb16' ? undefined : step.color,
                        boxShadow: `0 4px 15px ${step.color}20`
                      }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {step.stats}
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <div 
                    className="w-0 group-hover:w-full h-1 transition-all duration-500 rounded-full"
                    style={{ backgroundColor: step.color }}
                  ></div>
                </div>

                {/* Decorative Dots */}
                <div className="absolute bottom-4 right-4 flex gap-1 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step.color }}></div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step.color }}></div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step.color }}></div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Stats Panel with Animation */}
        <div className={`relative max-w-5xl mx-auto ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-10"></div>
          
          <div 
            className="relative backdrop-blur-xl rounded-2xl p-8 lg:p-10 border-2 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white bg-cover bg-center"
            style={{
              borderColor: '#4591ce',
              backgroundImage: "url('assets/background-img.jpg')"
            }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center group cursor-default">
                <div 
                  className="text-3xl md:text-4xl font-black mb-2 transition-all duration-300 group-hover:scale-110"
                  style={{ color: '#4591ce' }}
                >
                  100%
                </div>
                <div className="text-gray-700 text-xs font-semibold">Owned Stack</div>
              </div>
              
              <div className="text-center md:border-l-2 border-gray-300 group cursor-default">
                <div 
                  className="text-3xl md:text-4xl font-black mb-2 transition-all duration-300 group-hover:scale-110"
                  style={{ color: '#fdcb16' }}
                >
                  3x
                </div>
                <div className="text-gray-700 text-xs font-semibold">Faster Speed</div>
              </div>
              
              <div className="text-center border-t-2 md:border-t-0 md:border-l-2 border-gray-300 pt-6 md:pt-0 group cursor-default">
                <div 
                  className="text-3xl md:text-4xl font-black mb-2 transition-all duration-300 group-hover:scale-110"
                  style={{ color: '#4591ce' }}
                >
                  Zero
                </div>
                <div className="text-gray-700 text-xs font-semibold">Dependencies</div>
              </div>
              
              <div className="text-center border-t-2 md:border-t-0 md:border-l-2 border-gray-300 pt-6 md:pt-0 group cursor-default">
                <div 
                  className="text-3xl md:text-4xl font-black mb-2 transition-all duration-300 group-hover:scale-110"
                  style={{ color: '#fdcb16' }}
                >
                  ∞
                </div>
                <div className="text-gray-700 text-xs font-semibold">Scalability</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SovereignStackSection;