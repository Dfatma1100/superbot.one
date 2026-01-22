import React, { useState } from 'react';
import { Phone, MessageSquare, Globe, ChevronRight } from 'lucide-react';

const ProductSection = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      name: 'Telephonic Agent',
      icon: Phone,
      color: 'from-[#fdcb16] to-[#fdb916]',
      description: 'AI-powered phone calls that handle customer conversations with human-like intelligence',
      features: ['24/7 Availability', 'Human-like Conversations', '12+ Languages']
    },
    {
      name: 'Voice Assistant (Web)',
      icon: Globe,
      color: 'from-[#4591ce] to-[#3a7ab8]',
      description: 'Browser-based voice AI that provides seamless customer interactions on your website',
      features: ['Real-time Response', 'Zero Latency', 'Web Integration']
    },
    {
      name: 'Chatbot',
      icon: MessageSquare,
      color: 'from-purple-500 to-purple-700',
      description: 'Intelligent text conversations that understand context and deliver personalized responses',
      features: ['Context Awareness', 'Smart Routing', 'Multi-channel Support']
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our AI Products</h2>
            <p className="text-xl text-gray-600">Choose your solution. Scale your business.</p>
          </div>

          {/* Product Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {products.map((product, index) => (
              <button
                key={index}
                onClick={() => setActiveProduct(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeProduct === index
                    ? 'bg-[#4591ce] text-white shadow-xl scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Superbot {product.name}
              </button>
            ))}
          </div>

          {/* Active Product Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                
                {/* Left - Product Info */}
                <div className="space-y-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${products[activeProduct].color} flex items-center justify-center shadow-xl`}>
                    {React.createElement(products[activeProduct].icon, { className: "w-10 h-10 text-white" })}
                  </div>

                  <div>
                    <h3 className="text-4xl font-black text-gray-900 mb-4">
                      Superbot {products[activeProduct].name}
                    </h3>
                    <p className="text-xl text-gray-600 mb-6">
                      {products[activeProduct].description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {products[activeProduct].features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#fdcb16] flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="inline-flex items-center gap-2 px-8 py-4 bg-[#4591ce] text-white font-bold rounded-full hover:bg-[#3a7ab8] transition-all group shadow-lg">
                    <span>Learn More</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right - Visual Element */}
                <div className="relative">
                  <div className="aspect-square rounded-3xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 p-8 flex items-center justify-center">
                    
                    {activeProduct === 0 && (
                      <div className="w-full">
                        <div className="flex items-center justify-center gap-2 mb-8">
                          {[8, 16, 24, 32, 40, 48, 56, 48, 40, 32, 24, 16, 8].map((h, i) => (
                            <div
                              key={i}
                              className="w-2 rounded-full bg-gradient-to-t from-[#fdcb16] to-[#fdb916]"
                              style={{
                                height: `${h}px`,
                                animation: `pulse ${1 + i * 0.1}s ease-in-out infinite alternate`
                              }}
                            />
                          ))}
                        </div>
                        <div className="text-center text-gray-600 text-sm font-medium">Real-time Voice Processing</div>
                      </div>
                    )}

                    {activeProduct === 1 && (
                      <div className="w-full space-y-6">
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4591ce] to-[#3a7ab8] flex items-center justify-center animate-pulse">
                            <Globe className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        <div className="flex justify-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#4591ce] animate-pulse"></div>
                          <div className="w-3 h-3 rounded-full bg-[#4591ce] animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-3 h-3 rounded-full bg-[#4591ce] animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                        <div className="text-center text-gray-600 text-sm font-medium">Browser-Based AI Assistant</div>
                      </div>
                    )}

                    {activeProduct === 2 && (
                      <div className="w-full space-y-4">
                        <div className="bg-white rounded-2xl p-4 max-w-[80%] shadow-md border border-gray-200">
                          <div className="text-gray-700 text-sm">How can I help you today?</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 max-w-[70%] ml-auto shadow-md">
                          <div className="text-white text-sm text-right">Check my order status</div>
                        </div>
                        <div className="bg-white rounded-2xl p-4 max-w-[80%] shadow-md border border-gray-200">
                          <div className="text-gray-700 text-sm">Let me check that for you...</div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scaleY(0.5); opacity: 0.5; }
          100% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ProductSection;