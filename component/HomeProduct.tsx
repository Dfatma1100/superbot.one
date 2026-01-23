import React from "react";
import { Phone, Headphones, MessageSquare, ArrowRight } from "lucide-react";

const TrinitySection = () => {
  const cardBg = {
    backgroundImage: "url('/assets/img/HERO-BG.webp')",
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
             The <span style={{ color: '#4591ce' }}>Trinity</span>
          </h2>
          <p className="text-2xl text-gray-500 max-w-2xl">
            Three distinct products working in perfect harmony
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* CARD 1 */}
          <div
            className="md:col-span-7 rounded-3xl overflow-hidden relative
            bg-cover bg-center shadow-xl group
            hover:shadow-2xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-12 text-white">
              <div className="mb-8">
                <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <Phone className="w-8 h-8 text-white" />
                </div>
              </div>

              <p className="text-sm uppercase tracking-wider text-white/70 mb-4">
                Telephonic Agent
              </p>

              <h3 className="text-4xl md:text-5xl font-bold mb-6">
                Your Best Tele-Caller is Artificial.
              </h3>

              <p className="text-white/80 mb-8">
                Inbound. Outbound. Zero Downtime.
              </p>

              <div className="flex items-center gap-3 text-white">
                <span className="text-sm font-medium">View more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div
            className="md:col-span-5 rounded-3xl overflow-hidden relative
            bg-cover bg-center shadow-xl group
            hover:shadow-2xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-12 text-white">
              <div className="mb-8">
                <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
              </div>

              <p className="text-sm uppercase tracking-wider text-white/70 mb-4">
                Voice Assistant
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                The Concierge for Your Website.
              </h3>

              <p className="text-white/80 mb-8">
                Don’t just browse. Command.
              </p>

              <div className="flex items-center gap-3 text-white">
                <span className="text-sm font-medium">View more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div
            className="md:col-span-12 rounded-3xl overflow-hidden relative
            bg-cover bg-center shadow-xl group
            hover:shadow-2xl transition-all duration-500"
            style={cardBg}
          >
            <div className="absolute inset-0 bg-[#4591CE]/85"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            <div className="relative z-10 p-12 text-white md:flex md:items-center md:justify-between">
              <div className="md:max-w-2xl">
                <div className="mb-8">
                  <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>
                </div>

                <p className="text-sm uppercase tracking-wider text-white/70 mb-4">
                  Chatbot
                </p>

                <h3 className="text-4xl md:text-5xl font-bold mb-6">
                  The Omnichannel Connector.
                </h3>

                <p className="text-white/80 mb-8">
                  Web & WhatsApp. Synced perfectly.
                </p>

                <div className="flex items-center gap-3 text-white">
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
