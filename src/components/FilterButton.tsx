import React from 'react';
import { FilterButtonProps } from '@/lib/types';

const FilterButton: React.FC<FilterButtonProps> = ({ 
  active, 
  onClick, 
  children, 
  variant = 'filled' 
}) => {
  const baseClasses = "px-6 py-3 md:px-8 md:py-4 rounded-full font-medium text-2xl md:text-3xl transition-all duration-300 transform hover:scale-105 cursor-pointer min-w-[120px] md:min-w-[140px] text-center font-natural-charcoal tracking-wider";
  const variantClasses = {
    filled: active 
      ? 'bg-transparent text-orange-500 border-2 border-orange-500 shadow-none' 
      : 'bg-orange-400 text-white hover:bg-orange-500',
    outlined: active 
      ? 'bg-transparent text-orange-500 border-2 border-orange-500 shadow-none' 
      : 'bg-orange-300 text-white hover:bg-orange-400'
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </button>
  );
};

export default FilterButton;
