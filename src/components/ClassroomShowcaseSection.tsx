import { CLASSROOM_APPLICATIONS } from '../data/kitContent';
import { ResilientImage } from './ResilientImage';
import { BuyButton } from './BuyButton';

export function ClassroomShowcaseSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-[#C62828] mb-2">
            Exemplos de aplicação dos materiais
          </p>
          <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.75rem,3.2vw,2.55rem)] leading-tight text-balance mb-3">
            Imagine sua sala de aula entrando no clima do Natal!
          </h2>
          <p className="text-[#526456] text-base sm:text-lg leading-relaxed">
            Confira exemplos ilustrativos de como os itens do Kit podem compor o
            mural, a porta, o cantinho de fotos e as mesas de atividades da turma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {CLASSROOM_APPLICATIONS.map((scene) => (
            <article
              key={scene.id}
              className="group rounded-3xl bg-[#FFFBF2] border border-[#17452D]/12 overflow-hidden shadow-[0_14px_34px_-16px_rgba(23,69,45,0.16)] flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#FFF4DC]">
                <ResilientImage
                  src={scene.image}
                  alt={scene.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-[#176B3A] mb-1">
                  {scene.spaceLabel}
                </span>
                <h3 className="font-display font-bold text-[#17452D] text-xl leading-snug mb-2">
                  {scene.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#526456] leading-relaxed">
                  {scene.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <BuyButton label="GARANTIR MEU KIT" variant="primary" />
        </div>
      </div>
    </section>
  );
}
