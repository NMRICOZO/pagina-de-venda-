import { Palette, BookOpen, FolderKanban, Sparkles } from 'lucide-react';
import {
  KIT_ASSETS,
  PROBLEM_SITUATIONS,
  ProblemSituation,
} from '../data/kitContent';
import { ResilientImage } from './ResilientImage';

function SituationIcon({ name }: { name: ProblemSituation['iconName'] }) {
  switch (name) {
    case 'palette':
      return <Palette className="w-5 h-5" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="w-5 h-5" aria-hidden="true" />;
    case 'folder':
      return <FolderKanban className="w-5 h-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          {/* Left: Classroom preparation visual */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-3xl bg-[#FFF4DC] p-3 border border-[#17452D]/12 shadow-[0_18px_40px_-16px_rgba(23,69,45,0.16)]">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FFFBF2]">
                <ResilientImage
                  src={KIT_ASSETS.vslCover}
                  alt="Sala de aula de Educação Infantil decorada para o Natal com mural e mesas de atividades"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-2 pt-3 pb-1 text-xs sm:text-sm font-medium text-[#526456] text-center">
                Ambiente escolar preparado com materiais natalinos coordenados
              </p>
            </div>
          </div>

          {/* Right: Empathic identification copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-sm font-semibold text-[#C62828] mb-2">
              A realidade da professora no final do ano
            </p>
            <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.7rem,3.1vw,2.5rem)] leading-tight text-balance mb-5">
              Dezembro já é corrido. Sua decoração não precisa ser mais uma
              preocupação!
            </h2>

            <div className="space-y-4 text-[#526456] text-base sm:text-lg leading-relaxed">
              <p>
                Entre atividades, relatórios, encerramento do ano e organização da
                turma, ainda existe a missão de preparar uma sala de aula bonita e
                acolhedora para o Natal.
              </p>
              <p>E começar cada decoração do zero pode consumir muito tempo.</p>
              <p className="font-semibold text-[#17452D]">
                Foi pensando nisso que criamos o Kit Natal Encantado na Escola.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Situation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROBLEM_SITUATIONS.map((item, index) => (
            <article
              key={item.id}
              className="rounded-2xl bg-[#FFFBF2] border border-[#17452D]/12 p-6 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#FFF4DC] border border-[#F4C542]/45 text-[#176B3A] flex items-center justify-center shrink-0">
                  <SituationIcon name={item.iconName} />
                </div>
                <span className="font-display text-sm font-semibold text-[#526456]/70 tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#17452D] text-lg leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-[#526456] text-sm sm:text-[15px] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
