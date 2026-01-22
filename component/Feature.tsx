import React from 'react';
import { Languages, Zap, Clock, Database, CheckCircle, TrendingUp } from 'lucide-react';

const SuperbotFeatures = () => {
  const features = [
    {
      id: 1,
      icon: Languages,
      iconColor: '#4591ce',
      bgGradient: 'from-blue-50 to-cyan-50',
      title: 'The "Hinglish" Fluency',
      subtitle: 'True Multilingual Intelligence',
      description: 'Seamlessly blends Hindi + English with regional languages (Kannada, Tamil, Telugu, Marathi, Gujarati). Understands code-mixing naturally, just like your customers speak.',
      highlights: [
        '6 Indian Languages Supported',
        'Natural Code-Mixing',
        'Regional Context Aware'
      ]
    },
    {
      id: 2,
      icon: Zap,
      iconColor: '#fdcb16',
      bgGradient: 'from-amber-50 to-yellow-50',
      title: 'Sophisticated Function Calling',
      subtitle: 'The Real USP',
      description: 'Superbot doesn\'t just talk; it works. Performs real-time validations and integrations while conversing naturally with your customers.',
      highlights: [
        'Verifies DOB, Pincodes & IDs mid-call',
        'Instant CRM data push',
        'Real-time account fetching'
      ],
      badge: 'USP'
    },
    {
      id: 3,
      icon: Clock,
      iconColor: '#10b981',
      bgGradient: 'from-emerald-50 to-green-50',
      title: 'Human-Like Flow Control',
      subtitle: 'Smart Hold & Resume',
      description: 'When a user says "Wait, let me find my wallet," Superbot waits. It listens for the "Hello" hotword to resume naturally. No awkward timeouts.',
      highlights: [
        'Context-Aware Pausing',
        'Hotword Detection',
        'Zero Awkward Timeouts'
      ]
    }
  ];

  return (
     <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        {/* <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Superbot <span className="text-[#4591ce]">Key Features</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the next generation of AI voice assistants built for India
          </p>
        </div> */}

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <article
                key={feature.id}
                className="bg-white border-2 border-slate-200 rounded-2xl p-7 hover:shadow-2xl hover:border-[#4591ce] transition-all duration-300 group flex flex-col relative overflow-hidden"
              >
                {/* Background Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Content Container */}
                <div className="relative z-10">
                  {/* Icon & Badge Section */}
                  <div className="flex items-start justify-between mb-5">
                    <div 
                      className="h-14 w-14 flex items-center justify-center rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300"
                      style={{ backgroundColor: `${feature.iconColor}15` }}
                    >
                      <IconComponent 
                        size={28} 
                        style={{ color: feature.iconColor }}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    
                    {feature.badge && (
                      <span className="bg-gradient-to-r from-[#fdcb16] to-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  {/* Feature Number */}
                  <div className="text-[#4591ce] text-sm font-bold mb-2 flex items-center gap-2">
                    <div className="h-1 w-8 bg-[#4591ce] rounded-full" />
                    {/* FEATURE {feature.id} */}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm font-semibold text-[#4591ce] mb-4">
                    {feature.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Highlights Section */}
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle 
                          size={16} 
                          className="text-green-500 mt-0.5 flex-shrink-0" 
                        />
                        <span className="text-slate-700">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Action */}
                  {/* <div className="mt-6 pt-4 border-t border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-full bg-gradient-to-r from-[#4591ce] to-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                      Learn More
                      <TrendingUp size={16} />
                    </button>
                  </div> */}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        {/* <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#4591ce] rounded-full px-8 py-4 shadow-lg">
            <Database size={24} className="text-[#4591ce]" />
            <span className="text-slate-700 font-medium">
              Ready to transform your customer experience?
            </span>
            <button className="bg-[#fdcb16] text-slate-900 font-bold px-6 py-2 rounded-full hover:bg-amber-400 transition-colors duration-300">
              Get Started
            </button>
          </div>
        </div> */}
      </div>
  );
};

export default SuperbotFeatures;