import React, { useState } from "react";
import { Newspaper, Calendar, ArrowRight } from "lucide-react";
import { useSEO } from "../../src/utils/useSEO";
export default function NewsMediaPage() {
  const [itemsToShow, setItemsToShow] = useState(8);
 useSEO({
  title: "Media and Press Releases | Voice AI That Speaks India | Superbot",
  description: "Read about our latest developments in the Conversation AI space, our thoughts, growth stories, &amp;amp; ambitious goals to revolutionize calling with AI voice bots.&quot;",
  keywords: ["Superbot", "Voice AI That Speaks India", "About", "Technology", "India", "aivoicebot", "voicebot"],
  url: "https://superbot.one/in-media"
});
  const allNews = [
    {
      logo: "assets/in-media/tg-logo.png",
      date: "02 Jan, 2026",
      title: "In a recent conversation with TechGraph, our Founder and Director, Mr. Sarvagya Mishra, spoke about scaling conversations through AI",
      description: "Superbot AI's vision of building regional voice AI solutions for India's multilingual and diverse markets.",
      link: "https://techgraph.co/interviews/superbot-sarvagya-mishra-on-building-voice-ai-india-linguistic-market/"
    },
    {
      logo: "assets/in-media/mediabrieflogoapril2018.jpg",
      date: "30 Sep, 2025",
      title: "Superbot creates stronger recall and relatability",
      description: "Conversations stay with people longer than text, as featured in AI BRIEF Exclusive by The Media Brief.",
      link: "https://mediabrief.com/exclusive-sarvagya-mishra-of-superbot/"
    },
    {
      logo: "assets/in-media/cropped-tfm-logo-png.png",
      date: "31 Jul, 2025",
      title: "Superbot has evolved from a voicebot into a full-stack AI suite",
      description: "Powering 24×7 intelligent customer support across industries — as covered by The Founder Media.",
      link: "https://thefoundermedia.com/superbot-rethinks-customer-support-with-ai-driven-engagement/"
    },
    {
      logo: "assets/in-media/logo.png",
      date: "27 Jun, 2025",
      title: "Homegrown start-up Superbot is revolutionising AI-powered voice communication",
      description: "For Indian businesses, says Sarvagya Mishra, Co-founder & Director, Superbot, in SME Futures.",
      link: "https://smefutures.com/homegrown-start-up-superbot-is-revolutionising-ai-powered-voice-communication-for-indian-businesses/"
    },
    {
      logo: "assets/in-media/live.webp",
      date: "13 Jun, 2025",
      title: "In the latest interaction with ABP, our Founder and Director, Mr. Sarvagya Mishra",
      description: "Discussed the future of AI-powered voice solutions and their impact on Indian businesses.",
      link: "https://news.abplive.com/technology/ai-meets-admissions-why-students-are-trusting-algorithms-over-agents-1779523"
    },
    {
      logo: "assets/in-media/express-1computer.png",
      date: "15 May, 2025",
      title: "AI voicebots can verify leads, nurture them with info",
      description: "And fast-track the sales cycle, shares Mr. Sarvagya Mishra in Express Computer.",
      link: "https://www.expresscomputer.in/guest-blogs/how-ai-voicebots-are-empowering-your-workforce/124847/"
    },
    {
      logo: "assets/in-media/DNA.svg",
      date: "21 Apr, 2025",
      title: "The Future of AI Voicebots: Multilingual support and emotion detection",
      description: "Says Home Industries with Product Company insights on Contact Us features.",
      link: "https://www.dnaindia.com/analysis/report-the-future-of-ai-voicebots-multilingual-support-and-emotion-detection-3146944"
    },
    {
      logo: "assets/in-media/DQ.webp",
      date: "30 Jan, 2025",
      title: "India's #linguistic diversity presents unique challenges for #NLP solutions",
      description: "In a comprehensive article discussing AI voice technology in Indian context.",
      link: "https://www.dqchannels.com/interviews/ai-and-nlp-transforming-customer-engagements-8661479"
    },
    {
      logo: "assets/in-media/ETEdge-Insights-logo.png",
      date: "30 Jan, 2025",
      title: "Industry Story coverage of Superbot on Union Budget expectation 2025",
      description: "We are really happy to share coverage that has appeared in ET Edge Insights.",
      link: "https://www.dqchannels.com/interviews/ai-and-nlp-transforming-customer-engagements-8661479"
    },
    {
      logo: "assets/in-media/pcquest.webp",
      date: "14 Jan, 2025",
      title: "For AI to benefit the general population, ASR systems must accommodate India's vast variety",
      description: "Of languages and dialects in this insightful article by PC Quest.",
      link: "https://www.pcquest.com/tech-explained/asr-and-regional-language-adaptation-enhancing-accuracy-across-geographies-8620335"
    },
    {
      logo: "assets/in-media/express-1computer.png",
      date: "25 Nov, 2024",
      title: "What happens when technology meets urgency? Voicebots, powered by AI",
      description: "Step in to ensure reliable and real-time crisis communication.",
      link: "https://www.expresscomputer.in/news/the-role-of-voicebots-in-crisis-management-real-time-response-and-information-dissemination/119375/"
    },
    {
      logo: "assets/in-media/tech-panda.png",
      date: "20 Nov, 2024",
      title: "ASR is the backbone of AI-powered voice bots",
      description: "In essence, it brings the 'voice' aspect to customer engagements, converting spoken language into text.",
      link: "https://thetechpanda.com/the-role-of-asr-in-voice-bots-revolutionizing-customer-interaction-through-real-time-recognition/41309/#"
    },
    {
      logo: "assets/in-media/dataquest.png",
      date: "15 Nov, 2024",
      title: "Revolutionizing Customer Service with AI Voice Technology",
      description: "How Superbot is transforming the customer service landscape in India.",
      link: "https://www.dqindia.com/interview/superbot-ai-that-speaks-your-language-7240237"
    },
    {
      logo: "assets/in-media/cxo-logo.png",
      date: "10 Oct, 2024",
      title: "The Rise of Voice AI in Indian Market",
      description: "An in-depth analysis of voice AI adoption across various industries.",
      link: "https://cxotoday.com/interviews/revolutionizing-customer-interactions-how-superbot-is-transforming-ai-powered-voice-solutions-across-industries/"
    },
    {
      logo: "assets/in-media/VAR_India.png",
      date: "05 Oct, 2024",
      title: "From Startup to Industry Leader",
      description: "The journey of Superbot in becoming India's leading voice AI platform.",
      link: "https://varindia.com/news/businesses-elevating-customer-experience-with-use-of-voice-bots#"
    },
    {
      logo: "assets/in-media/BIS-LOGO-1.png",
      date: "28 Sep, 2024",
      title: "Future of Conversational AI in India",
      description: "Expert insights on the evolving landscape of AI-powered conversations.",
      link: "https://www.bisinfotech.com/superbot-revolutionizing-voice-ai-with-cutting-edge-intelligence/"
    }
  ];

  const handleLoadMore = () => {
    setItemsToShow(prev => Math.min(prev + 8, allNews.length));
  };

  const visibleNews = allNews.slice(0, itemsToShow);
  const hasMore = itemsToShow < allNews.length;

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans">
      {/* Header */}
      <header className="relative pt-12 pb-24 overflow-hidden bg-[#4591CE] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="assets/background-img.jpg"
            alt="News & Media Coverage"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4591ce]/20 text-[#4591ce] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#4591ce]/30 backdrop-blur-md">
              <Newspaper size={12} /> Media Coverage
            </div>
            <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
              News & 
               <span className="text-[#fdcb16]"> Media</span>
            </h1>
            <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
              Explore our journey through the eyes of leading media publications across India.
            </p>
          </div>
        </div>
      </header>

      {/* News Grid */}
      <main className="container mx-auto px-6 -mt-12 relative z-20 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleNews.map((news, index) => (
            <article
              key={index}
              className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:shadow-2xl hover:border-[#4591ce] transition-all duration-300 group flex flex-col"
            >
              {/* Logo Image */}
              <div className="h-16 flex items-center justify-center mb-4 bg-slate-50 rounded-lg p-2">
                <img 
                  src={news.logo} 
                  alt="Publication Logo" 
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-[#fdcb16] text-sm font-semibold mb-3">
                <Calendar size={14} />
                {news.date}
              </div>

              {/* Title */}
              <h4 className="text-base font-semibold text-slate-900 mb-3 line-clamp-3 flex-grow">
                {news.title}
              </h4>

              {/* Description */}
              <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                {news.description}
              </p>

              {/* Read More Link */}
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#4591ce] font-semibold text-sm group-hover:gap-3 transition-all duration-300"
              >
                Read More <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-8 py-4 bg-[#4591ce] text-white font-bold rounded-full hover:bg-[#3a7bb5] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-3"
            >
              Load More Articles
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {/* All Loaded Message */}
        {!hasMore && allNews.length > 8 && (
          <div className="text-center mt-12">
            <p className="text-slate-600 font-medium">
              {/* You've reached the end of our media coverage! 🎉 */}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}