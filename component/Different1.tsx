import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Sparkles, CheckCircle, XCircle } from 'lucide-react';

const LinguisticRealityPremiumV2 = () => {
  const [activeTab, setActiveTab] = useState('superbot');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const audioData = {
    competitor: {
      title: 'Others',
      subtitle: 'Pure Hindi Translation',
      example: 'आपका ई-एम-आई जो पंद्रह हज़ार रुपये का है...',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Payment-Reminders-1.wav',
      color: '#6B7280',
      bgColor: '#F9FAFB',
      borderColor: '#E5E7EB',
      issues: ['Sounds robotic', 'Unnatural pronunciation', 'Hard to understand']
    },
    superbot: {
      title: 'Superbot',
      subtitle: 'Natural Hinglish Flow',
      example: 'Aapki EMI jo 15000 rupees ki hai...',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/promotional-offers-english.mp3',
      color: '#4591CE',
      bgColor: '#EEF4FF',
      borderColor: '#4591CE',
      benefits: ['Sounds natural', 'Smooth pronunciation', 'Easy to understand']
    }
  };

  const currentAudio = audioData[activeTab];
  const isSuperbot = activeTab === 'superbot';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const setAudioData = () => setDuration(audio.duration);
    const setAudioTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeTab]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTabChange = (tab: string) => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
    setActiveTab(tab);
    setCurrentTime(0);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section className="py-16 px-6 bg-white">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>

      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header - Compact */}
        <div className={`text-center mb-10 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-4">
            <Volume2 className="w-4 h-4" style={{ color: '#4591ce' }} strokeWidth={2} />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4591ce' }}>
              Audio Comparison
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
            We Don't Just Translate.
            <br />
            <span style={{ color: '#4591ce' }}>We Conversate.</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Listen to the difference. One sounds robotic. The other sounds human.
          </p>
        </div>

        {/* Toggle Tabs - Compact */}
        <div className={`flex justify-center mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex bg-gray-100 rounded-xl p-1 border border-gray-200 shadow-sm">
            <button
              onClick={() => handleTabChange('competitor')}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activeTab === 'competitor'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Others
            </button>
            <button
              onClick={() => handleTabChange('superbot')}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activeTab === 'superbot'
                  ? 'text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              style={activeTab === 'superbot' ? { backgroundColor: '#4591ce', boxShadow: '0 4px 6px -1px rgba(69, 145, 206, 0.2)' } : {}}
            >
              Superbot
            </button>
          </div>
        </div>

        {/* Main Content Grid - Compact */}
        <div className={`grid lg:grid-cols-2 gap-6 mb-10 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          
          {/* Audio Player Card - Compact */}
          <div 
            className="border-2 rounded-2xl p-6 transition-all duration-500 shadow-lg"
            style={{ 
              backgroundColor: currentAudio.bgColor,
              borderColor: currentAudio.borderColor
            }}
          >
            <audio ref={audioRef} src={currentAudio.audio} preload="metadata" />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {currentAudio.title}
                </h3>
                <p 
                  className="text-xs font-medium"
                  style={{ color: currentAudio.color }}
                >
                  {currentAudio.subtitle}
                </p>
              </div>
              <div className="w-15 h-15">
                {isSuperbot ? (
                  <img 
                    src="/assets/mascot.png" 
                    alt="Superbot"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-3xl">🤖</span>
                )}
              </div>
            </div>

            {/* Example Text */}
            <div className="mb-4">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                Example
              </div>
              <div 
                className="text-base font-medium leading-relaxed p-4 rounded-xl border-2"
                style={{ 
                  backgroundColor: isSuperbot ? 'rgba(69, 145, 206, 0.08)' : '#F3F4F6',
                  borderColor: isSuperbot ? 'rgba(69, 145, 206, 0.2)' : '#E5E7EB',
                  color: '#1F2937'
                }}
              >
                "{currentAudio.example}"
              </div>
            </div>

            {/* Audio Visualizer - Compact */}
            <div 
              className="mb-4 rounded-xl p-4 border-2"
              style={{ 
                backgroundColor: isSuperbot ? 'rgba(69, 145, 206, 0.08)' : '#F3F4F6',
                borderColor: isSuperbot ? 'rgba(69, 145, 206, 0.2)' : '#E5E7EB'
              }}
            >
              {isSuperbot && isPlaying ? (
                <div className="h-16 flex items-center justify-center">
                  <img 
                    src="https://uploads.superbot.one/site-static/files/shares/supbot.gif" 
                    alt="Audio waveform"
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex items-end justify-center gap-1 h-16">
                  {[...Array(32)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: currentAudio.color,
                        height: isPlaying && !isSuperbot
                          ? `${Math.abs(Math.sin((i + currentTime * 10) * 0.3)) * 60 + 30}%`
                          : '25%',
                        opacity: isPlaying && !isSuperbot ? 0.8 : 0.3
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Play Button - Compact */}
            <button
              onClick={togglePlayPause}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] mb-3"
              style={{ 
                backgroundColor: currentAudio.color,
                color: 'white'
              }}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5" fill="white" />
                  Pause Audio
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" fill="white" />
                  Play Audio
                </>
              )}
            </button>

            {/* Progress Bar - Compact */}
            {duration > 0 && (
              <div className="space-y-1.5">
                <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="absolute h-full rounded-full transition-all duration-150"
                    style={{ 
                      width: `${progress}%`,
                      backgroundColor: currentAudio.color
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-500">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Info Panel - Compact */}
          <div className="space-y-4">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-semibold text-xs ${
              isSuperbot
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {isSuperbot ? (
                <>
                  <CheckCircle className="w-4 h-4" strokeWidth={2.5} />
                  Natural
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" strokeWidth={2.5} />
                  Robotic
                </>
              )}
            </div>

            {/* Features List - Compact */}
            <div className={`border-2 rounded-xl p-5 ${
              isSuperbot
                ? 'border-gray-200'
                : 'bg-gray-50 border-gray-200'
            }`}
            style={isSuperbot ? { backgroundColor: 'rgba(69, 145, 206, 0.08)', borderColor: 'rgba(69, 145, 206, 0.3)' } : {}}
            >
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                {isSuperbot ? 'Why It Works' : 'The Problems'}
              </div>
              <div className="space-y-2.5">
                {(isSuperbot ? currentAudio.benefits : currentAudio.issues).map((item:any, idx:any) => (
                  <div key={idx} className="flex items-start gap-2">
                    {isSuperbot ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    )}
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats - Compact */}
            <div className="grid grid-cols-2 gap-3">
              <div className={`p-4 rounded-xl border-2 ${
                isSuperbot
                  ? 'border-gray-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
              style={isSuperbot ? { backgroundColor: 'rgba(69, 145, 206, 0.08)', borderColor: 'rgba(69, 145, 206, 0.3)' } : {}}
              >
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {isSuperbot ? '100%' : '60%'}
                </div>
                <div className="text-xs text-gray-600">Natural Flow</div>
              </div>
              <div className={`p-4 rounded-xl border-2 ${
                isSuperbot
                  ? 'border-gray-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
              style={isSuperbot ? { backgroundColor: 'rgba(69, 145, 206, 0.08)', borderColor: 'rgba(69, 145, 206, 0.3)' } : {}}
              >
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {isSuperbot ? '95%' : '45%'}
                </div>
                <div className="text-xs text-gray-600">Understanding</div>
              </div>
            </div>
          </div>
        </div>

        {/* Insight Section - Compact */}
        <div className={`relative max-w-5xl mx-auto ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {/* Gradient Blur Background */}
          <div className="absolute inset-0 rounded-2xl blur-2xl opacity-10" style={{ background: 'linear-gradient(to right, #4591ce, #60a5e0, #4591ce)' }}></div>

          {/* Main Card - Compact */}
          <div 
            className="relative backdrop-blur-sm rounded-2xl p-6 lg:p-8 border-2 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white bg-cover bg-center"
            style={{
              borderColor: '#E5E7EB',
              backgroundImage: "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')"
            }}
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl mb-4 shadow-lg">
                <Sparkles className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                The Secret?
                <br />
                <span style={{ color: '#4591ce' }}>We Embrace Code-Switching</span>
              </h2>
              
              <p className="text-base text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Real people code-switch between Hindi and English naturally. Traditional AI treats this as an error.{' '}
                <span className="font-bold" style={{ color: '#f59e0b' }}>Superbot treats it as the default</span>.{' '}
                That's why our conversations feel human, not scripted.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LinguisticRealityPremiumV2;