import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  scrollToSection: (id: string) => void;
  activeSection: string;
}

export default function Navbar({ scrollToSection, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00f9ff] to-[#00b4b7] flex items-center justify-center">
            <span className="text-black font-bold text-xl">SR</span>
          </div>
          <div>
            <div className="font-semibold tracking-tighter text-2xl">SUBHASISH</div>
            <div className="text-[10px] text-white/50 -mt-1">RATH</div>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[3px] font-medium">
          {navLinks.map((link) => (
            <motion.button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`relative hover:text-white transition-colors ${activeSection === link.id ? 'text-white' : 'text-white/70'}`}
              whileHover={{ y: -1 }}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute -bottom-1.5 left-0 right-0 h-[1px] bg-[#00f9ff]"
                />
              )}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.a 
            href="https://github.com" 
            target="_blank"
            className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            whileHover={{ rotate: 20, scale: 1.1 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 4L2 8l4 4" />
            </svg>
          </motion.a>
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden border-t border-white/10 glass"
        >
          <div className="px-6 py-8 flex flex-col gap-6 text-lg">
            {navLinks.map((link, index) => (
              <button 
                key={index}
                onClick={() => handleNavClick(link.id)}
                className="text-left text-white/90 hover:text-white py-1"
              >
                {link.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
