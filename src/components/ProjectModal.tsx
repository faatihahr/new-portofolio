import React from 'react';
import { Project } from '@/lib/types';
import { X } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn">
        <div className="relative">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-96 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-4xl font-bold text-gray-800 font-natural-charcoal">
              {project.title}
            </h2>
            <span className="px-2 py-1 rounded-full text-sm font-medium bg-orange-400 text-white hover:bg-orange-500 transition-all duration-300 transform hover:scale-105 cursor-pointer font-belgiano">
              {project.category}
            </span>
          </div>
          
          <p className="text-lg text-gray-600 leading-relaxed mb-8 font-belgiano">
            {project.description}
          </p>
          
          <div className="flex gap-4">
            {project.liveUrl && (
              <button 
                onClick={() => window.open(project.liveUrl, '_blank')}
                className="px-4 py-2 rounded-full font-medium bg-orange-400 text-white hover:bg-orange-500 transition-all duration-300 transform hover:scale-105 cursor-pointer font-belgiano"
              >
                View Live
              </button>
            )}
            {project.githubUrl && (
              <button 
                onClick={() => window.open(project.githubUrl, '_blank')}
                className="px-4 py-2 rounded-full font-medium bg-orange-400 text-white hover:bg-orange-500 transition-all duration-300 transform hover:scale-105 cursor-pointer font-belgiano"
              >
                View Code
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
