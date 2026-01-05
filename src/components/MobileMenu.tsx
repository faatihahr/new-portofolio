import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const MobileMenu: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Burger Menu - Relative Position */}
      <div className="lg:hidden z-[60] flex items-center">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-3 rounded-lg hover:bg-white/10 transition-colors text-white"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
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
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full hover:bg-orange-200/50 transition-colors z-[100000]"
            style={{zIndex: 100000}}
          >
            <X size={32} className="text-orange-700" />
          </button>
        </div>
      )}
    </>
  );
};

export default MobileMenu;
