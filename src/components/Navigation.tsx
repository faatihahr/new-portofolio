import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// Global state untuk mobile menu
let globalIsMenuOpen = false;
let globalSetIsMenuOpen: ((value: boolean) => void) | null = null;

const MobileMenuOverlay: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  React.useEffect(() => {
    globalSetIsMenuOpen = setIsMenuOpen;
    return () => {
      globalSetIsMenuOpen = null;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    globalIsMenuOpen = false;
  };

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 w-screen h-screen bg-amber-100/95 backdrop-blur-sm z-[99999] lg:hidden" style={{zIndex: 99999}}>
      <div className="flex items-center justify-center min-h-screen w-full h-full">
        <div className="flex flex-col items-center justify-center gap-12 text-4xl font-belgiano tracking-wider">
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-orange-700 hover:text-orange-900 transition-colors transform hover:scale-110"
          >
            work
          </button>
          <button 
            onClick={() => scrollToSection('skills')}
            className="text-orange-700 hover:text-orange-900 transition-colors transform hover:scale-110"
          >
            skills
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="text-orange-700 hover:text-orange-900 transition-colors transform hover:scale-110"
          >
            about
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-orange-700 hover:text-orange-900 transition-colors transform hover:scale-110"
          >
            contact
          </button>
        </div>
      </div>
      
      {/* Close button overlay */}
      <button
        onClick={() => {
          setIsMenuOpen(false);
          globalIsMenuOpen = false;
        }}
        className="absolute top-6 right-6 p-3 rounded-full hover:bg-orange-200/50 transition-colors z-[100000]"
        style={{zIndex: 100000}}
      >
        <X size={32} className="text-orange-700" />
      </button>
    </div>
  );
};

const Navigation: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMenuToggle = () => {
    globalIsMenuOpen = !globalIsMenuOpen;
    if (globalSetIsMenuOpen) {
      globalSetIsMenuOpen(globalIsMenuOpen);
    }
  };

  return (
    <>
      <nav className="p-6 flex justify-between items-center text-white animate-fadeInUp font-belgiano">
        <div className="text-xl font-medium animate-slideInLeft tracking-wider">FAATIHAH ★ FULLSTACK DEV</div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-6 text-xl animate-slideInRight tracking-wider">
          <button 
            onClick={() => scrollToSection('hero')}
            className="hover:opacity-80 transition hover:scale-110 transform cursor-pointer"
          >
            work
          </button>
          <button 
            onClick={() => scrollToSection('skills')}
            className="hover:opacity-80 transition hover:scale-110 transform cursor-pointer"
          >
            skills
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="hover:opacity-80 transition hover:scale-110 transform cursor-pointer"
          >
            about
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="hover:opacity-80 transition hover:scale-110 transform cursor-pointer"
          >
            contact
          </button>
        </div>

        {/* Mobile Burger Menu */}
        <div className="lg:hidden z-[60] flex items-center">
          <button
            onClick={handleMenuToggle}
            className="p-3 rounded-lg hover:bg-white/10 transition-colors text-white"
          >
            {globalIsMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      
      <MobileMenuOverlay />
    </>
  );
};

export default Navigation;
