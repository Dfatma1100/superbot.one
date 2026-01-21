import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const IntegrationsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const integrations = [
    {
      name: 'ExtraEdge',
      logo: '/assets/Integration/extraaedgev1.webp'
    },
    {
      name: 'Freshsales',
      logo: '/assets/Integration/freshsales.webp'
    },
    {
      name: 'HubSpot',
      logo: '/assets/Integration/hubspot.webp'
    },
    {
      name: 'LeadSquared',
      logo: '/assets/Integration/leadsquared.webp'
    },
    {
      name: 'Meritto',
      logo: '/assets/Integration/meritto_v1.webp'
    },
    {
      name: 'Shopify',
      logo: '/assets/Integration/shopify.webp'
    },
    {
      name: 'Twilio',
      logo: '/assets/Integration/twilio.webp'
    },
    {
      name: 'Zapier',
      logo: '/assets/Integration/zapier-1.webp'
    },
    {
      name: 'Zoho',
      logo: '/assets/Integration/zoho.webp'
    }
  ];

  const itemsPerView = 5;
  const maxIndex = Math.max(0, integrations.length - itemsPerView);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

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

      {/* Wave Background - Same as Testimonial */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="#e0f2fe" fillOpacity="0.6" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        
        <svg className="absolute top-0 w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="#dbeafe" fillOpacity="0.5" d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,154.7C1248,139,1344,117,1392,106.7L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>

        {/* Floating particles */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full opacity-60" style={{ animation: 'float 6s ease-in-out infinite' }}></div>
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full opacity-40" style={{ backgroundColor: '#4a7fc4', animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-yellow-400 rounded-full opacity-50" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with animation */}
        <header className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Easy Plug and Play{' '}
            <span style={{ color: '#4a7fc4' }}>
              Integrations
            </span>
          </h1>
          <div className="w-24 h-1.5 mx-auto rounded-full mb-6 shimmer" style={{ backgroundColor: '#4a7fc4' }}></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Superbot supports easy integrations with all the leading{' '}
            <span className="font-semibold text-gray-800">CRMs, Payment Gateways, MarketPlaces, Telecom Providers</span>, etc, to enable businesses set up their{' '}
            <span className="font-semibold text-gray-800">virtual call centre</span> in the most seamless process as possible.
          </p>
        </header>

        {/* Carousel Container */}
        <div className="relative py-8">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-20 
bg-white text-gray-700 p-2 rounded-full shadow-md 
transition-all duration-300 border border-gray-200 
hover:scale-105 hover:rotate-6"

            aria-label="Previous integrations"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#4a7fc4';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderColor = '#4a7fc4';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#374151';
              e.currentTarget.style.borderColor = '#e5e7eb';
            }}
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-20 
bg-white text-gray-700 p-2 rounded-full shadow-md 
transition-all duration-300 border border-gray-200 
hover:scale-105 hover:rotate-6"
            aria-label="Next integrations"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#4a7fc4';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderColor = '#4a7fc4';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#374151';
              e.currentTarget.style.borderColor = '#e5e7eb';
            }}
          >
            <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
          </button>

          {/* Carousel Track */}
          <div className="overflow-hidden px-6">
            <div
              className="flex transition-transform duration-700 ease-in-out gap-10"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}
            >
              {integrations.map((integration, index) => (
                <div
                  key={index}
                  className="flex-shrink-0"
                  style={{ width: `calc(${100 / itemsPerView}% - 2.5rem)` }}
                >
                   <div className="relative"
                    // style={{ height: '220px' }}
                  >
                    {/* Shimmer effect on hover */}
                    <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Logo Image */}
                    <img
                      src={integration.logo}
                      alt={`${integration.name} integration`}
                      className="relative z-10 max-w-full max-h-full object-contain transition-all duration-500"
                      style={{
                        filter: 'grayscale(15%)',
                        maxHeight: '140px',
                        maxWidth: '100%'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'grayscale(0%)';
                        e.currentTarget.style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'grayscale(15%)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <nav className="flex justify-center gap-3 mt-12" aria-label="Integration carousel navigation">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className="transition-all duration-300 rounded-full hover:scale-125"
                style={{
                  width: index === currentIndex ? '3rem' : '0.75rem',
                  height: '0.75rem',
                  backgroundColor: index === currentIndex ? '#4a7fc4' : '#d1d5db'
                }}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : 'false'}
              />
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsCarousel;