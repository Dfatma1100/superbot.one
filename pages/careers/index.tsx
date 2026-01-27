import React from "react";
import { Briefcase, ArrowRight, MapPin, Clock, Users } from "lucide-react";
import { useSEO } from "../../src/utils/useSEO";
export default function CareersPage() {
  useSEO({
    title: "Careers | Voice AI That Speaks India | Superbot",
    description: "SuperBot, the AI Voice Bot & Conversational AI Platform...",
    keywords: ["Superbot", "Voice AI That Speaks India", "About", "Technology", "India", "aivoicebot", "voicebot"],
    // image: "https://superbot.one/assets/img/og-about.jpg",  // 👈 Ya image URL
    url: "https://superbot.one/careers"
  });
  
  const trendingJobs = [
    { id: 1, title: "SEO Executive", type: "FULL TIME", experience: "6 Months - 2 Years", workType: "On Site", location: "jaipur" },
    { id: 2, title: "SEO Intern", type: "FULL TIME", experience: "6 Months - 1 Year", workType: "On Site", location: "jaipur" },
    { id: 3, title: "SEO Content Writer", type: "FULL TIME", experience: "1-2 Years", workType: "On Site", location: "jaipur" },
    { id: 4, title: "Field Sales (IT)", type: "FULL TIME", experience: "6 Months - 1 Year", workType: "On Site", location: "jaipur" }
  ];

  const values = [
    { number: "01", title: "Communication", description: "We believe in maintaining calm in stressful and difficult situations. People that put across thoughts in a concise and articulate manner make it so much easier. You should always think before reacting.", image: "assets/careers/comunucation.webp" },
    { number: "02", title: "Inclusion", description: "We welcome people from different backgrounds and cultures. We have created a safe and welcoming environment. Different backgrounds bring in different values and perspectives with them which always help in widening thoughts.", image: "assets/careers/inclusion.webp" },
    { number: "03", title: "Courage", description: "Courage to take a calculative risk and smart decision making. We are people who enjoy challenging tasks and experiment with the way of working. The fearless personalities are brave enough to handle possible failures also.", image: "assets/careers/courage.webp" },
    { number: "04", title: "Innovation", description: "New approaches to do the same task in a new way, new ideas to boost the product in the market. Fresh ideas are always welcomed and looking with a perspective is very important for evolving for the better.", image: "assets/careers/inovation.webp" },
    { number: "05", title: "Curiosity", description: "Welcoming curious minds to those who have a zeal to learn and explore in their area of interest. If you have an interest, you'll pick up things quickly. Willing to sit with the team and brainstorm for new ideas.", image: "assets/careers/curiosity.webp" },
    { number: "06", title: "Judgement", description: "The capability of making an unbiased decision with sight for long-term benefit rather than a near term. Taking decisions that are strategic and backed by data.", image: "assets/careers/judgement.webp" }
  ];

  const processSteps = [
    { number: "01", title: "We Analyze Requirements", image: "assets/careers/anylze.webp" },
    { number: "02", title: "Confirm Your Budget", image: "assets/careers/confirm-budget.webp" },
    { number: "03", title: "We Send Resume of Resources", image: "assets/careers/resume-of-resources1.webp" },
    { number: "04", title: "You shortlist & Interview them", image: "assets/careers/daily-updates.webp" },
    { number: "05", title: "You assign projects & work on your project", image: "assets/careers/assign-projects.webp" },
    { number: "06", title: "Daily Work Updates & Communication", image: "assets/careers/we-analyze.webp" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <style>{`
        @keyframes move-line { 0% { stroke-dashoffset: 504px; } 100% { stroke-dashoffset: 0; } }
        .love-working-box { position: relative; background-color: #fff; box-shadow: 0px 10px 60px 0px rgba(0,0,0,0.15); border-radius: 20px; height: 220px; margin-bottom: 1.5rem; transition: all 500ms ease; overflow: hidden; cursor: pointer; }
        .love-working-box::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; right: 0; border-radius: 20px; transition: all 500ms ease; transform: translate3d(-100%,0px,0px); background: linear-gradient(135deg,#0b5a7b,#4591ce); z-index: 1; }
        .love-working-box:hover::before { transform: translate3d(0px,0,0px); }
        .love-working-box:hover { transform: translateY(-5px); box-shadow: 0px 20px 80px 0px rgba(69,145,206,0.3); }
        .love-working-box:hover .content h3, .love-working-box:hover .content p { color: #fff !important; }
        .love-working-box:hover .love-icons { background: #fdcb16; transform: translateY(-50%) scale(1.1); }
        .love-working-box:hover .count-badge { -webkit-text-stroke: 1px #fff; }
        .love-icons { position: absolute; left: 20px; top: 50%; border-radius: 50%; background: linear-gradient(135deg,#f0f9ff,#fff); width: 90px; height: 90px; transition: all 500ms ease; transform: translateY(-50%); display: flex; align-items: center; justify-content: center; border: 3px solid #4591ce; box-shadow: 0 4px 15px rgba(69,145,206,0.2); z-index: 2; }
        .count-badge { position: absolute; top: 15px; right: 20px; height: 50px; width: 60px; text-align: center; color: transparent; -webkit-text-stroke: 2px #fdcb16; font-size: 52px; line-height: 50px; font-weight: 800; transition: all 500ms ease; z-index: 2; }
        .vacancy-card { position: relative; background: white; border-radius: 24px; padding: 2rem; box-shadow: 0 10px 40px rgba(69,145,206,0.1); transition: all 0.4s cubic-bezier(0.4,0,0.2,1); overflow: hidden; border: 2px solid transparent; }
        .vacancy-card::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 6px; background: linear-gradient(90deg,#4591ce,#fdcb16); transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; }
        .vacancy-card:hover::before { transform: scaleX(1); }
        .vacancy-card:hover { transform: translateY(-12px); box-shadow: 0 20px 60px rgba(69,145,206,0.25); border-color: #4591ce; }
        .vacancy-icon { width: 70px; height: 70px; background: linear-gradient(135deg,#e0f2fe,#f0f9ff); border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 32px; transition: all 0.4s ease; border: 3px solid #4591ce; box-shadow: 0 4px 15px rgba(69,145,206,0.15); }
        .vacancy-card:hover .vacancy-icon { background: linear-gradient(135deg,#4591ce,#0b5a7b); transform: scale(1.1) rotate(5deg); border-color: #fdcb16; }
        .apply-btn { background: linear-gradient(135deg,#4591ce,#0b5a7b); color: white; padding: 0.75rem 2rem; border-radius: 50px; font-weight: 700; transition: all 0.3s ease; border: 2px solid transparent; display: inline-flex; align-items: center; gap: 0.5rem; }
        .apply-btn:hover { background: #fdcb16; color: #0b5a7b; border-color: #0b5a7b; transform: translateX(5px); }
        .badge { display: inline-block; padding: 0.4rem 1rem; border-radius: 50px; font-size: 0.8rem; font-weight: 600; transition: all 0.3s ease; }
        .badge-department { background: #e0f2fe; color: #0b5a7b; }
        .vacancy-card:hover .badge-department { background: #0b5a7b; color: white; }
        .badge-type { background: #fef3c7; color: #92400e; }
        .vacancy-card:hover .badge-type { background: #fdcb16; color: #0b5a7b; }
        .trending-card { background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 15px rgba(0,0,0,0.08); transition: all 0.3s ease; display: flex; justify-content: space-between; align-items: center; gap: 2rem; }
        .trending-card:hover { transform: translateY(-4px); box-shadow: 0 8px 25px rgba(0,0,0,0.12); }
        .apply-btn-trending { background: #1a1a1a; color: white; padding: 0.75rem 2rem; border-radius: 12px; font-weight: 600; font-size: 0.95rem; transition: all 0.3s ease; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 0.5rem; white-space: nowrap; }
        .apply-btn-trending:hover { background: #333; transform: scale(1.05); }
        .job-badge { display: inline-block; padding: 0.35rem 0.75rem; background: #f3f4f6; color: #6b7280; font-size: 0.75rem; font-weight: 600; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
        .info-item { display: flex; align-items: center; gap: 0.5rem; color: #6b7280; font-size: 0.9rem; }
        .info-item svg { color: #f59e0b; }
      `}</style>

      <header className="relative pt-12 pb-24 overflow-hidden bg-gradient-to-br from-[#0b5a7b] via-[#4591ce] to-[#0b5a7b]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6 border border-white/30 backdrop-blur-md">
              <Briefcase size={14} /> Join Our Team
            </div>
            <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1] text-white">
              Career <span className="text-[#fdcb16]">With Us</span>
            </h1>
            <p className="text-md text-white/90 leading-relaxed max-w-xl font-medium border-l-4 border-[#fdcb16] pl-5">
              Join a team that values innovation, collaboration, and growth. Explore exciting opportunities at Superbot.
            </p>
          </div>
        </div>
      </header>

      <main className="px-6 -mt-12 relative z-20 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center border-2 border-blue-100">
            <img src="/assets/careers/information.png" alt="Always Evolving" className="w-20 h-20 mx-auto mb-4 object-contain" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Always Evolving</h3>
            <p className="text-sm text-slate-600">With the always evolving attitude, we provide our employees with the opportunity to explore and learn new things and grow in their area of interest.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center border-2 border-blue-100">
            <img src="/assets/careers/pramption.png" alt="Flexible Hours" className="w-20 h-20 mx-auto mb-4 object-contain" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Flexible Hours</h3>
            <p className="text-sm text-slate-600">A 9 to 5 job is not our cup of tea, we believe in a flexible work culture, where people work as per their most productive times.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center border-2 border-blue-100">
            <img src="/assets/careers/reminderv1.png" alt="Party Animals" className="w-20 h-20 mx-auto mb-4 object-contain" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Party Animals</h3>
            <p className="text-sm text-slate-600">We just need a simple excuse to party. So yes, we party hard but we work Harder, to deserve that treat!</p>
          </div>
        </div>
      </main>

      <section className="py-20 bg-white">
        <div className="px-6">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 text-center">Our <span className="text-[#4591ce]">Values</span></h2>
          <p className="text-center text-slate-700 mb-12 max-w-2xl mx-auto">Let's have a look at our Core Values on which we stand firmly:</p>
          <div className="grid sm:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="love-working-box">
                <div className="relative h-full p-6 pl-32 flex flex-col justify-center">
                  <div className="love-icons">
                    <img src={value.image} alt={value.title} className="w-14 h-14 object-contain" />
                  </div>
                  <div className="count-badge">{value.number}</div>
                  <div className="content relative z-10">
                    <h3 className="text-xl font-bold text-[#4591ce] mb-3 transition-colors duration-500">{value.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed transition-colors duration-500">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="px-6">
          <h2 className="text-4xl font-bold mb-4 text-center">Requirement <span className="text-[#4591ce]">Process</span></h2>
          <p className="text-center text-slate-700 mb-12 max-w-3xl mx-auto">To Ensure that Our team consists of only the brightest and most experienced professionals, we employ a formal hiring procedure.</p>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative">
              {processSteps.slice(0, 3).map((step, index) => (
                <div key={index} className="relative">
                  <div className="border-2 border-dashed border-[#4591ce] rounded-2xl p-8 bg-white text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="text-[#4591ce] font-bold text-xl mb-4">{step.number}</div>
                    <img src={step.image} alt={step.title} className="w-20 h-20 mx-auto mb-4 object-contain" />
                    <h3 className="font-bold text-slate-900 text-base leading-tight">{step.title}</h3>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                      <div className="flex items-center">
                        <div className="w-8 border-t-2 border-dotted border-[#4591ce]"></div>
                        <ArrowRight className="w-6 h-6 text-[#4591ce]" />
                      </div>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 -bottom-8 z-10">
                      <div className="flex flex-col items-center">
                        <div className="h-8 border-l-2 border-dotted border-[#4591ce]"></div>
                        <ArrowRight className="w-6 h-6 text-[#4591ce] rotate-90" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {[...processSteps.slice(3, 6)].reverse().map((step, index) => (
                <div key={index} className="relative">
                  <div className="border-2 border-dashed border-[#4591ce] rounded-2xl p-8 bg-white text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="text-[#4591ce] font-bold text-xl mb-4">{step.number}</div>
                    <img src={step.image} alt={step.title} className="w-20 h-20 mx-auto mb-4 object-contain" />
                    <h3 className="font-bold text-slate-900 text-base leading-tight">{step.title}</h3>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 z-10">
                      <div className="flex items-center">
                        <ArrowRight className="w-6 h-6 text-[#4591ce] rotate-180" />
                        <div className="w-8 border-t-2 border-dotted border-[#4591ce]"></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="px-6">
          <h2 className="text-4xl font-bold mb-4 text-center">Current <span className="text-[#4591ce]">Vacancies</span></h2>
          <p className="text-center text-slate-700 mb-12 max-w-3xl mx-auto">Explore the opportunities we currently have for you. Join our growing team!</p>
         
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {trendingJobs.map((job) => (
              <div key={job.id} className="trending-card">
                <div className="flex-1">
                  <span className="job-badge mb-3 inline-block">{job.type}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{job.title}</h3>
                  <div className="flex flex-wrap gap-4">
                    <div className="info-item"><Briefcase className="w-4 h-4" /><span>{job.experience}</span></div>
                    <div className="info-item"><Users className="w-4 h-4" /><span>{job.workType}</span></div>
                    <div className="info-item"><MapPin className="w-4 h-4" /><span>{job.location}</span></div>
                  </div>
                </div>
                <button className="apply-btn-trending">Apply Now<Briefcase className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}