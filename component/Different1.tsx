import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Sparkles } from 'lucide-react';

const LinguisticRealityPremium = () => {
  const [activeTab, setActiveTab] = useState('competitor');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
const [isVisible, setIsVisible] = useState(false);
  const audioData = {
    competitor: {
      title: 'Competitor',
      subtitle: 'Pure Hindi Translation',
      example: 'आपका ई-एम-आई जो पंद्रह हज़ार रुपये का है...',
      audio: 'https://example.com/competitor-audio.mp3', // Replace with actual URL
      color: '#6B7280',
      bgColor: '#F9FAFB',
      borderColor: '#E5E7EB'
    },
    superbot: {
      title: 'Superbot',
      subtitle: 'Natural Hinglish Flow',
      example: 'Aapki EMI jo 15000 rupees ki hai...',
      audio: 'https://example.com/superbot-audio.mp3', // Replace with actual URL
      color: '#4591CE',
      bgColor: '#EEF4FF',
      borderColor: '#4591CE'
    }
  };

  const currentAudio = audioData[activeTab];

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

  const handleTabChange = (tab) => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
    setActiveTab(tab);
    setCurrentTime(0);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
            <Volume2 className="w-4 h-4 text-blue-600" strokeWidth={2} />
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              Audio Proof
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-6 tracking-tight leading-tight">
            We Don't Just Translate.
            <br />
            <span className="text-blue-600">We Conversate.</span>
          </h1>
          
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Listen to the difference. One sounds robotic. The other sounds human.
          </p>
        </div>

        {/* Toggle Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 rounded-2xl p-1.5 border border-gray-200">
            <button
              onClick={() => handleTabChange('competitor')}
              className={`px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'competitor'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Others
            </button>
            <button
              onClick={() => handleTabChange('superbot')}
              className={`px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'superbot'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Superbot
            </button>
          </div>
        </div>

        {/* Audio Player Card */}
        <div 
          className="border-2 rounded-3xl p-10 transition-all duration-500"
          style={{ 
            backgroundColor: currentAudio.bgColor,
            borderColor: currentAudio.borderColor
          }}
        >
          <audio ref={audioRef} src={currentAudio.audio} preload="metadata" />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-1">
                {currentAudio.title}
              </h3>
              <p 
                className="text-sm font-medium"
                style={{ color: currentAudio.color }}
              >
                {currentAudio.subtitle}
              </p>
            </div>
            <div className="text-4xl">
              {activeTab === 'competitor' ? '🤖' : '✨'}
            </div>
          </div>

          {/* Example Text */}
          <div className="mb-8">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              Example
            </div>
            <div 
              className="text-2xl font-medium leading-relaxed p-6 rounded-2xl border-2"
              style={{ 
                backgroundColor: activeTab === 'competitor' ? '#F3F4F6' : 'rgba(69, 145, 206, 0.08)',
                borderColor: activeTab === 'competitor' ? '#E5E7EB' : 'rgba(69, 145, 206, 0.2)',
                color: '#1F2937'
              }}
            >
              {currentAudio.example}
            </div>
          </div>

          {/* Audio Visualizer */}
          <div 
            className="mb-8 rounded-2xl p-8"
            style={{ 
              backgroundColor: activeTab === 'competitor' ? '#F3F4F6' : 'rgba(69, 145, 206, 0.08)'
            }}
          >
            <div className="flex items-end justify-center gap-1.5 h-24">
              {[...Array(32)].map((_, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: currentAudio.color,
                    height: isPlaying 
                      ? `${Math.sin((i + currentTime * 10) * 0.3) * 40 + 50}%`
                      : '25%',
                    opacity: isPlaying ? 0.8 : 0.3,
                    transition: `height 0.15s ease-in-out`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Play Button */}
            <button
              onClick={togglePlayPause}
              className="w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              style={{ 
                backgroundColor: currentAudio.color,
                color: 'white'
              }}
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
        </div>

        {/* Insight Section */}

        
        <div className={`relative max-w-5xl mx-auto mt-10 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
  {/* Gradient Blur Background */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-10"></div>

  {/* Main Card */}
  <div 
    className="relative backdrop-blur-xl rounded-3xl p-10 lg:p-12 border-2 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-white bg-cover bg-center"
    style={{
      borderColor: '#fff',
      backgroundImage: "url('https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png')"
    }}
  >
    {/* Text Content */}
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-2xl mb-6 mx-auto">
        <Sparkles className="w-8 h-8 text-gray-900" strokeWidth={2} />
      </div>
      
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 leading-tight">
             The Secret?
            <br />
            <span style={{ color: '#4591ce' }}>We Embrace Code-Switching</span>
          </h2>
      {/* <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
        The Secret? We Embrace Code-Switching
      </h3> */}
      
      <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
        Real people code-switch between Hindi and English naturally. Traditional AI treats this as an error.{' '}
        <span className="font-semibold text-yellow-500">Superbot treats it as the default</span>.{' '}
        That's why our conversations feel human, not scripted.
      </p>
    </div>

    {/* Stats Grid */}
   
  </div>
</div>

        

      </div>
    </section>
  );
};

export default LinguisticRealityPremium;