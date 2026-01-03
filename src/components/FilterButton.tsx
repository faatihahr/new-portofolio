import React from 'react';
import { FilterButtonProps } from '@/lib/types';

const FilterButton: React.FC<FilterButtonProps> = ({ 
  active, 
  onClick, 
  children, 
  variant = 'filled' 
}) => {
  const baseClasses = "px-4 py-2 md:px-6 md:py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 transform hover:scale-105 cursor-pointer";
  const variantClasses = {
    filled: active 
      ? 'bg-orange-500 text-white shadow-lg' 
      : 'bg-orange-400 text-white hover:bg-orange-500',
    outlined: active 
      ? 'bg-orange-500 text-white shadow-lg' 
      : 'bg-orange-300 text-white hover:bg-orange-400'
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </button>
  );
};

export default FilterButton;
