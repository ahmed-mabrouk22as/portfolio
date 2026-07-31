import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'signal' | 'data';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    default: 'border-border-custom text-text-muted hover:border-signal/40 hover:text-text-primary',
    signal: 'border-signal/40 text-signal bg-signal/5',
    data: 'border-data/40 text-data bg-data/5',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-mono tracking-wide border transition-colors duration-150 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
