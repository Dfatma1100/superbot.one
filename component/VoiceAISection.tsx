import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export default function VoiceAISection() {
  const [selectedAudio, setSelectedAudio] = useState('buyer');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
 const BRAND_COLOR = '#4a7fc4';
   const GOLD_COLOR = '#d4af37';
     const [isVisible, setIsVisible] = useState(false);
     useEffect(() => {
         setIsVisible(true);
       }, []);
  const audioCategories = [
    {
      id: 'buyer',
      title: 'Pay Reminder Calls',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Payment-Reminders-1.wav',
      position: 'left-1'
    },
    {
      id: 'delivery',
      title: 'Do Promotional Activity',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/promotional-offers-english.mp3',
      position: 'left-2'
    },
    {
      id: 'demat',
      title: 'Verify your leads in real-time',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Lead-Verification.mp3',
      position: 'left-3'
    },
    {
      id: 'lead',
      title: 'Webinars and Conferences',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Overseas-drip.mp3',
      position: 'bottom'
    },
    {
      id: 'support',
      title: 'Provide 24/7 Helpline Support',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/edtech-24x7.mp3',
      position: 'right-1'
    },
    {
      id: 'appointment',
      title: 'Streamline the Enrollment Process',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/promote-application.wav',
      position: 'right-2'
    },
    {
      id: 'loan',
      title: 'Book Appointments',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Appointment-Booking-v1.mp3',
      position: 'right-3'
    },
    {
      id: 'feedback',
      title: 'Insurance Renewal',
      audio: 'https://d3lci9op0pb52q.cloudfront.net/site-static/files/shares/Voice-Over-Feedback.mp3',
      position: 'right-4'
    }
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const setAudioData = () => {
      setDuration(audio.duration);
    };

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime);
    };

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
  }, [selectedAudio]);

  const handleCategoryClick = (categoryId) => {
    if (selectedAudio === categoryId && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setSelectedAudio(categoryId);
      setIsPlaying(false);
      setCurrentTime(0);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
          setIsPlaying(true);
        }
      }, 100);
    }
  };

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

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const seekTime = (e.target.value / 100) * duration;
    audio.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;
  const selectedCategory = audioCategories.find(cat => cat.id === selectedAudio);

  const getPositionStyle = (position) => {
    const styles = {
      'left-1': { top: '22%', left: '12%' },
      'left-2': { top: '38%', left: '8%' },
      'left-3': { top: '54%', left: '15%' },
      'bottom': { bottom: '8%', left: '50%', transform: 'translateX(-50%)' },
      'right-1': { top: '22%', right: '12%' },
      'right-2': { top: '38%', right: '8%' },
      'right-3': { top: '50%', right: '15%' },
      'right-4': { top: '64%', right: '12%' }
    };
    return styles[position] || {};
  };

  return (
    <section className="pb-10 pt-40  bg-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://uploads.superbot.one/site-static/files/shares/testimonial-bg-1-light-v1.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
          <header className={`text-center mb-4 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
             Largest Scale{' '}
            <span style={{ color: BRAND_COLOR }}>Voice AI </span>{' '}
            <span style={{ color: GOLD_COLOR }}>That Speaks India</span>
          </h1>
          <div className="w-20 h-1 mx-auto rounded-full mb-6 shimmer-line" style={{ backgroundColor: BRAND_COLOR }}></div>
        
        </header>
        

        {/* Main Interactive Area */}
        <div className="relative mx-auto" style={{ minHeight: '600px', maxWidth: '1200px' }}>
          
          {/* Desktop: Scattered Buttons Around Center */}
          <div className="hidden lg:block">
            {audioCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`absolute px-6 py-3 rounded-full border-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                  selectedAudio === category.id
                    ? 'bg-[#4591CE] border-[#4591CE] text-white shadow-lg shadow-[#4591CE]/30 scale-105'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-[#4591CE]/10 hover:border-[#4591CE] hover:scale-105'
                }`}
                style={getPositionStyle(category.position)}
              >
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                  selectedAudio === category.id && isPlaying ? 'bg-green-400 animate-pulse' : 'bg-slate-400'
                }`}></span>
                {category.title}
              </button>
            ))}
          </div>

          {/* Mobile: Grid Layout */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {audioCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-6 py-4 rounded-xl border-2 font-medium text-sm transition-all duration-300 ${
                  selectedAudio === category.id
                    ? 'bg-[#4591CE] border-[#4591CE] text-white shadow-lg shadow-[#4591CE]/30'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-[#4591CE]/10 hover:border-[#4591CE]'
                }`}
              >
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                  selectedAudio === category.id && isPlaying ? 'bg-green-400 animate-pulse' : 'bg-purple-400'
                }`}></span>
                {category.title}
              </button>
            ))}
          </div>

          {/* Center: Audio Player with Glow */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center">
            <audio ref={audioRef} src={selectedCategory?.audio} preload="metadata" />
            
            {/* Glow Effect */}
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-[#4591ce] to-[#fdcb16] rounded-full blur-3xl opacity-60 animate-pulse"></div>
              
              {/* White Card with Call Icon */}
              <div className="relative bg-gradient-to-br from-orange-100 via-pink-50 to-yellow-50 rounded-3xl p-8 shadow-2xl border-4 border-orange-200/50">
                {/* Call Icon */}
                <div className="flex flex-col items-center mb-4">
                  <div className="mb-3 text-4xl">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4591CE' }}>
                      <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="text-slate-800 font-semibold text-sm">
                    {isPlaying ? 'Stop Call' : 'Try Call'}
                  </div>
                </div>

                {/* Waveform */}
                <div className="flex gap-1.5 items-center justify-center h-20 mb-4">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 bg-slate-900 rounded-full transition-all duration-300 ${
                        isPlaying ? 'animate-pulse' : ''
                      }`}
                      style={{
                        height: `${Math.random() * 50 + 20}px`,
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
                
                {/* Play/Pause Button */}
                <button
                  onClick={togglePlayPause}
                  className="w-16 h-16 bg-gradient-to-r from-[#4591ce] to-[#fdcb16] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 mx-auto"
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7" fill="white" />
                  ) : (
                    <Play className="w-7 h-7 ml-1" fill="white" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Audio Player */}
          <div className="lg:hidden bg-gradient-to-br from-orange-200 to-pink-200 rounded-3xl p-6 shadow-xl">
            <audio ref={audioRef} src={selectedCategory?.audio} preload="metadata" />
            
            <div className="flex gap-1.5 items-center justify-center h-20 mb-4">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 bg-black rounded-full transition-all duration-300 ${
                    isPlaying ? 'animate-pulse' : ''
                  }`}
                  style={{
                    height: `${Math.random() * 50 + 20}px`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
            
            <button
              onClick={togglePlayPause}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl mx-auto mb-4"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-purple-600" fill="currentColor" />
              ) : (
                <Play className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" />
              )}
            </button>

            {/* Progress Bar */}
            <div className="space-y-2 mb-4">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #4591ce ${progress}%, rgba(255,255,255,0.3) ${progress}%)`,
                }}
              />
              <div className="flex justify-between text-xs text-black/70">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {selectedCategory && (
              <div className="px-4 py-3 bg-white/90 rounded-xl">
                <p className="text-slate-800 text-sm text-center font-medium">
                  {selectedCategory.title}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Book Demo Button */}
        {/* <div className="flex justify-center">
          <a
            href="/schedule-demo"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#4591CE] text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <span>Book a Demo</span>
            <svg width="20" height="20" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M16.5805 11.518L12.2904 7.23106C11.8904 6.83136 11.8904 6.20182 12.2894 5.81211C12.6794 5.41241 13.3094 5.41241 13.7094 5.81111L19.7094 11.8067C19.9603 12.051 20.0498 12.4029 19.9778 12.7266C19.9264 12.9652 19.789 13.1729 19.6 13.3154L13.6995 19.2114C13.5095 19.3913 13.2495 19.5012 12.9895 19.5012L12.9995 19.5122C12.7295 19.5122 12.4695 19.4023 12.2895 19.2224C11.8895 18.8327 11.8895 18.1932 12.2795 17.8035V17.7935L16.5596 13.5165H5C4.44 13.5165 4 13.0669 4 12.5173C4 11.9577 4.44 11.518 5 11.518H16.5805Z" fill="white"/>
            </svg>
          </a>
        </div> */}
      </div>
    </section>
  );
}