import { ShoppingBag, FileText, Printer, Scissors } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from '../data/kitContent';

function StepIcon({ name }: { name: HowItWorksStep['iconName'] }) {
  switch (name) {
    case 'shopping':
      return <ShoppingBag className="w-6 h-6" aria-hidden="true" />;
    case 'file':
      return <FileText className="w-6 h-6" aria-hidden="true" />;
    case 'printer':
      return <Printer className="w-6 h-6" aria-hidden="true" />;
    case 'scissors':
      return <Scissors className="w-6 h-6" aria-hidden="true" />;
  }
}

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-16 sm:py-24 bg-[#FFF4DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-[#176B3A] mb-2">
            Como utilizar o material
          </p>
          <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight text-balance">
            É simples: baixe, imprima e comece a montar!
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl bg-white border border-[#17452D]/10 p-6 shadow-[0_10px_28px_-14px_rgba(23,69,45,0.14)] flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#176B3A] text-[#F4C542] flex items-center justify-center shrink-0">
                  <StepIcon name={step.iconName} />
                </div>
                <span className="font-display font-bold text-2xl text-[#176B3A]/30 tabular-nums">
                  {step.number}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#17452D] text-lg leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#526456] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
