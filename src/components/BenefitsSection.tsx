import {
  Clock,
  Layers,
  Printer,
  BookOpen,
  Home,
  SlidersHorizontal,
} from 'lucide-react';
import { BenefitItem, KIT_BENEFITS } from '../data/kitContent';

function BenefitIcon({ name }: { name: BenefitItem['iconName'] }) {
  switch (name) {
    case 'clock':
      return <Clock className="w-6 h-6" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-6 h-6" aria-hidden="true" />;
    case 'printer':
      return <Printer className="w-6 h-6" aria-hidden="true" />;
    case 'bookOpen':
      return <BookOpen className="w-6 h-6" aria-hidden="true" />;
    case 'home':
      return <Home className="w-6 h-6" aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className="w-6 h-6" aria-hidden="true" />;
  }
}

export function BenefitsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFBF2] border-y border-[#17452D]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-[#176B3A] mb-2">
            Por que escolher o Kit
          </p>
          <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight text-balance">
            Mais praticidade para você. Mais encanto para sua turma!
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {KIT_BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="rounded-2xl bg-white border border-[#17452D]/10 p-6 shadow-[0_8px_24px_-14px_rgba(23,69,45,0.14)] flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-xl bg-[#176B3A] text-[#F4C542] flex items-center justify-center shrink-0">
                <BenefitIcon name={benefit.iconName} />
              </div>

              <div>
                <h3 className="font-display font-bold text-[#17452D] text-lg leading-snug mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#526456] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
