import React, { useState, useEffect } from 'react';
import { BatteryCharging, Menu, X } from 'lucide-react';

interface HeaderProps {
  onCtaClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCtaClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Model', href: '#hoe-het-werkt' },
    { name: 'Besparing', href: '#calculator' },
    { name: 'Voordelen', href: '#voordelen' },
    { name: 'Over Ons', href: '#over-ons' },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#FAF8F3] shadow-md py-3' : 'bg-[#FAF8F3]/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-2 rounded-lg text-white transform -skew-x-12 shadow-lg shadow-red-600/20">
              <BatteryCharging size={24} strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-2xl text-slate-900 tracking-tight">SolNest</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 hover:text-red-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={onCtaClick}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold transition-transform hover:scale-105 shadow-lg shadow-red-600/20"
            >
              Bereken je besparing
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-700 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FAF8F3] border-b border-slate-100 shadow-xl py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-slate-700 font-medium text-lg py-2 border-b border-slate-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              onCtaClick();
              setIsMobileMenuOpen(false);
            }}
            className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold mt-2"
          >
            Ik wil besparen
          </button>
        </div>
      )}
    </header>
  );
};