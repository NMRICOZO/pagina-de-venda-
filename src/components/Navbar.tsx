import { Sparkles } from 'lucide-react';
import { BuyButton } from './BuyButton';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#17452D]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-[#17452D] font-display font-bold text-sm sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] rounded-lg px-1 py-1"
        >
          <span
            className="w-8 h-8 rounded-lg bg-[#176B3A] text-[#F4C542] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Sparkles className="w-4 h-4" />
          </span>
          <span>Kit Natal Encantado na Escola</span>
        </a>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#526456]"
        >
          <a
            href="#conteudo"
            className="hover:text-[#176B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Conteúdo
          </a>
          <a
            href="#por-dentro"
            className="hover:text-[#176B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Por dentro
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[#176B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Como funciona
          </a>
          <a
            href="#duvidas"
            className="hover:text-[#176B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Dúvidas
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden sm:flex items-center shrink-0">
          <BuyButton label="Garantir meu Kit" variant="compact" />
        </div>
      </div>
    </header>
  );
}
