import React from 'react';
import { Home, User } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-16 h-screen bg-white flex flex-col items-center py-6 shadow-lg z-0">
      
      <div className="flex items-center justify-center w-10 h-10 bg-teal-600 rounded mb-8 mt-20">
        <Home className="w-5 h-5 text-white" />
      </div>

      <nav className="flex flex-col space-y-4">
        <div className="flex items-center justify-center w-10 h-10 rounded hover:bg-gray-200 cursor-pointer transition-colors">
          <User className="w-5 h-5 text-gray-700" />
        </div>
      </nav>

    </div>
  );
};

export default Sidebar;
