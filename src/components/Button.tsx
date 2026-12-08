import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'inverse' | 'inverse-outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon = false,
  disabled = false,
  type = 'button',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 rounded-lg transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent';

  const sizes = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-sm min-h-[44px]',
    lg: 'px-7 py-3.5 text-base min-h-[48px]',
  };

  const variants = {
    primary:
      'bg-brand-navy text-white hover:bg-brand-accent shadow-xs',
    secondary:
      'bg-brand-accent text-white hover:bg-brand-secondary shadow-xs',
    outline:
      'border border-slate-300 bg-white text-brand-text hover:border-brand-navy hover:bg-slate-50',
    inverse:
      'bg-white text-brand-navy hover:bg-slate-100',
    'inverse-outline':
      'border border-white/25 bg-transparent text-white hover:bg-white/10',
  };

  const classes = `${baseStyles} ${sizes[size]} ${variants[variant]} ${
    disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
};