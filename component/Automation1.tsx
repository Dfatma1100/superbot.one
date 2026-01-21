import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Zap, ArrowRight } from 'lucide-react';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const BRAND_COLOR = '#4a7fc4';
  const ACCENT_COLOR = '#d4af37';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Phone className="w-12 h-12" />,
      title: "Automated Calling",
      description: "Streamline your outreach with intelligent automation",
      gradient: "from-blue-100 to-blue-200",
      iconBg: "bg-blue-400"
    },
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: "Smart Engagement",
      description: "Connect with customers through AI-powered conversations",
      gradient: "from-purple-100 to-pink-100",
      iconBg: "bg-gradient-to-br from-purple-400 to-pink-400"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Real-time Connect",
      description: "Instant connections that drive results",
      gradient: "from-yellow-100 to-orange-100",
      iconBg: "bg-gradient-to-br from-yellow-400 to-orange-400"
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

        .card-hover:hover {
          transform: translateY(-8px);
        }
      `}</style>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full" style={{ backgroundColor: BRAND_COLOR }}></div>
        <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className={`${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border-2" style={{ borderColor: BRAND_COLOR }}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: BRAND_COLOR }}></div>
                <span className="text-sm font-semibold" style={{ color: BRAND_COLOR }}>
                  Next-Gen Communication
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Embrace the future of{' '}
                <span style={{ color: BRAND_COLOR }}>communication</span>
              </h2>

              {/* Description */}
              <p className="text-xl text-gray-600 leading-relaxed">
                Leverage <span className="font-semibold" style={{ color: BRAND_COLOR }}>calling automation</span> to redefine how you{' '}
                <span className="font-semibold" style={{ color: ACCENT_COLOR }}>engage with your customers.</span>
              </p>

              {/* CTA Button */}
              <div className="pt-6">
                <button 
                  className="group px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-3"
                  style={{ backgroundColor: BRAND_COLOR }}
                >
                  Get Started Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Cards - Vertical Stack */}
          <div className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className={`card-hover bg-gradient-to-br ${feature.gradient} rounded-3xl shadow-xl transition-all duration-300 overflow-hidden`}
                  style={{ 
                    animationDelay: `${idx * 0.2}s`,
                    opacity: isVisible ? 1 : 0,
                    animation: isVisible ? `fadeInUp 0.8s ease-out ${idx * 0.2}s forwards` : 'none'
                  }}
                >
                  <div className="p-8 flex items-center gap-6">
                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-2xl ${feature.iconBg} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                    
                    {/* Text Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Stats Bar */}
        <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          {[
            { value: '1M+', label: 'Calls Per Day' },
            { value: '24/7', label: 'Availability' },
            { value: '95%', label: 'Success Rate' }
          ].map((stat, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-4xl font-bold mb-2" style={{ color: BRAND_COLOR }}>
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;