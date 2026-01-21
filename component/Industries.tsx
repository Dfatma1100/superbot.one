import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const IndustriesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const industries = [
    {
      title: "EDUCATION",
      image: "https://uploads.superbot.one/site-static/files/shares/education_v1.png",
      description: "Be it verifying applicants' data or nurturing leads via drip marketing. Do all of it in parallel with the help of one single agent and Boost your Admissions.",
      highlights: ["Nurturing leads via drip marketing", "Boost your Admissions"],
      link: "/in/education-industry"
    },
    {
      title: "HEALTHCARE",
      image: "https://uploads.superbot.one/site-static/files/shares/health1.png",
      description: "Be it appointment booking, appointment reminders, promoting services like healthcare packages or collecting feedback. With Superbot do all of it in parallel by placing 1M+ calls a day.",
      highlights: ["Appointment booking & reminders", "1M+ calls a day"],
      link: "/in/healthcare-industry"
    },
    {
      title: "E-COMMERCE/D2C",
      image: "https://uploads.superbot.one/site-static/files/shares/eccomerce1.png",
      description: "Reduce Cart Abandonment, Increase Customer Retention as well as enhance your Customer Experience. Do all of it by hiring just one single voice agent which can cater to all your inbound and outbound calling needs.",
      highlights: ["Reduce Cart Abandonment", "Increase Customer Retention"],
      link: "/in/ecommerce-industry"
    },
    {
      title: "BFSI",
      image: "https://uploads.superbot.one/site-static/files/shares/bfsi1.png",
      description: "Opt for 24×7 connectivity and zero wait time for your customers with Superbot. Address their queries, conduct fraud detection, pay payment reminder calls as well as promote your offers in parallel with the help of our Intelligent Communication Agent.",
      highlights: ["24×7 connectivity", "Zero wait time"],
      link: "/in/bfsi-industry"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % industries.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + industries.length) % industries.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 py-16 px-4">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-white text-4xl md:text-5xl font-light mb-2">
          Industries <span className="font-bold">Superbot Caters To</span>
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Carousel Container */}
      <div className="max-w-7xl mx-auto relative">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Image */}
            <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 p-8 md:p-12 flex items-center justify-center">
              <div className="relative">
                {/* Decorative circles */}
                <div className="absolute -left-4 -top-4 w-32 h-32 bg-white/50 rounded-full blur-2xl"></div>
                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-blue-200/50 rounded-full blur-2xl"></div>
                
                {/* Image container with design */}
                <div className="relative z-10">
                  <div className="bg-white rounded-full p-6 shadow-xl">
                    <img 
                      src={industries[currentSlide].image}
                      alt={industries[currentSlide].title}
                      className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
                  {industries[currentSlide].title}
                </h3>
                
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {industries[currentSlide].description}
                </p>

                {/* Highlights */}
                <div className="space-y-3 mb-8">
                  {industries[currentSlide].highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-800 font-semibold">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Explore Button */}
                <button className="group relative px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-full overflow-hidden transition-all duration-300 hover:bg-yellow-500 hover:shadow-lg hover:scale-105">
                  <span className="relative z-10">Explore More</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Navigation Dots */}
              <div className="flex items-center justify-center space-x-3 mt-6">
                {industries.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      idx === currentSlide 
                        ? 'w-12 h-3 bg-blue-600' 
                        : 'w-3 h-3 bg-blue-300 hover:bg-blue-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-50 transition-all duration-300 hover:scale-110 z-10"
        >
          <ChevronLeft className="w-6 h-6 text-blue-600" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-50 transition-all duration-300 hover:scale-110 z-10"
        >
          <ChevronRight className="w-6 h-6 text-blue-600" />
        </button>
      </div>

      {/* Bottom decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-700 to-transparent opacity-50"></div>
    </div>
  );
};

export default IndustriesCarousel;