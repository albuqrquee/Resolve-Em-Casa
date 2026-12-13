import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL } from '../data/landingContent';

interface CtaButtonProps {
  label: string;
  size?: 'sm' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export function CtaButton({
  label,
  size = 'lg',
  fullWidth = false,
  className = '',
}: CtaButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'min-h-[40px] px-3.5 py-2 text-xs sm:px-4 sm:text-sm'
      : 'min-h-[52px] px-5 py-3.5 text-[15px] sm:px-6 sm:text-base';

  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#E85A0C] font-bold text-white shadow-md shadow-black/25 transition-all duration-150 ease-out hover:bg-[#D14C06] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 ${sizeClasses} ${
        fullWidth ? 'w-full sm:w-auto' : ''
      } ${className}`}
    >
      <span>{label}</span>
      {size === 'lg' && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
