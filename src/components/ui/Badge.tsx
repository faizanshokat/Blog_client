import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({ 
  children, 
  variant = 'default', 
  size = 'md',
  className = '' 
}: BadgeProps) {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };
  
  const variants = {
    default: `bg-gray-100 text-gray-800`,
    primary: `bg-blue-100 text-blue-800`,
    success: `bg-green-100 text-green-800`,
    warning: `bg-yellow-100 text-yellow-800`,
    danger: `bg-red-100 text-red-800`,
    info: `bg-blue-50 text-blue-700`,
  };
  
  return (
    <span
      className={`
        inline-flex items-center justify-center
        font-medium rounded-full
        transition-colors duration-200
        ${sizes[size]}
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
