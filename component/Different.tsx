import React, { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';

const ComparisonSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const superbotFeatures = [
    'Easy-to-Use DIY Platform',
    'Supports Real-Time Data Fulfillment',
    'Offers easy plug-and-play integrations',
    'Ready to Use Pre-Trained Agents',
    'Can go Live in less than 30 minutes.'
  ];

  const othersFeatures = [
    'No or Complicated DIY Platform',
    'No Real-Time Data Fulfillment Offered',
    'Offers Limited Integrations',
    'No Pre-Trained Agents Available',
    'Takes Weeks to go live'
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-50">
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
            transform: translateY(-20px);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .shimmer {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(74, 127, 196, 0.1),
            transparent
          );
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
      `}</style>

      {/* Wave Background */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="#e0f2fe" fillOpacity="0.6" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        
        <svg className="absolute top-0 w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="#dbeafe" fillOpacity="0.5" d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,154.7C1248,139,1344,117,1392,106.7L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>

        {/* Floating particles */}
        <div className="absolute top-20 left-10 w-2 h-2 rounded-full opacity-60" style={{ backgroundColor: '#4a7fc4', animation: 'float 6s ease-in-out infinite' }}></div>
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full opacity-50" style={{ backgroundColor: '#dcb116', animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-2 h-2 rounded-full opacity-60" style={{ backgroundColor: '#4a7fc4', animation: 'float 6s ease-in-out infinite', animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Makes{' '}
            <span style={{ color: '#4a7fc4' }}>Superbot</span>{' '}
            <span style={{ color: '#dcb116' }}>Different</span>?
          </h1>
          <div className="w-24 h-1.5 mx-auto rounded-full mb-6 shimmer" style={{ backgroundColor: '#4a7fc4' }}></div>
        </header>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {/* SuperBot Column */}
          <div className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 relative overflow-hidden group">
              {/* Shimmer effect */}
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Logo */}
              <div className="mb-8 relative z-10">
                <h2 className="text-3xl font-bold mb-2">
                  <span style={{ color: '#1a1a1a' }}>SUPER</span>
                  <span style={{ color: '#4a7fc4' }}>BOT</span>
                  <sup className="text-sm">®</sup>
                </h2>
              </div>

              {/* Features */}
              <div className="space-y-4 relative z-10">
                {superbotFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 group/item"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110" 
                        style={{ backgroundColor: '#4a7fc4' }}>
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base leading-relaxed group-hover/item:text-gray-900 transition-colors duration-300">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Illustration */}
          <div className={`hidden lg:flex justify-center items-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-24 h-24 rounded-full opacity-20" style={{ backgroundColor: '#4a7fc4', animation: 'float 4s ease-in-out infinite' }}></div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: '#dcb116', animation: 'float 5s ease-in-out infinite', animationDelay: '1s' }}></div>
              
              {/* Main illustration container */}
              <div className="relative bg-gradient-to-br from-blue-50 to-white rounded-full p-8 shadow-2xl">
                <svg viewBox="0 0 400 400" className="w-64 h-64" xmlns="http://www.w3.org/2000/svg">
                  {/* Person */}
                  <ellipse cx="200" cy="320" rx="60" ry="20" fill="#e0e7ff" opacity="0.5"/>
                  
                  {/* Body */}
                  <path d="M 160 180 Q 160 250 140 300 L 160 300 L 180 240 L 200 300 L 220 240 L 240 300 L 260 300 Q 240 250 240 180 Z" fill="#4a7fc4"/>
                  
                  {/* Head */}
                  <circle cx="200" cy="150" r="40" fill="#fcd6b8"/>
                  
                  {/* Hair */}
                  <path d="M 170 120 Q 160 110 160 140 L 160 180 Q 180 170 200 170 Q 220 170 240 180 L 240 140 Q 240 110 230 120 Q 220 100 200 100 Q 180 100 170 120" fill="#2d3748"/>
                  
                  {/* Eyes */}
                  <circle cx="185" cy="150" r="4" fill="#2d3748"/>
                  <circle cx="215" cy="150" r="4" fill="#2d3748"/>
                  
                  {/* Smile */}
                  <path d="M 185 165 Q 200 175 215 165" stroke="#2d3748" strokeWidth="2" fill="none"/>
                  
                  {/* Arms */}
                  <path d="M 140 200 Q 120 220 100 240" stroke="#fcd6b8" strokeWidth="12" fill="none" strokeLinecap="round"/>
                  <path d="M 260 200 Q 280 220 300 240" stroke="#fcd6b8" strokeWidth="12" fill="none" strokeLinecap="round"/>
                  
                  {/* YES checkmark (left) */}
                  <circle cx="80" cy="120" r="35" fill="white" stroke="#4a7fc4" strokeWidth="3"/>
                  <text x="80" y="135" textAnchor="middle" fill="#4a7fc4" fontSize="24" fontWeight="bold">✓</text>
                  
                  {/* NO cross (right) */}
                  <circle cx="320" cy="120" r="35" fill="white" stroke="#dc2626" strokeWidth="3"/>
                  <text x="320" y="135" textAnchor="middle" fill="#dc2626" fontSize="28" fontWeight="bold">✗</text>
                  
                  {/* Question mark (top) */}
                  <circle cx="200" cy="50" r="30" fill="white" stroke="#dcb116" strokeWidth="3"/>
                  <text x="200" y="68" textAnchor="middle" fill="#dcb116" fontSize="32" fontWeight="bold">?</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Others Column */}
          <div className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 border-2 border-gray-100">
              {/* Logo */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-700 mb-2">
                  Other<span style={{ color: '#4a7fc4' }}>s</span>
                </h2>
              </div>

              {/* Features */}
              <div className="space-y-4">
                {othersFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 group/item"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110">
                        <X className="w-4 h-4 text-red-500" strokeWidth={3} />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed group-hover/item:text-gray-700 transition-colors duration-300">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Illustration */}
        <div className="lg:hidden mt-12 flex justify-center">
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-6 shadow-xl">
              <svg viewBox="0 0 400 400" className="w-48 h-48" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="200" cy="320" rx="60" ry="20" fill="#e0e7ff" opacity="0.5"/>
                <path d="M 160 180 Q 160 250 140 300 L 160 300 L 180 240 L 200 300 L 220 240 L 240 300 L 260 300 Q 240 250 240 180 Z" fill="#4a7fc4"/>
                <circle cx="200" cy="150" r="40" fill="#fcd6b8"/>
                <path d="M 170 120 Q 160 110 160 140 L 160 180 Q 180 170 200 170 Q 220 170 240 180 L 240 140 Q 240 110 230 120 Q 220 100 200 100 Q 180 100 170 120" fill="#2d3748"/>
                <circle cx="185" cy="150" r="4" fill="#2d3748"/>
                <circle cx="215" cy="150" r="4" fill="#2d3748"/>
                <path d="M 185 165 Q 200 175 215 165" stroke="#2d3748" strokeWidth="2" fill="none"/>
                <path d="M 140 200 Q 120 220 100 240" stroke="#fcd6b8" strokeWidth="12" fill="none" strokeLinecap="round"/>
                <path d="M 260 200 Q 280 220 300 240" stroke="#fcd6b8" strokeWidth="12" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;