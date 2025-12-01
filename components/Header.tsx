import React from 'react';
import { CreditCard } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 w-full z-50">
      <div className="max-w-7xl mx-auto py-6 px-6 md:px-12 flex justify-start items-center">
        <div className="flex items-center gap-2">
          <CreditCard className="w-8 h-8 text-blue-500" />
          <span className="text-xl font-bold tracking-tight text-white">CardTrack</span>
        </div>
      </div>
    </header>
  );
};

export default Header;