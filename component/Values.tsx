import React, { useState, useEffect } from 'react';
import { Lightbulb, TrendingUp, Hexagon } from 'lucide-react';

const OurValuesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const values = [
    {
      id: 1,
      icon: Lightbulb,
      title: 'Ensure Impactful Innovations',
      description: 'An unwavering commitment to drive maximum customer satisfaction, infused with integrity and passion.',
      color: '#4a7fc4'
    },
    {
      id: 2,
      icon: TrendingUp,
      title: 'Focus On Self-Development',
      description: 'Training and mentorship programs, interactive sessions and community meetups to drive personal growth.',
      color: '#dcb116'
    },
    {
      id: 3,
      icon: Hexagon,
      title: 'Integrate Work-Life Balance',
      description: 'Latest infrastructure and flexible working hours along with many other privileges that inculcate healthy lifestyle choices.',
      color: '#4a7fc4'
    }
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

        .shimmer-blue {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(74, 127, 196, 0.1),
            transparent
          );
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }

        .shimmer-gold {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(220, 177, 22, 0.1),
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

        {/* Floating particles - Blue and Gold */}
        <div className="absolute top-20 left-10 w-2 h-2 rounded-full opacity-60" style={{ backgroundColor: '#4a7fc4', animation: 'float 6s ease-in-out infinite' }}></div>
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full opacity-50" style={{ backgroundColor: '#dcb116', animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-2 h-2 rounded-full opacity-60" style={{ backgroundColor: '#4a7fc4', animation: 'float 6s ease-in-out infinite', animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full opacity-40" style={{ backgroundColor: '#dcb116', animation: 'float 6s ease-in-out infinite', animationDelay: '0.5s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our{' '}
            <span style={{ color: '#4a7fc4' }}>
              Value
            </span>
          </h1>
          <div className="w-24 h-1.5 mx-auto rounded-full mb-6 shimmer-blue" style={{ backgroundColor: '#4a7fc4' }}></div>
        </header>

        {/* Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <article
              key={value.id}
              className={`relative ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card */}
              <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer border-2 border-gray-100 overflow-hidden group h-full">
                {/* Gradient Corner Accent */}
                <div className="absolute top-0 left-0 w-28 h-28 overflow-hidden">
                  <div 
                    className="absolute -top-14 -left-14 w-36 h-36 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ backgroundColor: value.color }}
                  ></div>
                </div>

                {/* Shimmer effect on hover */}
                <div 
                  className={`absolute inset-0 ${value.color === '#4a7fc4' ? 'shimmer-blue' : 'shimmer-gold'} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                ></div>

                {/* Content */}
                <div className="relative z-10 p-8">
                  {/* Icon */}
                  <div className="mb-6">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundColor: value.color }}
                    >
                      <value.icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Title */}
                  <h2 
                    className="text-xl font-bold text-gray-900 mb-4 transition-colors duration-300"
                    style={{
                      color: 'inherit'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = value.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#111827';
                    }}
                  >
                    {value.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                    {value.description}
                  </p>

                  {/* Bottom Accent Line */}
                  <div 
                    className="mt-6 w-0 group-hover:w-full h-1 transition-all duration-500 rounded-full"
                    style={{ backgroundColor: value.color }}
                  ></div>
                </div>

                {/* Decorative Dots */}
                <div className="absolute bottom-4 right-4 flex gap-1 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: value.color }}></div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: value.color }}></div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: value.color }}></div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Stats */}
        {/* <div className={`mt-20 text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <p className="text-lg text-gray-600 mb-8">
            Our values drive everything we do, ensuring excellence in every interaction
          </p>
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center group cursor-pointer">
              <h3 className="text-4xl font-bold mb-2 transition-transform duration-300 group-hover:scale-110" style={{ color: '#4a7fc4' }}>10+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center group cursor-pointer">
              <h3 className="text-4xl font-bold mb-2 transition-transform duration-300 group-hover:scale-110" style={{ color: '#dcb116' }}>500+</h3>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div className="text-center group cursor-pointer">
              <h3 className="text-4xl font-bold mb-2 transition-transform duration-300 group-hover:scale-110" style={{ color: '#4a7fc4' }}>100%</h3>
              <p className="text-gray-600">Commitment</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default OurValuesSection;