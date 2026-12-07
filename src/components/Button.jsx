import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-colors duration-200 rounded-full cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-sm sm:text-base px-6 py-3 gap-2'
  };

  const variantStyles = {
    primary: 'bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] shadow-sm',
    accent: 'bg-[#2557D6] text-white hover:bg-[#1D4ED8] shadow-sm',
    secondary:
      'bg-white text-[#18181B] border border-[#E5E4DF] hover:border-[#18181B]/40 hover:bg-[#F3F2EE]',
    ghost: 'bg-transparent text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
  };

  const classes = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 17 : 15;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={iconSize} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon size={iconSize} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
}
