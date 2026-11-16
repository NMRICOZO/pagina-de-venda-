import { useState } from 'react';
import {
  FileText,
  Printer,
  Sparkles,
  Palette,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import {
  KIT_ASSETS,
  INSIDE_PAGES_PREVIEWS,
  OFFICIAL_CHARACTERS,
  PRODUCT_PRICE,
} from '../data/kitContent';
import { BuyButton } from './BuyButton';
import { ResilientImage } from './ResilientImage';

interface PreviewSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
}

const HERO_PREVIEWS: PreviewSlide[] = [
  {
    id: 'mockup',
    label: 'Visão geral do Kit',
    image: KIT_ASSETS.heroMockup,
    alt: 'Mockup completo do Kit Natal Encantado na Escola impresso sobre mesa de madeira',
  },
  {
    id: 'capa',
    label: 'Capa oficial',
    image: KIT_ASSETS.coverArt,
    alt: 'Capa oficial ilustrada do Kit Natal Encantado na Escola',
  },
  {
    id: 'painel',
    label: 'Painel de Natal',
    image: INSIDE_PAGES_PREVIEWS[0].image,
    alt: 'Prévia do Painel Principal de Natal montado em sala de aula',
  },
  {
    id: 'atividades',
    label: 'Atividades',
    image: INSIDE_PAGES_PREVIEWS[5].image,
    alt: 'Prévia das atividades pedagógicas natalinas em PDF',
  },
];

const HERO_HIGHLIGHTS = [
  { icon: FileText, text: 'Produto digital em PDF' },
  { icon: Printer, text: 'Materiais prontos para imprimir' },
  { icon: Sparkles, text: 'Decoração natalina para sala de aula' },
  { icon: Palette, text: 'Atividades e elementos decorativos' },
];

export function HeroSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = HERO_PREVIEWS[activeSlideIndex];

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF4DC] via-[#FFFBF2] to-[#FFFFFF] pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      {/* Subtle decorative warm corner wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-[#F4C542]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#176B3A]/6 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Subheadline, 4 Key Highlights, Price & Primary CTA */}
          <div className="lg:col-span-6 flex flex-col items-start min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#176B3A]/10 border border-[#176B3A]/20 text-[#176B3A] text-xs sm:text-sm font-semibold mb-4">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Especial para Educação Infantil</span>
            </div>

            <h1 className="font-display font-bold text-[#17452D] text-[clamp(1.95rem,3.8vw,3.15rem)] leading-[1.13] tracking-tight text-balance mb-4">
              Transforme sua sala de aula em um Natal Encantado sem precisar
              criar tudo do zero!
            </h1>

            <p className="text-[#526456] text-base sm:text-lg leading-relaxed max-w-xl mb-5">
              Tenha materiais natalinos prontos para imprimir, recortar e montar,
              deixando sua sala muito mais bonita e especial para suas crianças.
            </p>

            {/* 4 Key Visual Highlights */}
            <ul className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="flex items-center gap-2.5 rounded-xl bg-white/90 border border-[#17452D]/10 px-3.5 py-2.5 text-sm font-medium text-[#17452D]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FFF4DC] text-[#176B3A] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{item.text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Product format & Price summary */}
            <div className="w-full max-w-md rounded-2xl bg-white border border-[#17452D]/12 p-4 sm:p-5 shadow-[0_10px_30px_-15px_rgba(23,69,45,0.14)] mb-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-[#17452D] text-sm sm:text-base leading-tight">
                    Kit Natal Encantado na Escola
                  </p>
                  <p className="text-xs sm:text-sm text-[#526456] mt-0.5">
                    Arquivo digital em PDF · Pronto para imprimir
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="block text-xs font-medium text-[#526456]">
                    Valor único
                  </span>
                  <span className="font-display font-bold text-2xl sm:text-3xl text-[#176B3A] tabular-nums tracking-tight">
                    {PRODUCT_PRICE}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="w-full sm:w-auto flex flex-col items-stretch sm:items-start gap-3">
              <BuyButton
                label="QUERO MEU KIT DE NATAL"
                variant="primary"
                className="w-full sm:w-auto"
              />

              <p className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-xs sm:text-sm text-[#526456]">
                <ShieldCheck
                  className="w-4 h-4 text-[#176B3A] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Pagamento seguro • Produto digital • Acesso após confirmação do
                  pagamento
                </span>
              </p>
            </div>
          </div>

          {/* Right Column: Official Kit Protagonist Visual + Interactive Preview */}
          <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 border border-[#17452D]/12 shadow-[0_24px_48px_-16px_rgba(23,69,45,0.16)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FFF4DC]">
                <ResilientImage
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  loading="eager"
                  className={`w-full h-full transition-transform duration-300 ${
                    currentSlide.id === 'capa'
                      ? 'object-contain p-2 bg-[#17452D]'
                      : 'object-cover'
                  }`}
                />
              </div>

              {/* Layered Official Cover Card Preview */}
              {currentSlide.id === 'mockup' && (
                <button
                  type="button"
                  onClick={() => setActiveSlideIndex(1)}
                  aria-label="Ver capa oficial do Kit em tamanho maior"
                  className="hidden sm:block absolute -bottom-5 -left-4 w-28 md:w-32 rounded-xl overflow-hidden border-4 border-white shadow-[0_14px_28px_-8px_rgba(23,69,45,0.32)] bg-[#17452D] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full">
                    <ResilientImage
                      src={KIT_ASSETS.coverArt}
                      alt="Capa oficial do Kit Natal Encantado na Escola"
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>
              )}

              {/* Interactive Page Preview Selector */}
              <div className="mt-3 sm:mt-4 sm:pl-28 md:pl-32 flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Prévias do Kit"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {HERO_PREVIEWS.map((slide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] ${
                          isActive
                            ? 'bg-[#176B3A] text-white'
                            : 'bg-[#FFF4DC] text-[#17452D] hover:bg-[#F4C542]/35'
                        }`}
                      >
                        {slide.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Official Characters Preview Strip */}
            <div className="rounded-2xl bg-white/90 border border-[#17452D]/10 px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center -space-x-2 overflow-hidden py-0.5 shrink-0">
                {OFFICIAL_CHARACTERS.map((char) => (
                  <div
                    key={char.id}
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-white bg-[#FFF4DC] overflow-hidden shrink-0 shadow-sm"
                    title={char.name}
                  >
                    <ResilientImage
                      src={char.image}
                      alt={char.name}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[#526456] font-medium leading-snug text-right">
                Inclui os <strong className="text-[#17452D]">6 personagens oficiais</strong>{' '}
                ilustrados
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
