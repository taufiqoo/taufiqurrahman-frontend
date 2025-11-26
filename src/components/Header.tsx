import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import flgLogo from '@/assets/ftl.png';
import profile from '@/assets/profile.png';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-gradient-to-r from-slate-700 to-slate-800 flex items-center justify-between px-6 shadow-md z-100">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8">
            <img src={flgLogo} alt="FLG Logo" className="w-6 h-6 object-contain mt-1"/>
          </div>
          <span className="text-white font-semibold text-lg">iMeeting</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-slate-600 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-white" />
        </button>
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img src={profile} alt="Profile" />
          </div>
          <span className="text-white text-sm">John Doe</span>
          <ChevronDown className="w-4 h-4 text-white" />
        </div>
      </div>
    </header>
  );
};

export default Header;
