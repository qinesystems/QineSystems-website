import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  division?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  division,
  size = 'md',
}) => {
  const iconSize =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  const textColor = variant === 'dark' ? 'text-white' : 'text-slate-900';
  const subColor = variant === 'dark' ? 'text-amber-400' : 'text-blue-600';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} shrink-0 overflow-hidden rounded-xl border ${
          variant === 'dark' ? 'border-amber-500/30 bg-black' : 'border-slate-800 bg-black'
        } shadow-sm`}
      >
        <img
          src="/images/qinesystems-logo.png"
          alt="QineSystems Official Logo"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-lg ${textColor}`}>
          Qine<span className={subColor}>Systems</span>
        </span>
        {division && (
          <span
            className={`text-[10px] font-mono uppercase tracking-widest mt-0.5 ${
              variant === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {division}
          </span>
        )}
      </div>
    </div>
  );
};
