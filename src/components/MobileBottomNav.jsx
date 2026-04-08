import React from 'react';
import { Home, BookOpen, HelpCircle, Phone } from 'lucide-react';

const MobileBottomNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 top-auto left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-[0_-4px_20px_rgba(108,59,255,0.1)] z-50 rounded-t-3xl border-t border-primary/10 transition-colors duration-300">
      <div className="flex justify-around items-center h-16">
        <a href="#home" className="flex flex-col items-center text-primary/70 dark:text-gray-400 hover:text-primary transition-colors">
          <Home className="h-5 w-5 mb-1" />
          <span className="text-[10px] font-medium">Home</span>
        </a>
        <a href="#courses" className="flex flex-col items-center text-primary/70 dark:text-gray-400 hover:text-primary transition-colors">
          <BookOpen className="h-5 w-5 mb-1" />
          <span className="text-[10px] font-medium">Programs</span>
        </a>

        <a href="#contact" className="flex flex-col items-center text-primary/70 dark:text-gray-400 hover:text-primary transition-colors">
          <Phone className="h-5 w-5 mb-1" />
          <span className="text-[10px] font-medium">Contact</span>
        </a>
      </div>
    </div>
  );
};

export default MobileBottomNav;
