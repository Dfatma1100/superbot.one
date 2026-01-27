import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Phone, Mic } from 'lucide-react';

export default function VoiceBotNavbar() {
 
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [modalStep, setModalStep] = useState('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [activePage, setActivePage] = useState('/');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Detect current page from URL
  useEffect(() => {
    setActivePage(window.location.pathname);
  }, []);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { name: 'Home', link: '/' },
    {
      name: 'About Us',
      submenu: [
        { name: 'Overview', link: '/about', desc: 'Learn about our mission' },
        { name: 'Awards and Recognition', link: '/awards-recognition', desc: 'Learn about our mission' },
        { name: 'Newsroom', link: '/in-media', desc: 'Latest updates' },
        { name: 'Careers', link: '/careers', desc: 'Join our team' },
      ]
    },
    {
      name: 'Products',
      submenu: [
        { name: 'Superbot Telephonic Agent', link: '/products/telephonic-agent', desc: 'AI-powered phone calls' },
        { name: 'Superbot Voice Assistant (Web)', link: '/products/voice-web', desc: 'Browser-based voice AI' },
        { name: 'Superbot Chatbot', link: '/products/chatbot', desc: 'Intelligent text conversations' },
      ]
    },
    {
      name: 'Industries',
      submenu: [
        { name: 'BFSI', link: '/industries/bfsi', desc: 'Banking, Financial Services & Insurance' },
        { name: 'Education', link: '/industries/education', desc: 'Smart learning solutions' },
        { name: 'Healthcare', link: '/industries/healthcare', desc: 'Patient care automation' },
      ]
    },
    { name: 'Contact Us', link: '/contact-us' },
  ];

  const handleOpenVoiceModal = () => {
    setShowVoiceModal(true);
    setModalStep('phone');
    setPhoneNumber('');
    setOtp(['', '', '', '', '', '']);
  };

  const handleCloseModal = () => {
    setShowVoiceModal(false);
    setIsVoiceActive(false);
  };

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      setModalStep('otp');
      console.log('OTP sent to:', phoneNumber);
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^[0-9]*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerifyOTP = () => {
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      console.log('Verifying OTP:', otpValue);
      setIsVoiceActive(true);
      setTimeout(() => {
        alert('Voice Assistant Activated! 🎤 Start speaking...');
      }, 500);
    } else {
      alert('Please enter complete 6-digit OTP');
    }
  };

  // Toggle menu on click
  const handleMenuClick = (menuName: string) => {
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };

  // Check if link is active
  const isActive = (link: any) => {
    return activePage === link;
  };

  // Check if submenu contains active link
  const hasActiveSubmenu = (submenu?: { link: string }[]) => {
    return submenu?.some((item: { link: string }) => activePage === item.link) ?? false;
  };

  return (
    <div className="bg-gray-50 pb-16">
      {/* STICKY NAVIGATION */}
      <nav 
        className={`bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
          isScrolled ? 'shadow-lg' : 'shadow-none'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <a 
              href="/"
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity flex-shrink-0"
            >
              <img 
                src="/assets/img/superBot-logo.png" 
                alt="VoiceBot Logo"
                className="h-10 lg:h-12 w-auto hover:scale-105 transition-transform duration-300"
              />
            </a>
          
            {/* Desktop Menu - Changed from lg to xl breakpoint */}
            <div className="hidden xl:flex items-center gap-0.5" ref={menuRef}>
              {menuItems.map((item, index) => {
                const itemIsActive = isActive(item.link) || hasActiveSubmenu(item.submenu);
                
                return (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => item.submenu && setActiveMenu(item.name)}
                    onMouseLeave={() => item.submenu && setActiveMenu(null)}
                  >
                    {item.submenu ? (
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          handleMenuClick(item.name);
                        }}
                        className={`flex items-center gap-1 transition-all duration-200 py-2 px-3 rounded-lg font-semibold text-sm cursor-pointer relative ${
                          itemIsActive 
                            ? 'text-[#4591ce]' 
                            : 'text-gray-700 hover:text-[#4591ce]'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-300 ${
                            activeMenu === item.name ? 'rotate-180' : ''
                          }`}
                        />
                        {itemIsActive && (
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-[#4591ce] to-[#fdcb16] rounded-full"></div>
                        )}
                      </button>
                    ) : (
                      <a 
                        href={item.link}
                        className={`flex items-center gap-1 transition-all duration-200 py-2 px-3 rounded-lg font-semibold text-sm cursor-pointer relative ${
                          itemIsActive 
                            ? 'text-[#4591ce]' 
                            : 'text-gray-600 hover:text-[#4591ce]'
                        }`}
                      >
                        <span>{item.name}</span>
                        {itemIsActive && (
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-[#4591ce] to-[#fdcb16] rounded-full"></div>
                        )}
                      </a>
                    )}

                    {/* Submenu Dropdown */}
                    {item.submenu && activeMenu === item.name && (
                      <div className="absolute top-full left-0 mt-1 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-slideDown z-50">
                        <div className="p-2">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subindex}
                              href={subitem.link}
                              className={`block px-4 py-3 rounded-lg transition-all duration-200 group cursor-pointer ${
                                isActive(subitem.link)
                                  ? 'bg-blue-50'
                                  : 'hover:bg-blue-50'
                              }`}
                              onClick={() => setActiveMenu(null)}
                            >
                              <div className={`font-bold transition-colors ${
                                isActive(subitem.link) 
                                  ? 'text-[#4591ce]' 
                                  : 'text-gray-900 group-hover:text-[#4591ce]'
                              }`}>
                                {subitem.name}
                                {isActive(subitem.link) && (
                                  <span className="ml-2 text-xs">●</span>
                                )}
                              </div>
                              {subitem.desc && (
                                <div className="text-sm text-gray-500 mt-0.5">
                                  {subitem.desc}
                                </div>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CTA Button - Voice Assistant Demo Trigger */}
            <div className="hidden xl:block flex-shrink-0">
              <button 
                onClick={handleOpenVoiceModal}
                className="group relative px-4 py-2 rounded-full font-semibold text-gray transition-all duration-300 hover:scale-105 hover:shadow-xl overflow-hidden cursor-pointer whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #fdcb16 0%, #fdcb16 100%)'
                }}
                title="Launch Voice Assistant Demo"
              >
                <span className="relative z-10 flex items-center gap-2 text-[14px]">
                  <Mic className="w-4 h-4" />
                  Talk to Superbot
                </span>
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #4591ce 0%, #fdcb16 100%)'
                  }}
                ></div>
              </button>
            </div>

            {/* Mobile Menu Button - Changed from lg to xl */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu - Changed from lg to xl */}
          {mobileOpen && (
            <div className="xl:hidden py-4 border-t border-gray-200 animate-slideDown bg-white">
              {menuItems.map((item, index) => {
                const itemIsActive = isActive(item.link) || hasActiveSubmenu(item.submenu);
                
                return (
                  <div key={index} className="mb-2">
                    {item.submenu ? (
                      <>
                        <button
                          onClick={() => setActiveMenu(activeMenu === item.name ? null : item.name)}
                          className={`w-full flex items-center justify-between py-3 px-4 rounded-lg transition-colors cursor-pointer font-semibold ${
                            itemIsActive
                              ? 'text-[#4591ce]'
                              : 'text-gray-600 hover:text-[#4591ce] hover:bg-gray-50'
                          }`}
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              activeMenu === item.name ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        {activeMenu === item.name && (
                          <div className="ml-4 mt-2 space-y-1 animate-slideDown bg-gray-50 rounded-lg p-2">
                            {item.submenu.map((subitem, subindex) => (
                              <a
                                key={subindex}
                                href={subitem.link}
                                className={`block px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                  isActive(subitem.link)
                                    ? 'bg-blue-50 text-[#4591ce]'
                                    : 'text-gray-600 hover:text-[#4591ce] hover:bg-white'
                                }`}
                              >
                                <div className="font-bold">
                                  {subitem.name}
                                  {isActive(subitem.link) && (
                                    <span className="ml-2 text-xs">●</span>
                                  )}
                                </div>
                                {subitem.desc && (
                                  <div className="text-xs text-gray-500 mt-1">{subitem.desc}</div>
                                )}
                              </a>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <a
                        href={item.link}
                        className={`block w-full py-3 px-4 rounded-lg transition-colors font-semibold cursor-pointer relative ${
                          itemIsActive
                            ? 'text-[#4591ce]'
                            : 'text-gray-600 hover:text-[#4591ce] hover:bg-gray-50'
                        }`}
                      >
                        {item.name}
                        {itemIsActive && (
                          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[#4591ce] to-[#fdcb16] rounded-r-full"></div>
                        )}
                      </a>
                    )}
                  </div>
                );
              })}
              <button 
                onClick={handleOpenVoiceModal}
                className="w-full mt-4 px-6 py-4 text-white text-sm font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #4591ce 0%, #fdcb16 100%)'
                }}
              >
                <Mic className="w-4 h-4" />
                Talk to Superbot
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Voice Assistant Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 animate-fadeIn backdrop-blur-[2px] bg-gray-900/10">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideUp">
            
            {/* Modal Header */}
            <div className="relative p-6 border-b border-gray-200">
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #4591ce 0%, #fdcb16 100%)'
                  }}
                >
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Talk to Superbot</h2>
                  <p className="text-sm text-gray-500">Experience AI voice assistant</p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {modalStep === 'phone' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Enter Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="Enter 10-digit mobile number"
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg"
                        maxLength={10}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      We'll send you a verification code via SMS
                    </p>
                  </div>

                  <button
                    onClick={handleSendOTP}
                    disabled={phoneNumber.length !== 10}
                    className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: phoneNumber.length === 10 
                        ? 'linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)'
                        : '#ccc'
                    }}
                  >
                    Send OTP
                  </button>
                </div>
              ) : modalStep === 'otp' ? (
                <div className="space-y-4">
                  {!isVoiceActive ? (
                    <>
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-2">
                          Enter Verification Code
                        </label>
                        <p className="text-sm text-gray-500 mb-4">
                          Code sent to +91 {phoneNumber}
                        </p>
                        
                        <div className="flex gap-2 justify-center mb-4">
                          {otp.map((digit, index) => (
                            <input
                              key={index}
                              id={`otp-${index}`}
                              type="text"
                              value={digit}
                              onChange={(e) => handleOtpChange(index, e.target.value)}
                              maxLength={1}
                              className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                            />
                          ))}
                        </div>

                        <button
                          onClick={() => setModalStep('phone')}
                          className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Change number
                        </button>
                      </div>

                      <button
                        onClick={handleVerifyOTP}
                        disabled={otp.join('').length !== 6}
                        className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                          background: otp.join('').length === 6
                            ? 'linear-gradient(135deg, #4591ce 0%, #3a7ab8 100%)'
                            : '#ccc'
                        }}
                      >
                        Verify & Start
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <div 
                        className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse"
                        style={{
                          background: 'linear-gradient(135deg, #4591ce 0%, #fdcb16 100%)'
                        }}
                      >
                        <Mic className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Voice Assistant Active
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Listening... Speak now
                      </p>
                      <div className="flex gap-2 justify-center mb-4">
                        <div className="w-2 h-8 bg-blue-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-12 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-16 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-12 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                        <div className="w-2 h-8 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                      </div>
                      <button
                        onClick={handleCloseModal}
                        className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors cursor-pointer"
                      >
                        End Session
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>

          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}