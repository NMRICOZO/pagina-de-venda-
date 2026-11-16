import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { INSIDE_PAGES_PREVIEWS, InsidePagePreview } from '../data/kitContent';
import { ResilientImage } from './ResilientImage';
import { BuyButton } from './BuyButton';

type FilterType = 'Todos' | InsidePagePreview['category'];

const FILTERS: FilterType[] = ['Todos', 'Decoração', 'Atividades', 'Organização'];

export function MaterialsGallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('Todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePreviews =
    activeFilter === 'Todos'
      ? INSIDE_PAGES_PREVIEWS
      : INSIDE_PAGES_PREVIEWS.filter((item) => item.category === activeFilter);

  const selectedItem =
    selectedIndex !== null ? visiblePreviews[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePreviews.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePreviews.length) % visiblePreviews.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visiblePreviews.length]);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
  };

  return (
    <section id="por-dentro" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#176B3A] mb-2">
              Mostre o material em detalhes
            </p>
            <h2 className="font-display font-bold text-[#17452D] text-[clamp(1.75rem,3.3vw,2.6rem)] leading-tight text-balance mb-2">
              Veja por dentro o material que você vai receber!
            </h2>
            <p className="text-sm sm:text-base text-[#526456]">
              Clique em qualquer página abaixo para ampliar e observar os detalhes
              das ilustrações e folhas do Kit.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filtrar prévias das páginas"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFF4DC] border border-[#17452D]/10 self-start"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] ${
                    isSelected
                      ? 'bg-[#176B3A] text-white shadow-sm'
                      : 'text-[#17452D] hover:bg-white/70'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inside PDF Page Mockups Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visiblePreviews.map((item, idx) => (
            <article
              key={item.id}
              className="group rounded-2xl bg-[#FFFBF2] border border-[#17452D]/12 p-3 flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(23,69,45,0.18)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Ampliar ${item.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-[#17452D]/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
              >
                <ResilientImage
                  src={item.image}
                  alt={`Prévia real de página do Kit: ${item.title}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-lg bg-white/95 text-[#17452D] text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Ampliar</span>
                </span>
              </button>

              <div className="pt-3.5 px-1.5 pb-1.5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-medium text-[#526456] mb-1">
                  <span className="tabular-nums font-semibold text-[#176B3A]">
                    {item.pageLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>

                <h3 className="font-display font-bold text-[#17452D] text-base sm:text-lg leading-snug mb-1">
                  {item.title}
                </h3>

                <p className="text-sm text-[#526456] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <BuyButton label="QUERO PREPARAR MINHA SALA" variant="primary" />
          <p className="text-xs sm:text-sm text-[#526456]">
            Acesso em PDF para imprimir e montar no seu ritmo
          </p>
        </div>
      </div>

      {/* Interactive Zoom Lightbox Modal with Prev/Next */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="material-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17452D]/75 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-white p-4 sm:p-6 shadow-2xl border border-[#17452D]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium text-[#176B3A] mb-0.5">
                  {selectedItem.pageLabel} · {selectedItem.category}
                </p>
                <h3
                  id="material-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-[#17452D]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar prévia ampliada"
                className="w-10 h-10 rounded-xl bg-[#FFF4DC] text-[#17452D] hover:bg-[#F4C542]/40 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FFF4DC] mb-4">
              <ResilientImage
                src={selectedItem.image}
                alt={`Prévia ampliada: ${selectedItem.title}`}
                className="w-full h-full object-cover"
              />

              {visiblePreviews.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visiblePreviews.length) %
                          visiblePreviews.length
                      )
                    }
                    aria-label="Prévia anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#17452D] shadow-md flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visiblePreviews.length)
                    }
                    aria-label="Próxima prévia"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#17452D] shadow-md flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[#526456] text-sm sm:text-base leading-relaxed">
                {selectedItem.caption}
              </p>
              <span className="text-xs font-medium text-[#526456] tabular-nums">
                {selectedIndex + 1} de {visiblePreviews.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
