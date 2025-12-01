import React, { useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';

// INSTRUCTIONS: 
// 1. Create a Google Sheet
// 2. Extensions > Apps Script
// 3. Paste the script provided in the chat
// 4. Deploy > New Deployment > Web App > "Anyone" can access
// 5. Paste the 'Web App URL' below:
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyadEN_Cvj4N0x07m9yAwmfgWHjCgCYhy6hfKqITo1K1lQjq2mqEfRpz4hAFFvsoa4QGg/exec';

const Hero: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // The actual submission happens natively via the form 'action' and 'target'
    // We just wait a moment to assume success because Google Scripts don't return readable headers to iframes
    setTimeout(() => {
        setSubmitted(true);
        setIsSubmitting(false);
        if (formRef.current) formRef.current.reset();
    }, 1500);
  };

  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Copy & Form */}
        <div className="z-10 relative">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Manage your credit <br/>
            cards in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">one place</span>
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
            Keep track of annual fees, promotional offers, best uses, and important dates with our intuitive dashboard. Stop losing money on unused benefits.
          </p>

          <div id="waitlist" className="bg-brand-card/50 backdrop-blur-sm border border-slate-800 p-2 rounded-xl inline-block w-full max-w-md">
            {submitted ? (
              <div className="flex items-center gap-3 px-4 py-3 text-emerald-400 bg-emerald-400/10 rounded-lg animate-in fade-in duration-300">
                <CheckCircle2 size={20} />
                <span className="font-medium">You're on the list! We'll be in touch.</span>
              </div>
            ) : (
              <>
                <iframe 
                    name="hidden_iframe" 
                    id="hidden_iframe" 
                    style={{display: 'none'}} 
                ></iframe>
                <form 
                  ref={formRef}
                  action={GOOGLE_SCRIPT_URL}
                  method="POST"
                  target="hidden_iframe"
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2 relative"
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    className="flex-1 bg-transparent text-white px-4 py-3 outline-none placeholder:text-slate-500 disabled:opacity-50"
                    required
                  />
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20 whitespace-nowrap flex items-center justify-center gap-2 disabled:opacity-70 min-w-[140px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <>
                        <span>Join Waitlist</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
          <p className="mt-4 text-xs text-slate-500 flex items-center gap-1">
            <ShieldCheck size={12} /> No spam. Unsubscribe anytime.
          </p>
        </div>

        {/* Right Column: Visuals */}
        <div className="relative mt-20 lg:mt-0 h-[340px] md:h-[400px] flex items-center justify-center lg:justify-end">
          
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-12 -translate-y-1/2 w-80 h-80 bg-blue-500/20 blur-[100px] rounded-full"></div>

          {/* Card 1 (Back) */}
          <div className="absolute top-0 
                          left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0 
                          w-[90%] max-w-[320px] h-[200px] 
                          bg-gradient-to-br from-indigo-600 to-blue-700 
                          rounded-2xl shadow-2xl 
                          transform rotate-6 translate-y-12 
                          opacity-80 z-0 
                          border-t border-white/10 p-6 flex flex-col justify-between select-none">
             <div className="flex justify-between items-start">
               <span className="font-bold text-lg italic opacity-50">CardTrack</span>
               <CreditCard className="opacity-50" />
             </div>
          </div>

          {/* Card 2 (Front) */}
          <div className="absolute top-12 
                          left-1/2 -translate-x-1/2 lg:left-auto lg:right-24 lg:translate-x-0
                          w-[90%] max-w-[320px] h-[200px] 
                          bg-gradient-to-bl from-emerald-400 to-teal-600 
                          rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 
                          p-6 flex flex-col justify-between 
                          transform -rotate-3 hover:scale-105 transition-transform duration-500 
                          border-t border-white/20 select-none">
             <div className="flex justify-between items-start">
               <span className="font-bold text-lg tracking-wider">CardTrack</span>
               <CreditCard />
             </div>
             
             <div>
                <div className="text-xs opacity-75 uppercase mb-1">Card Name</div>
                <div className="text-xl font-bold mb-4">Cash Back Preferred</div>
                
                <div className="flex justify-between text-xs">
                  <div>
                    <div className="opacity-75">Annual Fee</div>
                    <div className="font-bold text-base">$0.00</div>
                  </div>
                  <div className="text-right">
                    <div className="opacity-75">Best Uses</div>
                    <div className="font-bold">Groceries, Gas</div>
                  </div>
                </div>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;