import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
}

export function Card({ children, className, hoverEffect = true, ...props }: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          'rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md p-6 transition-all duration-300',
          hoverEffect && 'hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-1',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
}
