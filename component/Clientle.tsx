import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ClintleCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const integrations = [
    {
      name: "ISB University",
      logo: "/assets/Clientle/logo-isb.png",
    },
    {
      name: "Path Lab",
      logo: "/assets/Clientle/pathlab.png",
    },
    {
      name: "Chandigardh University",
      logo: "/assets/Clientle/logo-chandigardh.png",
    },
    {
      name: "IBS",
      logo: "/assets/Clientle/IBS.png",
    },
    {
      name: "Unicomeerce",
      logo: "/assets/Clientle/unicomeerce.png",
    },
    {
      name: "Myntra",
      logo: "/assets/Clientle/clientle-logo1.png",
    },
    {
      name: "intern shala",
      logo: "/assets/Clientle/intern-shela.png",
    },
    {
      name: "Raphacure University",
      logo: "/assets/Clientle/logo-Raphacure.png",
    },

    {
      name: "Pristyn Care",
      logo: "/assets/Clientle/pristyn-care.png",
    },
    {
      name: "Sharda University",
      logo: "/assets/Clientle/logo-sharda.png",
    },
    {
      name: "Manipal",
      logo: "/assets/Clientle/logo-manipal.png",
    },
    {
      name: "Parul University",
      logo: "/assets/Clientle/logo-parul.png",
    },
    {
      name: "Marg",
      logo: "/assets/Clientle/marg1.png",
    },

    {
      name: "Dobtnut",
      logo: "/assets/Clientle/dobtnut1.png",
    },
    // {
    //   name: 'Zoho',
    //   logo: '/assets/Clientle/zoho.webp'
    // }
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
    <section
  className="relative py-20 px-4 overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage: "url('/assets/background-img.jpg')",
  }}
>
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
       

        {/* Floating particles */}
        <div
          className="absolute top-20 left-10 w-2 h-2 rounded-full opacity-60"
          style={{ animation: "float 6s ease-in-out infinite" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-3 h-3 rounded-full opacity-40"
          style={{
            backgroundColor: "#fff",
            animation: "float 6s ease-in-out infinite",
            animationDelay: "1s",
          }}
        ></div>
        <div
          className="absolute bottom-40 left-1/4 w-2 h-2 bg-yellow-400 rounded-full opacity-50"
          style={{
            animation: "float 6s ease-in-out infinite",
            animationDelay: "2s",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with animation */}
        <header
          className={`text-center mb-16 ${
            isVisible ? "animate-fadeInUp" : "opacity-0"
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted by{" "}
            <span style={{ color: "#4a7fc4" }}>150+ Organisations!</span>
          </h1>
          <div
            className="w-24 h-1.5 mx-auto rounded-full mb-6 shimmer"
            style={{ backgroundColor: "#4a7fc4" }}
          ></div>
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
              e.currentTarget.style.backgroundColor = "#4a7fc4";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "#4a7fc4";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#374151";
              e.currentTarget.style.borderColor = "#e5e7eb";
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
              e.currentTarget.style.backgroundColor = "#4a7fc4";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "#4a7fc4";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#374151";
              e.currentTarget.style.borderColor = "#e5e7eb";
            }}
          >
            <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
          </button>

          {/* Carousel Track */}
          <div className="overflow-hidden px-6">
            <div
              className="flex transition-transform duration-700 ease-in-out gap-10"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerView)
                }%)`,
              }}
            >
              {integrations.map((integration, index) => (
                <div
                  key={index}
                  className="flex-shrink-0"
                  style={{ width: `calc(${100 / itemsPerView}% - 2.5rem)` }}
                >
                  <div
                    className="relative"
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
                        filter: "grayscale(15%)",
                        maxHeight: "140px",
                        maxWidth: "100%",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = "grayscale(0%)";
                        e.currentTarget.style.transform = "scale(1.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = "grayscale(15%)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <nav
            className="flex justify-center gap-3 mt-12"
            aria-label="Integration carousel navigation"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className="transition-all duration-300 rounded-full hover:scale-125"
                style={{
                  width: index === currentIndex ? "3rem" : "0.75rem",
                  height: "0.75rem",
                  backgroundColor:
                    index === currentIndex ? "#4a7fc4" : "#d1d5db",
                }}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : "false"}
              />
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default ClintleCarousel;
