import React, { useState } from 'react';
import { Menu, X, Home, BookOpen, User, Phone, Moon, Sun } from 'lucide-react';
import logo from '../assets/logo.png';

const ChessKing = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Tall, slim, pillar-styled king silhouette scaled to full vertical height */}
    <path d="M8 24h8v-1.2H8V24zM9.5 22.8h5l-0.8-17.8h-3.4l-0.8 17.8zM10 5h4V3.5h-4V5zM11.5 3.5h1V0h-1v3.5zM10 2h4V1h-4v1z" />
  </svg>
);

const Navbar = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home', icon: <Home className="w-4 h-4 text-blue-500" /> },
    { label: 'Programs', href: '#courses', icon: <BookOpen className="w-4 h-4 text-emerald-500" /> },
    { label: 'About', href: '#about', icon: <User className="w-4 h-4 text-orange-500" /> },
    { label: 'Contact', href: '#contact', icon: <Phone className="w-4 h-4 text-primary" /> },
  ];

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex flex-col justify-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex items-center" style={{ fontFamily: "'Cinzel', serif" }}>
              <span className="text-xl md:text-2xl font-black text-[#0085CA] tracking-tighter leading-none">ACH</span>
              <ChessKing className="h-[0.8em] md:h-[1em] w-auto text-red-600 relative -top-[0.1em] -mx-0.5 md:-mx-1" />
              <span className="text-xl md:text-2xl font-black text-[#0085CA] tracking-tighter leading-none">EVER'S</span>
            </div>
            <span className="text-[8px] md:text-[9px] font-bold text-black dark:text-gray-300 uppercase tracking-[0.25em] transition-colors pl-2 mt-0.5">Your Success Our Achievement</span>
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20 dark:hover:text-primary-light border-2 border-transparent hover:border-primary/20 rounded-full font-semibold transition-all duration-300 text-sm"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light transition-all duration-300 border border-transparent hover:border-primary/20"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a href="#contact" className="bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-full shadow-[0_4px_14px_0_rgba(108,59,255,0.39)] hover:shadow-[0_6px_20px_rgba(108,59,255,0.23)] transition-all duration-300 font-bold text-sm tracking-wide">
              Enroll Now
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300 hover:text-primary focus:outline-none">
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full transition-colors">
          <div className="px-4 pt-4 pb-8 space-y-3 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 px-4 py-4 text-base font-bold text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary-light bg-gray-50 dark:bg-gray-800/50 rounded-2xl transition-all"
              >
                <div className="p-2 rounded-xl bg-primary/10 text-primary">{link.icon}</div>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
