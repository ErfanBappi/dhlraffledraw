import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Primary is now DHL Yellow #ffcb05 with Black text
    primary: "bg-[#ffcb05] hover:bg-[#e6b600] text-black border-2 border-[#ffcb05] focus:ring-yellow-400",
    secondary: "bg-black hover:bg-gray-800 text-white focus:ring-gray-600",
    outline: "border-2 border-black text-black hover:bg-gray-100 focus:ring-black",
    danger: "bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 focus:ring-red-500"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-xl tracking-wide",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};