import { Check, FileText, ShieldCheck } from 'lucide-react';
import {
  KIT_ASSETS,
  KIT_CATEGORIES,
  PRODUCT_NAME,
  PRODUCT_PRICE,
} from '../data/kitContent';
import { BuyButton } from './BuyButton';
import { ResilientImage } from './ResilientImage';

export function OfferSection() {
  return (
    <section
      id="oferta"
      className="py-16 sm:py-24 bg-[#17452D] text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[420px] h-[420px] rounded-full bg-[#176B3A]/60 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#F4C542] mb-2">
            Material digital completo em PDF
          </p>
          <h2 className="font-display font-bold text-white text-[clamp(1.8rem,3.4vw,2.75rem)] leading-tight text-balance">
            Garanta agora seu {PRODUCT_NAME}!
          </h2>
        </div>

        <div className="rounded-3xl bg-white text-[#17452D] p-6 sm:p-10 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.4)] border border-[#F4C542]/45">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Official Cover */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[300px] rounded-2xl bg-[#17452D] p-3 shadow-lg border border-[#F4C542]/40">
                <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#17452D]">
                  <ResilientImage
                    src={KIT_ASSETS.coverArt}
                    alt={`Capa do ${PRODUCT_NAME} em PDF`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#176B3A]">
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Formato digital em PDF para imprimir</span>
              </div>
            </div>

            {/* Right: Summary & Conversion CTA */}
            <div className="lg:col-span-7 flex flex-col">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#17452D] mb-4">
                Conteúdo incluído no Kit:
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 mb-7">
                {KIT_CATEGORIES.map((material) => (
                  <li
                    key={material.id}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#526456]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#176B3A]/12 text-[#176B3A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check
                        className="w-3.5 h-3.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-medium text-[#17452D] capitalize">
                      {material.title}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Price Box */}
              <div className="rounded-2xl bg-[#FFF4DC] border border-[#F4C542]/60 p-5 sm:p-6 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#176B3A]">
                      Produto digital em PDF
                    </p>
                    <p className="font-display font-bold text-[#17452D] text-lg sm:text-xl">
                      {PRODUCT_NAME}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block text-xs font-medium text-[#526456]">
                      Valor único
                    </span>
                    <span className="font-display font-bold text-3xl sm:text-4xl text-[#176B3A] tabular-nums tracking-tight">
                      {PRODUCT_PRICE}
                    </span>
                  </div>
                </div>
              </div>

              <BuyButton
                label="SIM! QUERO MEU KIT POR R$ 24,90"
                variant="primary"
                fullWidth
              />

              <p className="mt-4 flex items-start sm:items-center justify-center gap-2 text-xs sm:text-sm text-[#526456] text-center">
                <ShieldCheck
                  className="w-4 h-4 text-[#176B3A] shrink-0 mt-0.5 sm:mt-0"
                  aria-hidden="true"
                />
                <span>
                  Após a confirmação do pagamento, você receberá as instruções
                  para acessar e baixar seu material.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
