import React from 'react';

interface LogoProps {
  light?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ light = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/unnamed.png"
        alt="Bondiva Logo"
        className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-sm ring-1 ring-white/15"
      />
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-zinc-900'
        }`}
      >
        Bondiva
      </span>
    </div>
  );
};
