import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

const LinguisticRealityWithGif = () => {
  const [activeTab, setActiveTab] = useState('superbot');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const audioData = {
    competitor: {
      title: 'Competitor',
      badge: 'Robotic',
      example: 'आपका ई-एम-आई जो पंद्रह हज़ार रुपये का है...',
      description: 'Pure Hindi translation',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Payment-Reminders-1.wav',
      issues: ['Sounds unnatural', 'Hard to understand', 'Robotic pronunciation']
    },
    superbot: {
      title: 'Superbot',
      badge: 'Natural',
      example: 'Aapki EMI jo 15000 rupees ki hai...',
      description: 'Natural Hinglish conversation',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/promotional-offers-english.mp3',
      benefits: ['Sounds natural', 'Easy to understand', 'Human-like flow']
    }
  };

  const current = audioData[activeTab];
  const isSuperbot = activeTab === 'superbot';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleLoadedData = () => setDuration(audio.duration);
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeTab]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const switchTab = (tab) => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
    setActiveTab(tab);
    setCurrentTime(0);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
            <Volume2 className="w-4 h-4 text-blue-600" strokeWidth={2} />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Audio Comparison
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            We Don't Just Translate.
            <br />
            <span className="text-blue-600">We Conversate.</span>
          </h1>
          
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Listen to the difference between robotic translation and natural conversation
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex gap-2 p-1.5 bg-gray-100 rounded-2xl border border-gray-200">
            <button
              onClick={() => switchTab('competitor')}
              className={`px-10 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === 'competitor'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Competitor
            </button>
            <button
              onClick={() => switchTab('superbot')}
              className={`px-10 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === 'superbot'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600'
              }`}
            >
              Superbot
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          
          {/* Audio Player Side */}
          <div>
            <audio ref={audioRef} src={current.audio} preload="metadata" />
            
            {/* Badge & Title */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">
                  {current.title}
                </h3>
                <p className={`text-sm font-medium ${isSuperbot ? 'text-blue-600' : 'text-gray-500'}`}>
                  {current.description}
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full font-semibold text-sm ${
                isSuperbot 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {current.badge}
              </div>
            </div>

            {/* Waveform with GIF or Static */}
            <div className={`rounded-3xl p-8 mb-8 border-2 ${
              isSuperbot 
                ? 'bg-blue-50 border-blue-200' 
                : 'bg-gray-50 border-gray-200'
            }`}>
              {isSuperbot && isPlaying ? (
                // Animated GIF for Superbot when playing
                <div className="h-32 flex items-center justify-center">
                  <img 
                    src="https://uploads.superbot.one/site-static/files/shares/supbot.gif" 
                    alt="Audio waveform"
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                // Static bars for Competitor or when paused
                <div className="flex items-end justify-center gap-1.5 h-32">
                  {[...Array(40)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-full transition-all"
                      style={{
                        backgroundColor: isSuperbot ? '#3B82F6' : '#9CA3AF',
                        height: isPlaying && !isSuperbot
                          ? `${Math.abs(Math.sin((i + currentTime * 10) * 0.4)) * 70 + 20}%`
                          : '25%',
                        opacity: isPlaying && !isSuperbot ? 0.8 : 0.3
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Play Button */}
            <button
              onClick={togglePlay}
              className={`w-full flex items-center justify-center gap-3 px-8 py-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] mb-6 ${
                isSuperbot
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-6 h-6" fill="white" />
                  Pause Audio
                </>
              ) : (
                <>
                  <Play className="w-6 h-6" fill="white" />
                  Play Audio
                </>
              )}
            </button>

            {/* Progress Bar */}
            {duration > 0 && (
              <div className="space-y-2">
                <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="absolute h-full rounded-full transition-all"
                    style={{ 
                      width: `${progress}%`,
                      backgroundColor: isSuperbot ? '#3B82F6' : '#374151'
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm font-medium text-gray-500">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Info Side */}
          <div className="space-y-8">
            {/* Example Text */}
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                Example
              </div>
              <div className={`text-3xl font-medium leading-relaxed p-6 rounded-2xl border-2 ${
                isSuperbot
                  ? 'bg-blue-50 border-blue-200 text-gray-900'
                  : 'bg-gray-50 border-gray-200 text-gray-900'
              }`}>
                "{current.example}"
              </div>
            </div>

            {/* Features/Issues */}
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                {isSuperbot ? 'Why It Works' : 'The Problem'}
              </div>
              <div className="space-y-3">
                {(isSuperbot ? current.benefits : current.issues).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isSuperbot ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        isSuperbot ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                    </div>
                    <span className="text-base text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Insight Box */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-2xl mb-6">
            <span className="text-3xl">💡</span>
          </div>
          
          <h3 className="text-3xl font-bold text-white mb-4">
            The Secret? We Embrace Code-Switching
          </h3>
          
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Real people code-switch between Hindi and English naturally. Traditional AI treats this as an error.{' '}
            <span className="font-bold text-yellow-400">Superbot treats it as the default</span>.{' '}
            That's why our conversations feel human, not scripted.
          </p>
        </div>

      </div>
    </section>
  );
};

export default LinguisticRealityWithGif;