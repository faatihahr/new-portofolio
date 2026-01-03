import React from 'react';

const Navigation: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="p-6 flex justify-between items-center text-white animate-fadeInUp">
      <div className="text-sm font-medium animate-slideInLeft">FULLSTACK DEVELOPER</div>
      <div className="flex gap-6 text-sm animate-slideInRight">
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
    </nav>
  );
};

export default Navigation;
