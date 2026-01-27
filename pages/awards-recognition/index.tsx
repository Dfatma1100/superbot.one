import React from "react";
import { Award, Sparkles } from "lucide-react";
import { useSEO } from "../../src/utils/useSEO";
export default function AwardsPage() {
  useSEO({
    title: "Awards and Recognitions | Voice AI That Speaks India | Superbot",
    description: "We are a leading Conversational AI Platform &amp;amp; are committed to providing exceptional products &amp;amp; services. This has led to several awards &amp;amp; recognitions.",
    keywords: ["Superbot", "Voice AI That Speaks India", "About", "Technology", "India", "aivoicebot", "voicebot"],
    // image: "https://superbot.one/assets/img/og-about.jpg",  // 👈 Ya image URL
    url: "https://superbot.one/awards-recognition"
  });
  
  const awards = [
    {
      title: "ISO/IEC 27001:2013",
      description: "Certified as per ISO/IEC 27001:2013 recognition of Outstanding Professional Achievement and contribution in Nation Building",
      image: "assets/awards/iso-certificate.png",
      color: "indigo",
      height: 584
    },
    {
      title: "Indian Achievers Forum",
      description: "Awarded as the most promising company in recognition of Outstanding Professional Achievement and contribution in Nation Building",
      image: "/assets/awards/Outstanding-Professional.jpg",
      color: "yellow",
      height: 584
    },
    {
      title: "New Normal Education 2022",
      description: "Awarded for Outstanding Innovation in AI-ML 2022 during the New Normal Education, Leadership, Summit and Awards organized by Autodidact Media",
      image: "/assets/awards/AI-ML-2022.jpg",
      color: "violet",
     height: 584
    },
    {
      title: "Startup India Initiative",
      description: "Recognized as a part of Startup India Initiative by Department of Industrial Policy and Promotion, Government of India",
      image: "/assets/awards/India-Initiative.png",
      color: "indigo",
     height: 584
    },
    {
      title: "ISO 9001:2015",
      description: "Certified as per ISO 9001:2015",
      image: "/assets/awards/iso-certificate900.jpg",
      color: "yellow",
      height: 584
    },
    {
      title: "New Normal Education 2021",
      description: "Awarded for Outstanding Innovation in AI-ML 2021 during the New Normal Education, Leadership, Summit and Awards organized by Autodidact Media",
      image: "/assets/awards/AI-ML-20221.png",
      color: "violet",
      height: 584
    },
    {
      title: "40:40 Observer Leadership",
      description: "Exemplary Leadership in Indian Census Ecosystem Award during 40under40 by Observer Research Foundation",
      image: "/assets/awards/40-under-40.jpg",
      color: "indigo",
      height: 400
    },
    {
      title: "CEO Magazine Best Consultants",
      description: "Honored Under 30 Best Consultants to watch in 2019 by the CEO Magazine",
      image: "/assets/awards/ceo-magzine.jpg",
      color: "yellow",
      height: 400
    },
    {
      title: "PoSH Training Certificate",
      description: "Award for Training in PoSH (for prevention of Sexual Harassment)",
      image: "/assets/awards/awards-1024x806.jpg",
      color: "violet",
       height: 400
    },
    {
      title: "Companies in Focus 2019",
      description: "Appreciated under Companies in Focus 2019 by Business Connect",
      image: "/assets/awards/certificate-v4.jpg",
      color: "indigo",
       height: 400
    },
    {
      title: "ChatBot Development Strategy",
      description: "Awarded as 10 Most Promising ChatBot Development Solution Providers by Silicon India",
      image: "/assets/awards/chatbot-1024x736.jpg",
      color: "yellow",
      height: 400
    }
  ];

  const getColorClasses = (color:any) => {
    const colors = {
      indigo: "before:border-[#4591ce] md:hover:shadow-indigo-700/40",
      violet: "before:border-[#4591ce] md:hover:shadow-violet-700/40",
      yellow: "before:border-[#fdcb16] md:hover:shadow-yellow-600/40"
    };
    return colors[color as keyof typeof colors] || colors.indigo;
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-[#4591ce]/10">
      {/* --- HERO BANNER --- */}
     

      <header className="relative pt-12 pb-24 overflow-hidden bg-[#4591CE] text-white">
              {/* Banner Image as Background */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/assets/background-img.jpg"
                  alt="Voice AI That Speaks India."
                  className="w-full h-full object-cover opacity-50"
                />
                {/* Subtle dark gradient for text clarity */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
              </div>
      
              <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4591ce]/20 text-[#4591ce] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#4591ce]/30 backdrop-blur-md">
                    <Sparkles size={12} /> Excellence & Recognition
                  </div>
                  <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
                    Awards and  <br />
                    <span className="text-[#4591ce]">Recognition</span>
                  </h1>
                  <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                   Celebrating our journey of innovation and excellence in AI-powered solutions for Bharat.
                  </p>
                </div>
              </div>
            </header>

      {/* --- AWARDS GRID --- */}
      <main className="container mx-auto px-6 -mt-12 relative z-20 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <article
              key={index}
              className={`
                border-2 p-5 group rounded-4xl border-black relative
                before:absolute before:size-24
                before:border-t-[10px] before:border-l-[10px]
                before:rounded-tl-4xl
                before:-inset-[5px]
                md:hover:shadow-xl
                duration-300
                ${getColorClasses(award.color)}
              `}
              style={{ height: `${award.height}px` }}
            >
              <div className="bg-white duration-300 p-2 shadow-xl shadow-black/20 md:group-hover:shadow-black/0 rounded-3xl h-full">
                <div className="flex flex-col gap-3 h-full">
                  {/* Award Image Container */}
                  <div 
                    className="w-full overflow-hidden rounded-2xl bg-slate-50 flex items-center justify-center flex-1"
                  >
                    <img
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-contain p-3"
                    />
                  </div>

                  {/* Award Content */}
                  <div className="p-3">
                    <h3 className="md:text-xl sm:text-lg text-base font-medium leading-6 mb-2">
                      {award.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5 group-hover:text-gray-800 transition-colors duration-300">{award.description}</p>
                    {/* <p className="sm:text-base text-[12px] leading-6 line-clamp-4 text-ellipsis text-slate-400">
                      {award.description}
                    </p> */}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        
      </main>
    </div>
  );
}