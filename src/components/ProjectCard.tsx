import React from 'react';
import { ProjectCardProps } from '@/lib/types';

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, isVisible, onClick }) => (
  <div 
    className={`relative ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
  >
    <div className="aspect-video w-full">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer" 
        onClick={onClick}
      />
    </div>
    <div className="mt-3 text-center">
      <h3 className="font-bold text-4xl text-green-800 font-natural-charcoal">
        {project.title}
      </h3>
    </div>
  </div>
);

export default ProjectCard;
