import React from 'react';
import { CalendarCheck } from 'lucide-react';

export const BOOKING_URL = 'https://booking.easy-rez.com/roma-norte-6/es/home';

interface BookingButtonProps {
  label?: string;
  variant?: 'primary' | 'outline';
  className?: string;
  showIcon?: boolean;
}

export default function BookingButton({
  label = 'RESERVAR',
  variant = 'primary',
  className = '',
  showIcon = true,
}: BookingButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 sm:gap-2.5 font-medium transition-all duration-300 rounded-lg text-xs uppercase tracking-wider select-none px-4 py-2.5 sm:px-5 sm:py-3';

  const variants = {
    primary:
      'bg-[#981A15] hover:bg-[#B8241D] text-[#F4F5F1] font-semibold shadow-glow-red hover:scale-[1.02] active:scale-[0.98] border border-[#981A15]',
    outline:
      'bg-transparent border border-[#981A15]/60 hover:border-[#981A15] text-[#F4F5F1] hover:bg-[#981A15]/15',
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
      aria-label={label}
    >
      {showIcon && <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />}
      <span>{label}</span>
    </a>
  );
}
