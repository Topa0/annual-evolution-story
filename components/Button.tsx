import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-6 py-3 rounded-full font-serif font-bold transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md";
  
  const variants = {
    primary: "bg-vintage-gold text-vintage-dark hover:bg-[#E5C070]",
    secondary: "bg-vintage-brown text-vintage-paper hover:bg-[#7D5548]",
    outline: "border-2 border-vintage-gold text-vintage-gold hover:bg-vintage-gold/10",
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className} flex items-center justify-center`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></span>
      ) : null}
      {children}
    </button>
  );
};

export default Button;
