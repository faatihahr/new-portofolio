import React from 'react';
import { FloatingDecorationProps } from '@/lib/types';

const FloatingDecoration: React.FC<FloatingDecorationProps> = ({ className, delay = 0 }) => (
  <div 
    className={`${className} animate-float`}
    style={{ animationDelay: `${delay}s` }}
  ></div>
);

export default FloatingDecoration;
