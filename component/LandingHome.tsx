import React, { useState, useEffect } from 'react';
import { Play, Check, Shield, Zap, Globe, Users, BarChart3, Lock, ChevronRight, Phone, MessageSquare, Clock, Languages } from 'lucide-react';
import Banner2 from './Banner2';
import VoiceAISection from './VoiceAISection';
import SovereignStack from './SovereignStack';
import Different1 from './Different1';
import TrinityProductSection from './TrinityProductSection';
import ConversationsAtScaleSection from './Contactconverstion';
import ProductSection from './HomeProduct';

import Diff from './Diff';
import VoiceWeb from './VoiceWeb';
import HumanAiSection from './HumanAiSection';
import Banner5 from './Banner5';
import Banner1 from './Banner1';
import Banner from './Banner';
import Banner22 from './Banner22';
import Different from './Different';

const SuperbotLandingPage = () => {
  const [activeMetric, setActiveMetric] = useState(0);
  const [count, setCount] = useState(0);

  const BRAND_COLOR = '#4591ce';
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

const products = [
  {
    icon: '📞',
    title: 'Telephonic Agent',
    heading: 'Your Best Tele-Caller is Artificial.',
    tagline: 'Inbound. Outbound. Zero Downtime.',
    bg: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
    shadow: '0 10px 40px rgba(31, 41, 55, 0.3)' // Gray shadow
  },
  {
    icon: '🎙️',
    title: 'Voice Assistant',
    heading: 'The Concierge for Your Website.',
    tagline: 'Inbound. Outbound. Zero Downtime.',
    bg: 'linear-gradient(135deg, #4591ce 0%, #3b82f6 100%)',
    shadow: '0 10px 40px rgba(69, 145, 206, 0.4)' // Blue shadow
  },
  {
    icon: '💬',
    title: 'Chatbot',
    heading: 'The Omnichannel Connector.',
    tagline: 'Web & WhatsApp. Synced perfectly.',
    bg: 'linear-gradient(135deg, #fdcb16 0%, #f59e0b 100%)',
    shadow: '0 10px 40px rgba(253, 203, 22, 0.4)' // Golden shadow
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
         <Banner22/>
       <Banner/>
       <Banner2 />
      <Banner1 />
      <Banner5 />
      <Banner2 />

      {/* Proven Outcomes Section */}
      <TrinityProductSection />
    <ProductSection />
    {/* <TrinityProductSection /> */}
     
<SovereignStack />

<VoiceWeb />
<HumanAiSection  />
<ConversationsAtScaleSection />

 <VoiceAISection />
 
 <Different />
<Different1 />

     

     
    </div>
  );
};

export default SuperbotLandingPage;