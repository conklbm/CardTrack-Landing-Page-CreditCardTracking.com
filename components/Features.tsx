import React from 'react';
import { Calendar, Percent, Shield, Wallet, Bell, PieChart } from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: "Annual Fee Tracking",
    description: "Never get surprised by a renewal fee again. We track dates and remind you before it hits.",
    icon: Calendar
  },
  {
    title: "Rewards Optimization",
    description: "Know exactly which card to use for dining, travel, or groceries to maximize points.",
    icon: Percent
  },
  {
    title: "Portfolio Analytics",
    description: "Visualize your card coverage and identify gaps in your earning strategy across categories.",
    icon: PieChart
  },
  {
    title: "Benefit Reminders",
    description: "Don't let travel credits or free night awards expire. We alert you to use them.",
    icon: Bell
  },
  {
    title: "Privacy Focused",
    description: "No bank logins required. You manually control your data without sharing sensitive credentials.",
    icon: Shield
  },
  {
    title: "All-in-One Wallet",
    description: "View your entire credit card inventory, credit limits, and important dates in a single dashboard.",
    icon: Wallet
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 px-6 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our credit card tracking tool helps you stay on top of your cards and maximize their benefits without the spreadsheet headache.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-brand-card p-6 rounded-xl border border-slate-800 hover:border-slate-600 transition-colors group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-blue-400 group-hover:text-emerald-400 group-hover:scale-110 transition-all">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;