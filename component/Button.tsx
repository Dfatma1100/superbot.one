import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CleanAnimatedButton() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <button
        className="group relative px-8 py-4 rounded-2xl font-bold text-lg
                   transition-all duration-300 ease-out
                   hover:scale-105 active:scale-95
                   inline-flex items-center gap-3
                   overflow-hidden shadow-2xl hover:shadow-purple-500/50"
      >
        {/* Animated Gradient Background */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 animate-gradient"
        />

        {/* Glow Effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 bg-pink-500"
        />

        {/* Shine Effect */}
        <div
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Sparkle Icon */}
        <Sparkles className="relative z-10 w-5 h-5 text-yellow-300 animate-pulse" />

        {/* Button Text */}
        <span className="relative z-10 text-white font-extrabold tracking-wide">
          Connect for your free demo now!
        </span>
        
        {/* Arrow */}
        <ArrowRight
          className="relative z-10 w-5 h-5 text-white group-hover:translate-x-2 transition-transform duration-300"
        />
      </button>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 100%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}