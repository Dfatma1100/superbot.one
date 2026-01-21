import React from 'react';
import { Phone, MessageCircle, Zap, Sparkles } from 'lucide-react';

export default function FloatbotStyleBanner() {
  return (
    <div className=" bg-white relative overflow-hidden flex items-center">
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #4591ce 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 border-2" style={{borderColor: '#4591ce', backgroundColor: '#f0f9ff'}}>
            <Sparkles className="w-4 h-4" style={{color: '#fdcb16'}} />
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              AI AGENT PLATFORM FOR ENTERPRISES AND CONTACT CENTER AUTOMATION
            </span>
          </div>

          {/* Main Heading - Floatbot Style */}
          <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-8">
            <span className="text-gray-900">Elevating </span>
            <span style={{color: '#4591ce'}}>Customer </span>
            <span className="text-gray-900">Experience with </span>
            <br />
            <span className="text-gray-900">Conversational </span>
            <span style={{color: '#fdcb16'}}>Voice AI Agents </span>
            <span className="text-gray-900">+ </span>
            <span style={{color: '#4591ce'}}>Automation</span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-12">
            Accelerate AI Adoption and Build Voice Agents that Integrate with Any Data Source, Service, 
            or Channel to Transform Business-Critical Customer Service Tasks
          </p>

          {/* CTA Buttons - Floatbot Style */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            
            {/* AI Voice Agent Button */}
            <button 
              className="px-8 py-4 rounded-full font-bold text-white text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-3"
              style={{background: 'linear-gradient(135deg, #5ea3d8 0%, #4591ce 100%)'}}
            >
              <Phone className="w-5 h-5" />
              <span>AI Voice Agent</span>
            </button>

            {/* Chat AI Agent Button */}
            <button 
              className="px-8 py-4 rounded-full font-bold text-white text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-3"
              style={{background: 'linear-gradient(135deg, #20c997 0%, #17a2b8 100%)'}}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat AI Agent</span>
            </button>

            {/* AI Agent Assist Button */}
            <button 
              className="px-8 py-4 rounded-full font-bold text-white text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-3"
              style={{background: 'linear-gradient(135deg, #fd7e14 0%, #e65b3d 100%)'}}
            >
              <Zap className="w-5 h-5" />
              <span>AI Agent Assist</span>
            </button>

            {/* Get Started Button */}
            <button 
              className="px-8 py-4 rounded-full font-bold text-white text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-3"
              style={{background: 'linear-gradient(135deg, #ffd93d 0%, #fdcb16 100%)'}}
            >
              <Sparkles className="w-5 h-5" />
              <span>Get Started</span>
            </button>

          </div>

        

        </div>
      </div>

    </div>
  );
}