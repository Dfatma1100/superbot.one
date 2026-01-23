import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Play, Star } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const BRAND_COLOR = '#4a7fc4';
  const GOLD_COLOR = '#d4af37';

  const testimonials = [
    {
      id: 1,
      name: 'Vikas Bajaj',
      position: 'Admission Coordinator',
      company: 'SRM University Sonepat, Haryana',
      image: '/assets/Testiomonail/Vikas.webp',
      quote: "SRM University's admissions team faced limited staffing while managing large volumes of applications and inquiries, along with the goal of improving student diversity. Superbot helped bridge this gap by streamlining communication and supporting broader applicant engagement.",
      hasVideo: false
    },
    {
      id: 2,
      name: 'Dr. Lokesh Sharma',
      position: 'Deputy Director - Admissions',
      company: 'Manipal University, Jaipur',
      image: '/assets/Testiomonail/lokesh_v1.webp',
      quote: "Superbot has been a game-changer for our organization. Its ability to facilitate real-time interactions with prospects has transformed the way we engage with prospect students. Thanks to Superbot, we've seen remarkable improvements in our enrollment growth.",
      hasVideo: false
    },
    {
      id: 3,
      name: 'Reema Anand',
      position: 'Deputy Director - Admissions',
      company: 'Sharda University, Greater Noida',
      image: '/assets/Testiomonail/reema1.webp',
      quote: "Superbot as a product is highly effective in reaching out the large set of data base. It has helped us in automating the process more efficiently and churning the leadbase at ease. And yes, it's backed by a strong and skilled Support Team. Definitely recommend it as a result driven & outcome based Product. Thank you Team Superbot.",
      hasVideo: false
    },
    {
      id: 4,
      name: 'Mr. Vijay Malhotra',
      position: 'Marketing Head',
      company: 'Marg ERP',
      image: '/assets/Testiomonail/vijaya.webp',
      quote: "Superbot's ability to facilitate real-time conversations has helped Marg ERP communicate with its customers more efficiently than before. It has also helped us connect with our leads promptly which led to a significant increase in the conversion rates. Thank you to the Superbot team and their proactive efforts in always assisting us whenever we needed them.",
      hasVideo: true,
      videoUrl: 'https://uploads.superbot.one/site-static/files/shares/vijay-malhotra_v1.mp4'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
  className="relative py-10 px-3 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('https://uploads.superbot.one/site-static/files/shares/banner-bg.jpg')"
  }}
>
      {/* Enhanced CSS Animations */}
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

        @keyframes slideIn {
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
            transform: translateY(-15px);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .shimmer-line {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(74, 127, 196, 0.3) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header - With Animation */}
        <header className={`text-center pt-4 mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 mt-4">
            Fostering{' '}
            <span style={{ color: BRAND_COLOR }}>Success</span>{' '}
            <span style={{ color: GOLD_COLOR }}>Together</span>
          </h1>
          <div className="w-20 h-1 mx-auto rounded-full mb-6 shimmer-line" style={{ backgroundColor: BRAND_COLOR }}></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied clients about how Superbot transformed their business operations
          </p>
        </header>

        {/* Testimonial Carousel */}
        <div className={`relative max-w-6xl mx-auto ${isVisible ? 'animate-slideIn' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 md:-translate-x-12 z-20 bg-white p-4 rounded-full shadow-lg transition-all duration-300 border-2"
            style={{ borderColor: '#e5e7eb' }}
            aria-label="Previous testimonial"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = BRAND_COLOR;
              e.currentTarget.style.borderColor = BRAND_COLOR;
              e.currentTarget.querySelector('svg').style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.querySelector('svg').style.color = '#374151';
            }}
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 transition-colors duration-300" strokeWidth={2} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 md:translate-x-12 z-20 bg-white p-4 rounded-full shadow-lg transition-all duration-300 border-2"
            style={{ borderColor: '#e5e7eb' }}
            aria-label="Next testimonial"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = BRAND_COLOR;
              e.currentTarget.style.borderColor = BRAND_COLOR;
              e.currentTarget.querySelector('svg').style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.querySelector('svg').style.color = '#374151';
            }}
          >
            <ChevronRight className="w-6 h-6 text-gray-700 transition-colors duration-300" strokeWidth={2} />
          </button>

          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-5xl mx-auto hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 group">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      {/* Profile Image - Animated */}
                      <div className="relative flex-shrink-0">
                        <div className="relative w-40 h-40 md:w-44 md:h-44 animate-float">
                          {/* Subtle glow effect */}
                          <div 
                            className="absolute inset-0 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                            style={{ 
                              background: `radial-gradient(circle, ${BRAND_COLOR} 0%, transparent 70%)`,
                              transform: 'scale(1.1)'
                            }}
                          ></div>
                          
                          <img
                            src={testimonial.image}
                            alt={`${testimonial.name} - ${testimonial.position} at ${testimonial.company}`}
                            className="w-full h-full object-cover rounded-full border-4 border-gray-100 shadow-md relative z-10 transition-all duration-500 group-hover:border-blue-200 group-hover:scale-105"
                            itemProp="image"
                            loading="lazy"
                          />
                          
                          {testimonial.hasVideo && (
                            <button
                              className="absolute bottom-2 right-2 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-125 z-20 animate-pulse"
                              style={{ backgroundColor: GOLD_COLOR }}
                              aria-label={`Play video testimonial from ${testimonial.name}`}
                              onClick={() => window.open(testimonial.videoUrl, '_blank')}
                            >
                              <Play className="w-5 h-5 text-white fill-white" />
                            </button>
                          )}
                        </div>
                        
                        {/* Animated quote icon */}
                        <div 
                          className="absolute -top-3 -left-3 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12" 
                          style={{ color: BRAND_COLOR, opacity: 0.15 }}
                        >
                          <Quote className="w-12 h-12" />
                        </div>
                      </div>

                      {/* Testimonial Content */}
                      <div className="flex-1 text-center md:text-left">
                        <blockquote className="mb-6">
                          <p className="text-gray-700 text-lg leading-relaxed italic transition-colors duration-300 group-hover:text-gray-900" itemProp="reviewBody">
                            "{testimonial.quote}"
                          </p>
                        </blockquote>

                        <div className="border-t border-gray-200 pt-6 transition-all duration-300 group-hover:border-blue-200" itemProp="author" itemScope itemType="https://schema.org/Person">
                          <h3 className="text-2xl font-bold text-gray-900 mb-2 transition-all duration-300" style={{ color: currentIndex === testimonials.indexOf(testimonial) ? BRAND_COLOR : '#111827' }} itemProp="name">
                            {testimonial.name}
                          </h3>
                          <p className="text-gray-600 font-medium mb-1" itemProp="jobTitle">
                            {testimonial.position}
                          </p>
                          <p className="text-gray-500" itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                            <span itemProp="name">{testimonial.company}</span>
                          </p>
                        </div>

                        {/* Star Rating - Animated */}
                        <div className="mt-4 flex justify-center md:justify-start gap-1" itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                          <meta itemProp="ratingValue" content="5" />
                          <meta itemProp="bestRating" content="5" />
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-5 h-5 transition-all duration-300 hover:scale-125 animate-scaleIn"
                              style={{ 
                                fill: GOLD_COLOR,
                                color: GOLD_COLOR,
                                animationDelay: `${i * 0.1}s`
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <nav className="flex justify-center gap-3 mt-5" aria-label="Testimonial navigation">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: index === currentIndex ? '2.5rem' : '0.75rem',
                  height: '0.75rem',
                  backgroundColor: index === currentIndex ? BRAND_COLOR : '#d1d5db'
                }}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : 'false'}
              />
            ))}
          </nav>
        </div>

        {/* Trust Indicators - Animated */}
        {/* <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '24/7', label: 'Support Available' },
            { value: '5★', label: 'Average Rating' }
          ].map((stat, idx) => (
            <div 
              key={idx} 
              className="p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group cursor-pointer animate-scaleIn"
              style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
            >
              <h3 className="text-3xl font-bold mb-2 transition-all duration-300 group-hover:scale-110" style={{ color: BRAND_COLOR }}>
                {stat.value}
              </h3>
              <p className="text-gray-600 text-sm transition-colors duration-300 group-hover:text-gray-900">{stat.label}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default TestimonialsSection;