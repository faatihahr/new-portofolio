import React, { useState } from 'react';
import { HeroSectionProps } from '@/lib/types';
import Navigation from './Navigation';
import FilterButton from './FilterButton';
import ProjectCard from './ProjectCard';
import FloatingDecoration from './FloatingDecoration';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSection: React.FC<HeroSectionProps> = ({ 
  activeFilter, 
  setActiveFilter, 
  filteredProjects, 
  isVisible, 
  scrollY,
  onProjectClick
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const projectsPerSlide = 2;
  const totalSlides = Math.ceil(filteredProjects.length / projectsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentProjects = () => {
    const startIndex = currentSlide * projectsPerSlide;
    const projects = filteredProjects.slice(startIndex, startIndex + projectsPerSlide);
    console.log('Current projects:', projects);
    console.log('Total slides:', totalSlides);
    return projects;
  };

  return (
  <div id="hero" className="min-h-screen relative overflow-hidden">
    <FloatingDecoration className="absolute top-20 left-10 w-32 h-32 bg-white opacity-20 rounded-full" />
    <FloatingDecoration className="absolute top-40 right-20 w-24 h-24 bg-white opacity-20 rounded-full" delay={1} />
    <FloatingDecoration className="absolute bottom-40 left-1/4 w-40 h-40 bg-white opacity-10 rounded-full" delay={2} />
    
    <Navigation />

    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-500px)] pt-20 pb-2">
      <h1 
        className={`text-6xl md:text-[12rem] font-bold text-orange-500 mb-16 tracking-tight md:leading-tight leading-snug text-center ${isVisible ? 'animate-scaleIn' : 'opacity-0'} font-natural-charcoal`}
        style={{
          textShadow: '4px 4px 0px rgba(255,255,255,0.3)',
          transform: `translateY(${scrollY * 0.5}px)`,
          wordBreak: 'break-word',
          maxWidth: '90vw'
        }}
      >
        Faatihah Rahmatillah
      </h1>

      <div className={`flex flex-wrap justify-center gap-2 md:gap-4 mb-12 ${isVisible ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
        <FilterButton active={activeFilter === 'frontend'} onClick={() => setActiveFilter('frontend')}>
          frontend
        </FilterButton>
        <FilterButton active={activeFilter === 'backend'} onClick={() => setActiveFilter('backend')}>
          backend
        </FilterButton>
        <FilterButton active={activeFilter === 'fullstack'} onClick={() => setActiveFilter('fullstack')}>
          fullstack
        </FilterButton>
        <FilterButton active={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>
          all
        </FilterButton>
      </div>

      <div className="relative w-full max-w-7xl px-6">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={totalSlides <= 1}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
            {getCurrentProjects().map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
                isVisible={isVisible} 
                onClick={() => onProjectClick(project)}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={totalSlides <= 1}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {totalSlides > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white w-8' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
  );
};

export default HeroSection;
