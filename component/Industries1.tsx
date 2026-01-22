import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const IndustriesShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const industries = [
    {
      title: "BFSI",
      image: "https://uploads.superbot.one/site-static/files/shares/bfsi1.png",
      description: "Recover Debt with Empathy, Not Aggression. Adheres strictly to RBI guidelines. Calls only during permitted hours. Polite, persistent, and audit-ready. Superbot negotiates payment plans based on the user's eligibility, fetched via API in real-time.",
      highlights: [
        "Debt Collection & KYC with strict RBI compliance",
        "Real-time API integration for eligibility-based payment negotiations"
      ],
      icon: "💰",
      link: "/in/bfsi-industry"
    },
    {
      title: "EDUCATION",
      image: "https://uploads.superbot.one/site-static/files/shares/education_v1.png",
      description: "Never Miss a Student Inquiry. Admission season brings a tsunami of calls. Superbot scales instantly to handle 10,000+ simultaneous inquiries, answering FAQs about fees, hostels, and syllabus.",
      highlights: [
        "Admissions Counseling at scale—10,000+ simultaneous calls",
        "Instant answers to FAQs on fees, hostels, syllabus, and more"
      ],
      icon: "📚",
      link: "/in/education-industry"
    },
    {
      title: "HEALTHCARE",
      image: "https://uploads.superbot.one/site-static/files/shares/health1.png",
      description: "The 24/7 Front Desk. Appointment booking, lab report delivery, and medication reminders in the patient's native language. Superbot ensures every patient call is answered, every appointment is booked, and care never sleeps.",
      highlights: [
        "Patient Engagement: Appointments, lab reports & medication reminders",
        "Multi-lingual support—conversations in the patient's native language"
      ],
      icon: "⚕️",
      link: "/in/healthcare-industry"
    }
  ];

  const AUTOPLAY_INTERVAL = 5000;
  const BRAND_COLOR = '#4a7fc4';
  const BRAND_COLOR_DARK = '#335a8f';

  useEffect(() => {
    let interval;
    let progressInterval;

    if (!isHovered) {
      progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + (100 / (AUTOPLAY_INTERVAL / 100));
        });
      }, 100);

      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % industries.length);
        setProgress(0);
      }, AUTOPLAY_INTERVAL);
    } else {
      setProgress(0);
    }

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [isHovered, industries.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % industries.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + industries.length) % industries.length);
    setProgress(0);
  };

  const goToSlide = (idx) => {
    setCurrentSlide(idx);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-1" style={{ backgroundColor: BRAND_COLOR }}></div>
            <span className="text-sm font-bold uppercase tracking-wider">Industries</span>
          </div>
          <h2 className="text-4xl md:text-8xl font-bold text-black leading-none mb-4">
            Superbot<br />Caters To
          </h2>
        </div>

        {/* Content */}
        <div 
          className="grid md:grid-cols-12 gap-8 items-center mb-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="md:col-span-5">
            <div className="space-y-6">
              <div className="text-8xl">{industries[currentSlide].icon}</div>
              <h3 className="text-5xl font-bold text-black transition-all duration-500">
                {industries[currentSlide].title}
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed transition-all duration-500">
                {industries[currentSlide].description}
              </p>
              
              <div className="space-y-4 pt-6">
                {industries[currentSlide].highlights.map((highlight, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-4 opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                      style={{ backgroundColor: BRAND_COLOR }}
                    >
                      <span className="text-white text-sm font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-lg font-medium text-black">{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <button
                  className="group px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-3"
                  style={{ backgroundColor: BRAND_COLOR }}
                >
                  Explore More
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl transform rotate-3 transition-all duration-700"></div>
              <img 
                key={currentSlide}
                src={industries[currentSlide].image}
                alt={industries[currentSlide].title}
                className="relative w-full h-[600px] object-cover rounded-3xl shadow-2xl transition-all duration-700 animate-[fadeIn_0.7s_ease-in-out]"
              />
              
              {/* Slide Counter */}
              <div 
                className="absolute top-6 right-6 text-white px-4 py-2 rounded-full font-bold text-sm"
                style={{ backgroundColor: BRAND_COLOR }}
              >
                {currentSlide + 1} / {industries.length}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div 
          className="flex items-center gap-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button 
            onClick={prevSlide} 
            className="w-16 h-16 border-2 rounded-full flex items-center justify-center hover:text-white transition-all group"
            style={{ borderColor: BRAND_COLOR, color: BRAND_COLOR }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = BRAND_COLOR;
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = BRAND_COLOR;
            }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex-1 flex gap-2">
            {industries.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className="relative flex-1 h-2 rounded-full transition-all overflow-hidden"
                style={{ 
                  backgroundColor: idx === currentSlide ? BRAND_COLOR : '#d1d5db'
                }}
              >
                {idx === currentSlide && !isHovered && (
                  <div 
                    className="absolute top-0 left-0 h-full transition-all"
                    style={{ 
                      width: `${progress}%`, 
                      backgroundColor: BRAND_COLOR_DARK 
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          <button 
            onClick={nextSlide} 
            className="w-16 h-16 border-2 rounded-full flex items-center justify-center hover:text-white transition-all group"
            style={{ borderColor: BRAND_COLOR, color: BRAND_COLOR }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = BRAND_COLOR;
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = BRAND_COLOR;
            }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default IndustriesShowcase;