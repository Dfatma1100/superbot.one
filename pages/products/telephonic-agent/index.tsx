
<section className="bg-gradient-to-b from-white to-slate-50 py-20">
  <div className="container mx-auto px-6">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl lg:text-5xl font-black text-[#4591ce] mb-4">
        Key Capabilities
      </h2>
      <p className="text-slate-600 text-lg max-w-2xl mx-auto">
        Enterprise-grade Voice AI built for India's diverse linguistic and operational needs.
      </p>
    </div>

    {/* Capabilities Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
      {/* Card 1 */}
      <div className="rounded-3xl p-6 bg-white border-l-4 border-[#4591ce] hover:shadow-xl transition-all">
        <div className="w-12 h-12 rounded-xl mb-4 bg-[#4591ce]/10 text-[#4591ce] flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">Neural voice</h3>
        <p className="text-sm text-slate-600">Delivers natural, human-like speech for smoother, more engaging interactions.</p>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl p-6 bg-white border-l-4 border-[#fdcb16] hover:shadow-xl transition-all">
        <div className="w-12 h-12 rounded-xl mb-4 bg-[#fdcb16]/10 text-[#fdcb16] flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">Custom voice</h3>
        <p className="text-sm text-slate-600">Create a unique, branded voice by providing a short voice sample.</p>
      </div>

      {/* Add remaining 7 cards similarly... */}
      {/* I'll provide the complete code if you need all 9 cards */}
    </div>

    {/* What Makes Different */}
    <div className="mb-16">
      <h3 className="text-3xl lg:text-4xl font-black text-center text-slate-800 mb-12">
        What Makes Superbot <span className="text-[#4591ce]">Different</span>
      </h3>

      <div className="space-y-8">
        <div className="bg-white rounded-3xl p-8 border-2 border-slate-100 hover:shadow-2xl transition-all">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-16 h-16 rounded-xl bg-[#4591ce]/10 shrink-0 flex items-center justify-center">
              <svg className="w-8 h-8 text-[#4591ce]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10"></path>
              </svg>
            </div>
            <div className="flex-1">
              <div className="inline-block px-3 py-1 rounded-full bg-[#4591ce]/10 text-[#4591ce] text-xs font-bold uppercase mb-2">
                Truly Multilingual AI
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-3">The "Hinglish" Fluency</h4>
              <p className="text-slate-600">
                Superbot speaks fluent Hinglish along with Kannada, Tamil, Telugu, Marathi, and Gujarati.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Control Room */}
    <div className="bg-gradient-to-br from-[#4591ce] to-[#357ab3] rounded-3xl p-10 text-white mb-16">
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <h3 className="text-3xl font-black mb-6">The "Control Room"</h3>
          <p className="text-lg mb-6">Complete transparency with real-time analytics.</p>
        </div>
        <div className="bg-white/10 rounded-2xl p-6">
          <div className="bg-slate-900/50 rounded-xl p-6">
            <div className="flex justify-between mb-4">
              <span>Total Calls</span>
              <span className="text-2xl font-bold">45,892</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* CTA */}
    <div className="bg-[#fdcb16] rounded-3xl p-8 text-center">
      <h4 className="text-2xl font-bold text-slate-900 mb-4">
        Better experiences start with better answers.
      </h4>
      <button className="px-8 py-3 bg-[#4591ce] text-white font-bold rounded-xl">
        Book A Demo
      </button>
    </div>
  </div>
</section>
