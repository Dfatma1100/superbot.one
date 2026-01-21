import React from 'react';

const AIAgentInterface = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 flex items-center justify-center p-6">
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
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(253, 203, 22, 0.7);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 20px 10px rgba(253, 203, 22, 0);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.5s ease-out forwards;
        }
        
        .animate-pulse-custom {
          animation: pulse 2s infinite;
        }
        
        .shimmer::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(253, 203, 22, 0.1), transparent);
          transform: rotate(45deg);
          animation: shimmer 3s infinite;
        }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>
      
      <div className="flex flex-wrap gap-8 max-w-7xl justify-center">
        {/* AI Agent Card */}
        <div className="bg-black/30 border-2 border-[#fdcb16] rounded-3xl p-8 min-w-[300px] animate-fadeInUp hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(253,203,22,0.3)] relative overflow-hidden shimmer">
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#fdcb16] rounded-full flex items-center justify-center text-4xl animate-pulse-custom">
                🤖
              </div>
              <h2 className="text-4xl font-bold text-[#fdcb16]" style={{textShadow: '0 0 10px rgba(253, 203, 22, 0.5)'}}>
                AI Agent
              </h2>
            </div>
            
            <p className="text-[#fdcb16] text-lg mb-6 opacity-90">
              Outline the Agent's Scope
            </p>
            
            <div className="space-y-4">
              {[
                { text: 'Purpose' },
                { text: 'Goal' },
                { text: 'Functionality' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`bg-black/60 border border-[#fdcb16] rounded-xl p-5 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:bg-[#fdcb16]/20 hover:translate-x-2 hover:shadow-[0_5px_15px_rgba(253,203,22,0.3)] animate-slideIn delay-${(index + 1) * 100}`}
                >
                  <div className="w-6 h-6 border-2 border-[#fdcb16] rounded bg-black flex items-center justify-center text-[#fdcb16] font-bold flex-shrink-0">
                    ✓
                  </div>
                  <span className="text-[#fdcb16] text-lg font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools Card */}
        <div className="bg-black/30 border-2 border-[#fdcb16] rounded-3xl p-8 min-w-[300px] animate-fadeInUp hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(253,203,22,0.3)] relative overflow-hidden shimmer">
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-[#fdcb16] mb-8" style={{textShadow: '0 0 10px rgba(253, 203, 22, 0.5)'}}>
              Tools
            </h2>
            
            <div className="space-y-4">
              {[
                { icon: '🔧', text: 'Make API Calls' },
                { icon: '⚡', text: 'Execute Custom Code' },
                { icon: '🤖', text: 'Prompt any LLM' },
                { icon: '🎨', text: 'Compose UI Elements' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`bg-black/60 border border-[#fdcb16] rounded-xl p-5 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:bg-[#fdcb16]/20 hover:translate-x-2 hover:shadow-[0_5px_15px_rgba(253,203,22,0.3)] animate-slideIn delay-${(index + 1) * 100}`}
                >
                  <div className="w-12 h-12 bg-[#fdcb16] rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-[#fdcb16] text-lg font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instructions Card */}
        <div className="bg-black/30 border-2 border-[#fdcb16] rounded-3xl p-8 min-w-[350px] flex-1 animate-fadeInUp hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(253,203,22,0.3)] relative overflow-hidden shimmer">
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-[#fdcb16] mb-6" style={{textShadow: '0 0 10px rgba(253, 203, 22, 0.5)'}}>
              Instructions
            </h2>
            
            <p className="text-[#fdcb16] text-lg leading-relaxed mb-8 text-center">
              Define a set of instructions for the AI Agent to follow in order to complete the task
            </p>
            
            <div className="space-y-4">
              {[
                'How to use the Tools',
                'Steps to complete the task',
                'Any specific rules'
              ].map((text, index) => (
                <div 
                  key={index}
                  className={`bg-black/60 border border-[#fdcb16]/50 rounded-xl p-4 text-[#fdcb16] text-center cursor-pointer transition-all duration-300 hover:bg-[#fdcb16]/20 hover:border-[#fdcb16] hover:scale-105 animate-slideIn delay-${(index + 2) * 100}`}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAgentInterface;