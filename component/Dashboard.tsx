import React, { useState, useEffect } from "react";
import { BarChart3, Activity, Headphones } from "lucide-react";

const ControlRoomSection = () => {
  const BRAND_COLOR = "#4591ce";
  const GOLD_COLOR = "#fdcb16";
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  return (
    <div className="bg-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <header
          className={`text-center mb-16 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The <span style={{ color: BRAND_COLOR }}>Control</span>{" "}
            <span style={{ color: GOLD_COLOR }}>Room</span>
          </h1>
          <div
            className="w-20 h-1 mx-auto rounded-full mb-6 shimmer-line"
            style={{ backgroundColor: BRAND_COLOR }}
          ></div>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Dashboard Preview */}
          <div className="relative">
            {/* Dashboard Card with Shadow */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
              {/* Replace the src below with your actual dashboard screenshot */}
              <img
                src="/assets/img/report.jpg"
                alt="SuperBot Dashboard showing Micro & Macro Reporting"
                className="w-full h-auto"
              />

              {/* Overlay Badge */}
              <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Live Dashboard
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-100 rounded-full opacity-50 blur-3xl"></div>
          </div>

          {/* Right Side - Features & Copy */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Complete Transparency
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Analyze call dispositions, listen to recordings, and track
                sentiment analysis in real-time.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
              {/* <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      Micro & Macro Reporting
                    </h4>
                    <p className="text-gray-600">
                      Dive deep into individual call metrics or zoom out for comprehensive 
                      campaign analytics
                    </p>
                  </div>
                </div>
              </div> */}

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-[#fdcb16] p-3 rounded-lg flex-shrink-0">
                    <Headphones className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-[#4591ce] mb-2">
                      Call Recording & Review
                    </h4>
                    <p className="text-gray-600">
                      Access every conversation with instant playback and
                      quality monitoring
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-[#fdcb16] p-3 rounded-lg flex-shrink-0">
                    <Activity className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-[#4591ce] mb-2">
                      Real-Time Sentiment Analysis
                    </h4>
                    <p className="text-gray-600">
                      Track emotional tone and customer satisfaction across all
                      interactions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            {/* <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full lg:w-auto">
              Explore Dashboard Features
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlRoomSection;
