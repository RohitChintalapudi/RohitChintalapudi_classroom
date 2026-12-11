import React from 'react';

interface ChalkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const ChalkButton: React.FC<ChalkButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}) => {
  const base =
    'cartoon-btn inline-flex items-center justify-center gap-2 font-body text-xs sm:text-sm font-bold disabled:opacity-45 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#EFD17C] text-[#102A22] px-4 py-2 hover:bg-[#f7df99]',
    outline:
      'border-[#F5F0DF] bg-[#102A22]/60 text-[#F5F0DF] px-4 py-2 hover:border-[#EFD17C] hover:text-[#EFD17C]',
    ghost:
      'border-transparent shadow-none text-[#EFD17C] px-2 py-1 hover:underline underline-offset-4',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
