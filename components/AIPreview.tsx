import React from 'react';
import { Bot, Sparkles, User, Send } from 'lucide-react';

const AIPreview: React.FC = () => {
  return (
    <section id="ai-demo" className="py-20 px-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/10 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-emerald-900/10 blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        <div className="lg:w-1/2">
          <div className="flex items-center gap-2 mb-4 text-emerald-400 font-medium">
            <Sparkles size={18} />
            <span>Coming Soon</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Meet your personal <br />
            <span className="text-blue-400">AI Credit Analyst</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Not sure which card to use for that flight? Wondering if an annual fee is worth it? Our built-in AI, powered by Gemini, analyzes your specific wallet to give you tailored financial advice instantly.
          </p>
          <ul className="space-y-4">
            {[
              "Real-time reward valuation",
              "Personalized retention offer scripts",
              "Spending gap analysis"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:w-1/2 w-full max-w-md pointer-events-none select-none">
          {/* Static Chat UI Mockup */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[400px]">
            {/* Chat Header */}
            <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">CardTrack Assistant</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online
                </div>
              </div>
            </div>

            {/* Static Chat Messages */}
            <div className="flex-1 p-4 overflow-hidden space-y-4 bg-slate-900/50 relative">
              
              {/* Message 1: Model */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-blue-500/20 text-blue-400">
                  <Bot size={16} />
                </div>
                <div className="bg-slate-800 text-slate-200 p-3 rounded-lg text-sm max-w-[85%]">
                  Hi! I'm the CardTrack AI. Ask me anything about credit card rewards or fees.
                </div>
              </div>

              {/* Message 2: User */}
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-slate-700">
                  <User size={14} />
                </div>
                <div className="bg-blue-600 text-white p-3 rounded-lg text-sm max-w-[85%]">
                  Is the Platinum card worth the $695 fee?
                </div>
              </div>

               {/* Message 3: Model */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-blue-500/20 text-blue-400">
                  <Bot size={16} />
                </div>
                <div className="bg-slate-800 text-slate-200 p-3 rounded-lg text-sm max-w-[85%]">
                  Based on your travel spend of $4,500/yr, the 5x points ($225 value) plus the $200 airline credit and $200 hotel credit ($400 value) offset the fee. You gain approx $200 in net value.
                </div>
              </div>

              {/* Gradient fade at bottom to imply scrolling/more content or just polish */}
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>

            {/* Static Input Mockup */}
            <div className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2 opacity-80">
              <div className="flex-1 bg-slate-900 text-slate-500 text-sm rounded-lg px-3 py-2 border border-slate-700">
                Ask about rewards...
              </div>
              <div className="bg-blue-600/50 text-white/50 p-2 rounded-lg">
                <Send size={16} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIPreview;