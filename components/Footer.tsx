import React from 'react';
import { Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-brand-dark pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white mb-2">CardTrack</h3>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} CardTrack Inc. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-500 text-sm">Made with ❤️ by</span>
          <div className="flex gap-4">
            <a href="https://x.com/brooksconkle" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="https://www.linkedin.com/in/brooksconkle/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;