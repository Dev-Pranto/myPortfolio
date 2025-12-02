import React, { useState } from 'react';
import { Menu, X, Download, Brain } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: Page; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: Page) => {
    setActivePage(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-royal-600 p-1.5 rounded-lg text-white">
                <Brain size={20} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 leading-tight">Hamim Ishthiaque</span>
                <span className="text-[10px] uppercase tracking-wider text-royal-600 font-semibold">Aspiring AI Engineer</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activePage === item.id
                    ? 'text-royal-700 bg-royal-50'
                    : 'text-slate-600 hover:text-royal-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="/public/resume.pdf"
              download="Hamim_Ishthiaque_Resume.pdf"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all shadow-md hover:shadow-lg"
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-royal-500"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activePage === item.id
                    ? 'text-royal-700 bg-royal-50'
                    : 'text-slate-600 hover:text-royal-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="/Resume.pdf"
              download="Hamim_Ishthiaque_Resume.pdf"
              className="w-full mt-4 flex items-center justify-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-md text-base font-medium"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
