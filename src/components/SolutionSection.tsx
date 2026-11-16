import {
  KIT_ASSETS,
  KIT_CATEGORIES,
  OFFICIAL_CHARACTERS,
} from '../data/kitContent';
import { ResilientImage } from './ResilientImage';
import { BuyButton } from './BuyButton';

export function SolutionSection() {
  return (
    <section id="conteudo" className="py-16 sm:py-24 bg-[#FFF4DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top split: Featured Official Cover + Product Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[330px] rounded-3xl bg-[#17452D] p-3.5 shadow-[0_24px_48px_-14px_rgba(23,69,45,0.28)] border border-[#F4C542]/40">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#17452D]">
                <ResilientImage
                  src={KIT_ASSETS.coverArt}
                  alt="Capa oficial do Kit Natal Encantado na Escola"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs font-medium text-[#FFF4DC]">
                <span>Kit Natal Encantado na Escola</span>
                <span className="text-[#F4C542] font-semibold">PDF Digital</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#176B3A] mb-2">
              Apresentação do produto
            </p>
            <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.75rem,3.3vw,2.65rem)] leading-tight text-balance mb-5">
              Tudo o que você precisa para preparar um Natal especial na escola!
            </h2>
            <p className="text-[#526456] text-base sm:text-lg leading-relaxed mb-6">
              Um conjunto organizado de materiais digitais em PDF com decoração,
              personagens ilustrados e atividades natalinas para ajudar você a
              preparar a sala de aula e viver momentos especiais com sua turma.
            </p>

            {/* 6 Official Characters Mini-Showcase */}
            <div className="rounded-2xl bg-white/90 border border-[#17452D]/12 p-4 sm:p-5">
              <p className="font-display font-bold text-[#17452D] text-base mb-3">
                Os 6 personagens oficiais incluídos no Kit:
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {OFFICIAL_CHARACTERS.map((character) => (
                  <div key={character.id} className="text-center">
                    <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#FFF4DC] border border-[#17452D]/10 mb-1.5">
                      <ResilientImage
                        src={character.image}
                        alt={`Personagem oficial ${character.name}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="block font-display font-semibold text-xs text-[#17452D] leading-tight">
                      {character.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Cards of the Real Categories */}
        <div className="pt-10 border-t border-[#17452D]/12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-display font-bold text-[#17452D] text-2xl sm:text-3xl mb-2 text-balance">
              Materiais organizados por categorias prontas para uso
            </h3>
            <p className="text-[#526456] text-sm sm:text-base">
              Cada categoria traz arquivos prontos para imprimir, recortar e
              montar na sua sala de aula.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {KIT_CATEGORIES.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-white border border-[#17452D]/10 overflow-hidden shadow-[0_10px_26px_-14px_rgba(23,69,45,0.16)] flex flex-col transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFFBF2]">
                  <ResilientImage
                    src={item.image}
                    alt={`Prévia da categoria ${item.title}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526456] mb-1">
                    <span className="tabular-nums font-semibold text-[#176B3A]">
                      {item.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h4 className="font-display font-bold text-[#17452D] text-lg leading-snug mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#526456] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <BuyButton label="QUERO MEU KIT DE NATAL" variant="primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
