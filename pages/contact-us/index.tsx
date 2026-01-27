import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    designation: "",
    industry: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-[#4591ce]/10">
      {/* --- HERO BANNER (With Image Integration) --- */}
      <header className="relative pt-12 pb-12 overflow-hidden bg-[#4591CE] text-white">
        {/* Banner Image as Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/img/HERO-BG.webp"
            alt="Voice AI That Speaks India."
            className="w-full h-full object-cover opacity-50"
          />
          {/* Subtle dark gradient for text clarity */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4591ce]/20 text-[#4591ce] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#4591ce]/30 backdrop-blur-md">
                <Sparkles size={12} /> Bharat's Sovereign Voice AI
              </div>
              <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter leading-[1.1]">
                Voice AI That <br />
                <span className="text-[#4591ce]">Speaks India.</span>
              </h1>
              <p className="text-md text-slate-300 leading-relaxed max-w-xl font-medium border-l-2 border-[#fdcb16] pl-5">
                Built entirely in-house for the 1.4 billion voices of Bharat.
                Native. Sovereign. Infinite.
              </p>
            </div>

            {/* Right Images */}
            <div className="hidden lg:block relative">
              <img
                src="/assets/img/mascot.webp"
                alt="Voice AI That Speaks India."
                className="w-full h-auto rounded-lg "
              />
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT (8-4-12 Layout) --- */}
      <main className="container mx-auto px-6 -mt-12 relative z-20 pb-20">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* LEFT: FORM (8 COLUMNS) - Compact & Elegant */}
          <section className="lg:col-span-8">
            <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 border border-white shadow-2xl shadow-blue-900/5">
              <h2 className="text-2xl font-bold mb-8 text-slate-800 italic">
                Request a <span className="text-[#4591ce]">a Demo</span>
              </h2>

              <form className="grid md:grid-cols-2 gap-x-6 gap-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm transition-all shadow-sm"
                    placeholder="Rahul Sharma"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm transition-all shadow-sm"
                    placeholder="rahul@company.in"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm transition-all shadow-sm"
                    placeholder="+91"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Organization *
                  </label>
                  <input
                    type="text"
                    name="organization"
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm transition-all shadow-sm"
                    placeholder="Company Name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm transition-all shadow-sm"
                    placeholder="E.g. CTO"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Industry
                  </label>
                  <select
                    name="industry"
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm text-slate-500 appearance-none shadow-sm cursor-pointer"
                  >
                    <option value="">Select Industry</option>
                    <option value="BFSI">BFSI</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Requirements
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:border-[#4591ce] outline-none text-sm resize-none transition-all shadow-sm"
                    placeholder="How can we help?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="mt-4 px-10 py-3 bg-[#4591ce] hover:bg-[#357ab3] text-white font-bold rounded-xl text-xs uppercase tracking-widest w-max transition-all active:scale-95 shadow-lg shadow-blue-200"
                >
                  Submit Request <Send size={14} className="inline ml-2" />
                </button>
              </form>
            </div>
          </section>

          {/* RIGHT: INFO (4 COLUMNS) - High Contrast Branding */}
          {/* RIGHT: INFO (4 COLUMNS) – FEATURE CARD STYLE */}
          <aside className="lg:col-span-4 space-y-6">
            {/* ===== DIRECT CONTACTS – FEATURE CARD ===== */}

            <address
              className="
      relative group cursor-pointer
      rounded-4xl p-6 text-left
      bg-white
      border-2 border-black
      duration-300
      before:absolute before:size-20
      before:border-t-[8px] before:border-l-[8px]
      before:border-[#fdcb16]
      before:rounded-tl-3xl
      before:-inset-[4px]
      md:hover:shadow-xl md:hover:shadow-violet-700/30
    "
            >
              <h3 className="text-lg font-bold italic text-[#4591ce] mb-6">
                Direct Contacts
              </h3>

              <div className="space-y-6 text-sm font-medium">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-[#4591ce] shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
                      HQ Gurugram
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      34-A,B,C, Tower-B1, Spaze i-Tech Park, Sector-49, Sohna
                      Road, Gurgaon, Haryana – 122018
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Phone className="text-[#4591ce] shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
                      Call Us (India)
                    </p>
                    <a
                      href="tel:+918645662777"
                      className="text-xs font-bold text-slate-700 hover:text-[#4591ce]"
                    >
                      +91-8645662777
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Phone className="text-[#4591ce] shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
                      Call Us (USA / Canada)
                    </p>
                    <a
                      href="tel:+14157024085"
                      className="text-xs font-bold text-slate-700 hover:text-[#4591ce]"
                    >
                      +1-415-702-4085
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Mail className="text-[#4591ce] shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:sales@superbot.one"
                      className="text-xs font-bold text-slate-700 hover:text-[#4591ce]"
                    >
                      sales@superbot.one
                    </a>
                  </div>
                </div>
              </div>
            </address>

            {/* ===== LIVE SUPPORT – FEATURE CARD ===== */}
            <div
              className="
      relative group cursor-pointer
      rounded-4xl p-6 text-center
      bg-white
      border-2 border-black
      duration-300
      before:absolute before:size-20
      before:border-t-[8px] before:border-l-[8px]
      before:border-[#fdcb16]
      before:rounded-tl-3xl
      before:-inset-[4px]
      md:hover:shadow-xl md:hover:shadow-violet-700/30
    "
            >
              <MessageCircle
                size={26}
                className="text-[#4591ce] mx-auto mb-3"
              />

              <h4 className="font-bold text-xs uppercase tracking-tight mb-1">
                Live Support
              </h4>

              <p className="text-slate-500 text-[11px] mb-4">
                Connect with product specialists.
              </p>

              <button
                className="
        text-[#4591ce] font-bold text-[11px]
        flex items-center justify-center gap-1 mx-auto
        group-hover:gap-2 transition-all
      "
              >
                Connect Now <ChevronRight size={12} />
              </button>
            </div>
          </aside>

          {/* FULL WIDTH: MAP (12 COLUMNS) */}
          <section className="lg:col-span-12">
            <div className="bg-white p-2 rounded-[1.5rem] shadow-xl border border-slate-100 overflow-hidden">
              <iframe
                title="Superbot Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1913.3863383505184!2d77.04031101546872!3d28.414249215558172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d229af8f7d3ab%3A0x72eb7f62116553d!2sSUPERBOT!5e0!3m2!1sen!2sin!4v1713851151890!5m2!1sen!2sin"
                width="100%"
                height={550}
                style={{ border: 0 }}
                className="rounded-[2rem]"
                allowFullScreen
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
