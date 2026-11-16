import { ShieldCheck } from 'lucide-react';
import { PRODUCT_NAME, PRODUCT_PRICE } from '../data/kitContent';
import { BuyButton } from './BuyButton';

export function FinalCtaSection() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#FFF4DC] to-[#FBEBC8] border-t border-[#17452D]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="rounded-3xl bg-[#176B3A] text-white px-6 py-10 sm:px-12 sm:py-14 shadow-[0_24px_48px_-16px_rgba(23,69,45,0.3)] border border-[#F4C542]/40">
          <p className="text-xs sm:text-sm font-semibold text-[#F4C542] mb-2">
            {PRODUCT_NAME}
          </p>

          <h2 className="font-display font-bold text-white text-[clamp(1.75rem,3.4vw,2.65rem)] leading-tight text-balance mb-4">
            Prepare um Natal Encantado para sua turma!
          </h2>

          <p className="text-[#FFF4DC] text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-7">
            Tenha mais praticidade na preparação da sua sala de aula e transforme
            essa época especial em momentos cheios de criatividade e encanto.
          </p>

          <div className="inline-flex flex-col items-center mb-7">
            <span className="text-xs sm:text-sm font-medium text-[#FFF4DC]/85 mb-1">
              Produto digital em PDF · Valor único
            </span>
            <span className="font-display font-bold text-4xl sm:text-5xl text-[#F4C542] tabular-nums tracking-tight">
              {PRODUCT_PRICE}
            </span>
          </div>

          <div className="flex justify-center">
            <BuyButton
              label="GARANTIR MEU KIT"
              variant="gold"
              className="w-full sm:w-auto"
            />
          </div>

          <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[#FFF4DC]/90">
            <ShieldCheck
              className="w-4 h-4 text-[#F4C542] shrink-0"
              aria-hidden="true"
            />
            <span>
              Pagamento seguro • Produto digital • Acesso após confirmação do
              pagamento
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
