import React, { useState, useEffect } from 'react';
import { Play, Check, Shield, Zap, Globe, Users, BarChart3, Lock, ChevronRight, Phone, MessageSquare, Clock, Languages } from 'lucide-react';
import Banner2 from './Banner2';
import VoiceAISection from './VoiceAISection';

const SuperbotLandingPage = () => {
  const [activeMetric, setActiveMetric] = useState(0);
  const [count, setCount] = useState(0);

  const BRAND_COLOR = '#7c3aed';
  const BRAND_COLOR_LIGHT = '#a78bfa';

  // Animated counter
  useEffect(() => {
    const target = 798050;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'Conversations/Day', value: '7,98,050+', icon: MessageSquare },
    { label: 'Response Time', value: '<2 sec', icon: Clock },
    { label: 'Languages Supported', value: '12+', icon: Languages },
    { label: 'Active Users', value: '1M+', icon: Users }
  ];

  const outcomes = [
    {
      company: 'UPGRAD',
      metric1: '30%+',
      label1: 'Improvement',
      metric2: '90%+',
      label2: 'CSAT Score',
      bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      company: 'Policybazaar',
      metric1: '89%',
      label1: 'Application Submitted',
      metric2: '78%',
      label2: 'Cost Reduction',
      bg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
    },
    {
      company: 'DELIVERYT',
      metric1: '98%',
      label1: 'Resolution Rate',
      metric2: '1.2x',
      label2: 'Revenue Growth',
      bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ];

  const features = [
    {
      title: 'Multi-Channel Support',
      description: 'Seamlessly handle calls across phone, WhatsApp, and web',
      icon: Phone
    },
    {
      title: 'Real-Time Analytics',
      description: 'Track performance metrics and optimize conversations',
      icon: BarChart3
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance ready',
      icon: Shield
    },
    {
      title: 'Instant Scaling',
      description: 'Handle 10,000+ simultaneous calls effortlessly',
      icon: Zap
    }
  ];

  const integrations = [
    'Salesforce', 'HubSpot', 'Zoho', 'Freshdesk', 'Zendesk', 
    'Google Sheets', 'Slack', 'Microsoft Teams', 'SAP', 'Oracle'
  ];

  const securityFeatures = [
    'ISO 27001 & SOC 2 Type II Certified',
    'GDPR & Data Residency Compliant',
    'End-to-End Encryption (AES-256)',
    'Regular Security Audits & Penetration Testing',
    '99.9% Uptime SLA with Multi-Region Failover',
    'Role-Based Access Control (RBAC)'
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <Banner2 />

      {/* Proven Outcomes Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Proven Outcomes for<br />
              <span style={{ color: BRAND_COLOR }}>India's Leading Brands</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {outcomes.map((outcome, idx) => (
              <div 
                key={idx}
                className="rounded-3xl p-8 text-white relative overflow-hidden group hover:scale-105 transition-transform duration-300"
                style={{ background: outcome.bg }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-8">
                    <img src={`https://ui-avatars.com/api/?name=${outcome.company}&background=fff&color=000&bold=true`} alt={outcome.company} className="w-8 h-8 rounded-full" />
                    <span className="font-bold text-lg">{outcome.company}</span>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="text-5xl font-bold mb-2">{outcome.metric1}</div>
                      <div className="text-white/90 text-lg">{outcome.label1}</div>
                    </div>
                    
                    <div>
                      <div className="text-5xl font-bold mb-2">{outcome.metric2}</div>
                      <div className="text-white/90 text-lg">{outcome.label2}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Number Display */}
      <section className="py-32 px-4" style={{ background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-8xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {count.toLocaleString('en-IN')}
          </div>
          <p className="text-3xl md:text-4xl font-semibold text-gray-800">
            Conversations Every Day. At Scale.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {metrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-transform">
                  <Icon className="w-8 h-8 mx-auto mb-4" style={{ color: BRAND_COLOR }} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</div>
                  <div className="text-sm text-gray-600">{metric.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Human-Like AI Section */}
     
          <VoiceAISection />
      {/* Features Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Create Frictionless Digital Journeys<br />
              <span style={{ color: BRAND_COLOR }}>with Voice AI</span>
            </h2>
            <p className="text-xl text-gray-600">
              Transform customer experience across every touchpoint
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${BRAND_COLOR}20` }}
                  >
                    <Icon className="w-8 h-8" style={{ color: BRAND_COLOR }} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Security */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-500/20 rounded-full mb-6">
              <Shield className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Enterprise-Grade Security.<br />
              <span className="text-purple-400">Built for Trust</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, idx) => (
              <div 
                key={idx}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-purple-400" />
                    </div>
                  </div>
                  <p className="text-white/90">{feature}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Seamless Integrations.<br />
            <span style={{ color: BRAND_COLOR }}>Zero Friction</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Connect with your existing tools in minutes
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {integrations.map((integration, idx) => (
              <div 
                key={idx}
                className="px-8 py-4 bg-gray-50 rounded-full font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-all hover:scale-105"
              >
                {integration}
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl inline-block">
            <p className="text-gray-700 font-semibold mb-4">Need a custom integration?</p>
            <button 
              className="px-6 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ backgroundColor: BRAND_COLOR }}
            >
              Talk to Our Team
            </button>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default SuperbotLandingPage;