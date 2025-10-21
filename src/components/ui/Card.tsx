import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  glass?: boolean;
}

export function Card({ 
  children, 
  className = '', 
  padding = 'md',
  hover = false,
  glass = false
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };
  
  const hoverStyles = hover ? 'hover:shadow-lg transition-shadow duration-200' : '';
  
  const baseStyles = glass
    ? `backdrop-blur-lg bg-white/80 border border-gray-200/50`
    : `bg-white border border-gray-200`;
  
  return (
    <div 
      className={`
        ${baseStyles}
        rounded-lg shadow-sm 
        ${paddingStyles[padding]} 
        ${hoverStyles} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}
