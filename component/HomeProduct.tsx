import React from "react";
import { Phone, Headphones, MessageSquare, ArrowRight } from "lucide-react";

const TrinitySection = () => {
  const cardBg = {
    backgroundImage: "url('/assets/img/HERO-BG.webp')",
  };

  return (
    <section className="py-10 px-6 bg-white">
      <div className="container mx-auto px-6 relative z-10">

        {/* Header - Compact */}
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
             The <span style={{ color: '#4591ce' }}>Trinity</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl">
            Three distinct products working in perfect harmony
          </p>
        </div>

        {/* Cards - Compact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* CARD 1 - Compact */}
          <div
            className="md:col-span-7 rounded-2xl overflow-hidden relative
            bg-cover bg-center shadow-lg group
            hover:shadow-xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-8 text-white">
              <div className="mb-5">
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center">
                  <Phone className="w-7 h-7 text-white" />
                </div>
              </div>

              <p className="text-xs uppercase tracking-wider text-white/70 mb-3">
                Telephonic Agent
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Your Best Tele-Caller is Artificial.
              </h3>

              <p className="text-white/80 mb-5 text-base">
                Inbound. Outbound. Zero Downtime.
              </p>

              <div className="flex items-center gap-2 text-white">
                <span className="text-sm font-medium">View more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* CARD 2 - Compact */}
          <div
            className="md:col-span-5 rounded-2xl overflow-hidden relative
            bg-cover bg-center shadow-lg group
            hover:shadow-xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-8 text-white">
              <div className="mb-5">
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center">
                  <Headphones className="w-7 h-7 text-white" />
                </div>
              </div>

              <p className="text-xs uppercase tracking-wider text-white/70 mb-3">
                Voice Assistant
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                The Concierge for Your Website.
              </h3>

              <p className="text-white/80 mb-5 text-base">
                Don't just browse. Command.
              </p>

              <div className="flex items-center gap-2 text-white">
                <span className="text-sm font-medium">View more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* CARD 3 - Compact */}
          <div
            className="md:col-span-12 rounded-2xl overflow-hidden relative
            bg-cover bg-center shadow-lg group
            hover:shadow-xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-8 text-white md:flex md:items-center md:justify-between">
              <div className="md:max-w-2xl">
                <div className="mb-5">
                  <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-7 h-7 text-white" />
                  </div>
                </div>

                <p className="text-xs uppercase tracking-wider text-white/70 mb-3">
                  Chatbot
                </p>

                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  The Omnichannel Connector.
                </h3>

                <p className="text-white/80 mb-5 text-base">
                  Web & WhatsApp. Synced perfectly.
                </p>

                <div className="flex items-center gap-2 text-white">
                  <span className="text-sm font-medium">View more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrinitySection;