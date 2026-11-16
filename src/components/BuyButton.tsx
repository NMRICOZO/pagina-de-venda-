import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL } from '../data/kitContent';

interface BuyButtonProps {
  label: string;
  variant?: 'primary' | 'compact' | 'gold';
  fullWidth?: boolean;
  className?: string;
}

export function BuyButton({
  label,
  variant = 'primary',
  fullWidth = false,
  className = '',
}: BuyButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-display font-bold tracking-tight rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 shrink-0 cursor-pointer active:scale-[0.99]';

  const variantStyles = {
    primary:
      'bg-[#C62828] hover:bg-[#A81F1F] text-white px-5 sm:px-7 py-4 text-sm sm:text-lg shadow-[0_10px_24px_-6px_rgba(198,40,40,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(198,40,40,0.55)] focus-visible:ring-[#C62828] min-h-[52px]',
    compact:
      'bg-[#C62828] hover:bg-[#A81F1F] text-white px-4 sm:px-5 py-2.5 text-sm shadow-sm focus-visible:ring-[#C62828] min-h-[42px] whitespace-nowrap',
    gold:
      'bg-[#F4C542] hover:bg-[#E7B52D] text-[#17452D] px-6 sm:px-8 py-4 text-base sm:text-lg shadow-[0_10px_24px_-6px_rgba(244,197,66,0.45)] focus-visible:ring-[#F4C542] min-h-[54px]',
  };

  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span className="text-center">{label}</span>
      <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
