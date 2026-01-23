import React, { useState, useEffect } from 'react';
import { MessageSquare, Clock, Languages, Users, Phone, BarChart3, Shield, Zap } from 'lucide-react';

const ConversationsAtScaleSection = () => {
  const [count, setCount] = useState(0);
  const targetCount = 798330;
 const BRAND_COLOR = '#4591ce';

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetCount / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'Conversations/Day', value: '7,98,050+', icon: MessageSquare },
    { label: 'Response Time', value: '<2 sec', icon: Clock },
    { label: 'Languages Supported', value: '12+', icon: Languages },
    { label: 'Active Users', value: '1M+', icon: Users }
  ];

  const features = [
    {
      title: 'Multi-Channel Support',
      description: 'Seamlessly handle calls across phone, WhatsApp, and web',
      icon: Phone
    },
    {
      title: 'Real-Time Analytics',
      description: 'Track performance metrics and optimize conversations',
      icon: BarChart3
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance ready',
      icon: Shield
    },
    {
      title: 'Instant Scaling',
      description: 'Handle 10,000+ simultaneous calls effortlessly',
      icon: Zap
    }
  ];

  return (
    <>
      {/* Animated CSS */}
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

        @keyframes countUp {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-countUp {
          animation: countUp 1s ease-out forwards;
        }
      `}</style>

      {/* Main Section with Background Image */}
      <section 
        className="relative py-32 px-4 overflow-hidden bg-white bg-cover bg-center"
        style={{
          backgroundImage: "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')"
        }}
      >
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-white/40"></div>

        {/* Content */}
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Counter - Blue & Gold Gradient */}
          <div 
            className="animate-countUp text-6xl md:text-8xl font-black mb-6"
            style={{
              background: 'linear-gradient(135deg, #4591ce 0%, #4591ce 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {count.toLocaleString('en-IN')}
          </div>

          {/* Headline */}
          <p className="text-3xl md:text-3xl font-bold text-black-600 mb-4 animate-fadeInUp">
            Conversations. Every Day. At Scale.
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {metrics.map((metric, idx) => {
              const Icon = metric.icon;
              const isBlue = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl animate-fadeInUp border-2"
                  style={{ 
                    animationDelay: `${idx * 0.1}s`,
                    borderColor: isBlue ? '#4591ce30' : '#fdcb1630'
                  }}
                >
                  <div 
                    className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${isBlue ? '#4591ce' : '#fdcb16'} 0%, ${isBlue ? '#3b82f6' : '#f59e0b'} 100%)`
                    }}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div 
                    className="text-3xl font-black mb-2"
                    style={{ color: isBlue ? '#4591ce' : '#fdcb16' }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-gray-600">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Conversation Indicators */}
          {/* <div className="mt-20 flex flex-wrap justify-center gap-4">
            {[
              { name: 'Raipur', type: 'Business Loans', lang: 'Hindi', time: '2h 23m ago', color: '#4591ce' },
              { name: 'Chennai', type: 'Loan Qualification', lang: 'Tamil', time: '2h 12m ago', color: '#fdcb16' },
              { name: 'Thrissur', type: 'Feedback', lang: 'English', time: '2h 09m ago', color: '#4591ce' },
              { name: 'Gurugram', type: 'Business Loans', lang: 'Hinglish', time: '47m ago', color: '#fdcb16' },
              { name: 'Delhi', type: 'Business', lang: 'Hindi', time: '27m ago', color: '#4591ce' }
            ].map((conv, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-md hover:shadow-lg transition-all animate-fadeInUp hover:scale-105"
                style={{ animationDelay: `${0.8 + idx * 0.1}s` }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md"
                  style={{ backgroundColor: conv.color }}
                >
                  {conv.name.substring(0, 2)}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-gray-900">
                    {conv.name} | {conv.type} | {conv.lang}
                  </div>
                  <div className="text-xs text-gray-600">
                    {conv.time} • Sale completed
                  </div>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Create Frictionless Digital Journeys<br />
              <span style={{ color: BRAND_COLOR }}>with Voice AI</span>
            </h2>
            <p className="text-xl text-gray-600">
              Transform customer experience across every touchpoint
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isBlue = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  className="group bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 shadow-lg"
                  style={{ 
                    borderColor: isBlue ? '#4591ce30' : '#fdcb1630'
                  }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${isBlue ? '#4591ce' : '#fdcb16'} 0%, ${isBlue ? '#3b82f6' : '#f59e0b'} 100%)`
                    }}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                  <h3 
                    className="text-xl font-black mb-3"
                    style={{ color: isBlue ? '#4591ce' : '#fdcb16' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default ConversationsAtScaleSection;