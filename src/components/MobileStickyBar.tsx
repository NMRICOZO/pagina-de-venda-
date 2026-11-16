import { CHECKOUT_URL, PRODUCT_PRICE } from '../data/kitContent';
import { ArrowRight } from 'lucide-react';

interface MobileStickyBarProps {
  visible: boolean;
}

export function MobileStickyBar({ visible }: MobileStickyBarProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#17452D]/15 px-4 py-2.5 shadow-[0_-8px_24px_rgba(23,69,45,0.12)] transition-transform duration-200 ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
        <div className="leading-tight shrink-0">
          <span className="block text-[11px] font-medium text-[#526456]">
            Kit em PDF
          </span>
          <span className="font-display font-bold text-lg text-[#176B3A] tabular-nums">
            {PRODUCT_PRICE}
          </span>
        </div>

        <a
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C62828] hover:bg-[#A81F1F] text-white font-display font-bold text-sm px-4 py-3 rounded-xl min-h-[44px] shadow-sm whitespace-nowrap"
        >
          <span>QUERO MEU KIT</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
