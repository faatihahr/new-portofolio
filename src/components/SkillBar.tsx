import React from 'react';
import { SkillBarProps } from '@/lib/types';

const SkillBar: React.FC<SkillBarProps> = ({ name, percentage, delay, gradient }) => (
  <div className={`animate-fadeInUp delay-${delay}`}>
    <div className="flex justify-between mb-2">
      <span className="font-semibold font-belgiano text-xl">{name}</span>
      <span>{percentage}%</span>
    </div>
    <div className="h-3 bg-white/20 rounded-full overflow-hidden">
      <div 
        className={`h-full bg-gradient-to-r ${gradient} rounded-full animate-slideInLeft`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

export default SkillBar;
