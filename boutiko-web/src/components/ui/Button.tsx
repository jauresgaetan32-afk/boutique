import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  children: ReactNode;
}

export default function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-boutiko text-white hover:bg-boutiko-dark focus:ring-boutiko",
    secondary: "bg-action text-white hover:bg-amber-600 focus:ring-action",
    outline: "border border-boutiko text-boutiko hover:bg-boutiko-light focus:ring-boutiko",
    danger: "bg-danger text-white hover:bg-red-700 focus:ring-danger",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}