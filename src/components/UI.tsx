import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'success' | 'cyberpunk' | 'medieval' | 'pirate';
}

export const PixelButton: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  let bgClass = 'bg-blue-600 hover:bg-blue-500';
  let borderClass = 'border-blue-800';

  switch (variant) {
    case 'danger':
      bgClass = 'bg-red-600 hover:bg-red-500';
      borderClass = 'border-red-900';
      break;
    case 'success':
      bgClass = 'bg-green-600 hover:bg-green-500';
      borderClass = 'border-green-900';
      break;
    case 'cyberpunk':
      bgClass = 'bg-fuchsia-600 hover:bg-fuchsia-500 text-cyan-200';
      borderClass = 'border-fuchsia-900';
      break;
    case 'medieval':
      bgClass = 'bg-stone-600 hover:bg-stone-500 text-yellow-500';
      borderClass = 'border-stone-900';
      break;
    case 'pirate':
      bgClass = 'bg-amber-700 hover:bg-amber-600 text-orange-100';
      borderClass = 'border-amber-900';
      break;
  }

  return (
    <button
      className={`relative px-3 py-2 md:px-4 md:py-2 font-bold text-base md:text-2xl tracking-widest uppercase transition-all transform active:translate-y-1 ${bgClass} border-b-4 ${borderClass} pixel-border pixel-text-shadow ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  variant?: 'default' | 'cyberpunk' | 'medieval' | 'pirate';
}

export const PixelCard: React.FC<CardProps> = ({ children, title, variant = 'default', className = '', ...props }) => {
  let bgClass = 'bg-slate-800/90';
  let borderClass = 'border-slate-600';

  switch (variant) {
    case 'cyberpunk':
      bgClass = 'bg-purple-900/80';
      borderClass = 'border-cyan-500';
      break;
    case 'medieval':
      bgClass = 'bg-stone-800/90';
      borderClass = 'border-stone-500';
      break;
    case 'pirate':
      bgClass = 'bg-amber-900/90';
      borderClass = 'border-amber-500';
      break;
  }

  return (
    <div className={`relative p-4 md:p-6 border-4 ${borderClass} ${bgClass} pixel-border ${className}`} {...props}>
      {title && (
        <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4 text-center pixel-text-shadow text-white tracking-wider">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
};
