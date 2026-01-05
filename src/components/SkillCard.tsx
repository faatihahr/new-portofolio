import React from 'react';
import { SkillCardProps } from '@/lib/types';

const SkillCard: React.FC<SkillCardProps> = ({ icon, title, skills, delay, color }) => (
  <div 
    className={`bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-rotate-1 animate-fadeInUp delay-${delay}`}
  >
    <div className="mb-4 animate-pulse-slow">{icon}</div>
    <h3 className="text-4xl font-bold mb-4 font-natural-charcoal">{title}</h3>
    <div className="space-y-3">
      {skills.map((skill, index) => (
        <div key={skill.name} className="flex items-center gap-2">
          <img 
            src={skill.icon} 
            alt={skill.name}
            className="w-5 h-5 mr-2"
          />
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  </div>
);

export default SkillCard;
