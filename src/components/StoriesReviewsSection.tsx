import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Heart,
  MoreHorizontal,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import { STORIES_REVIEWS_ITEMS } from '../data/storiesReviews';
import {
  formatInstagramHandle,
  getAuthorizedCustomerName,
  getClampedRating,
  getNextStoryIndex,
  getPrevStoryIndex,
  hasRealReview,
  shouldShowVerifiedBadge,
  type StoryReviewItem,
} from '../utils/storiesCarousel';
import { BuyButton } from './BuyButton';
import { ResilientImage } from './ResilientImage';

interface StoryCardProps {
  item: StoryReviewItem;
  index: number;
  total: number;
  isActive: boolean;
}

function StoryCard({ item, index, total, isActive }: StoryCardProps) {
  const [liked, setLiked] = useState(false);

  const realReview = hasRealReview(item);
  const customerName = getAuthorizedCustomerName(item);
  const rating = getClampedRating(item);
  const showVerified = shouldShowVerifiedBadge(item);
  const handle = formatInstagramHandle(item.instagramHandle);

  return (
    <motion.article
      data-testid={`story-card-${index}`}
      aria-label={`Story de ${handle}: ${item.environmentLabel}`}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index, 3) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileTap={{ scale: 0.985 }}
      className="relative snap-center sm:snap-start shrink-0 w-[80vw] max-w-[306px] sm:w-[294px] lg:w-[300px] aspect-[9/16] rounded-[28px] overflow-hidden bg-[#17452D] border border-[#17452D]/15 shadow-[0_18px_36px_-18px_rgba(23,69,45,0.28)] select-none group will-change-transform"
    >
      {/* Full-bleed vertical 9:16 classroom photo */}
      <ResilientImage
        src={item.photo}
        alt={item.photoAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Light top gradient scrim for Instagram Stories header legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-black/70 via-black/30 to-transparent"
      />

      {/* Light bottom gradient scrim for Instagram Stories reply bar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-black/75 via-black/30 to-transparent"
      />

      {/* Stories foreground layout */}
      <div className="relative z-10 h-full flex flex-col justify-between p-3 sm:p-3.5">
        <div>
          {/* 1. Instagram Stories progress bars */}
          <div aria-hidden="true" className="flex items-center gap-1 mb-2.5">
            {Array.from({ length: total }).map((_, segIdx) => {
              const isPast = segIdx < index;
              const isCurrent = segIdx === index;
              return (
                <span
                  key={segIdx}
                  className="h-[2.5px] flex-1 rounded-full bg-white/35 overflow-hidden"
                >
                  <span
                    className={`block h-full rounded-full transition-all duration-300 ${
                      isPast
                        ? 'w-full bg-white/90'
                        : isCurrent
                          ? isActive
                            ? 'w-full bg-white'
                            : 'w-2/3 bg-white/95'
                          : 'w-0'
                    }`}
                  />
                </span>
              );
            })}
          </div>

          {/* 2. Authentic Instagram Story profile header */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F4C542] via-[#E1306C] to-[#C62828] p-[2px] shrink-0 shadow-sm"
              >
                <span
                  className="w-full h-full rounded-full border border-black/20 flex items-center justify-center text-[11px] font-display font-bold text-white tracking-tight"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.avatarInitials}
                </span>
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-sans font-semibold text-xs text-white leading-tight truncate drop-shadow-sm">
                    {handle}
                  </span>
                  <span className="text-[11px] font-normal text-white/80 shrink-0 drop-shadow-sm">
                    {item.postedAgo}
                  </span>
                </div>
                <p className="text-[10.5px] text-white/85 leading-tight truncate drop-shadow-sm">
                  {item.environmentLabel}
                </p>
              </div>
            </div>

            <MoreHorizontal
              className="w-4 h-4 text-white/85 shrink-0 drop-shadow-sm"
              aria-hidden="true"
            />
          </div>

          {/* 3. Authentic Instagram Story sticker-style customer review box */}
          {realReview && (
            <div className="rounded-2xl bg-[#FFFDF9]/94 backdrop-blur-md border border-white/80 px-3 py-2.5 text-[#17452D] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.42)]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="font-display font-bold text-lg leading-none text-[#C62828] select-none"
                  >
                    “
                  </span>
                  {rating !== null && (
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Avaliação ${rating} de 5 estrelas`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-3 h-3 ${
                            starIdx < rating
                              ? 'text-[#F4C542] fill-[#F4C542]'
                              : 'text-[#17452D]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {showVerified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#176B3A]">
                    <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Cliente</span>
                  </span>
                )}
              </div>

              <blockquote className="text-[12px] leading-[1.38] text-[#17452D] font-medium">
                {item.reviewText}
              </blockquote>

              {customerName && (
                <p className="mt-1.5 text-[10.5px] font-semibold text-[#526456]">
                  — {customerName}
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. Authentic Instagram Stories bottom reply & reaction bar */}
        <div className="flex items-center gap-2 pt-2">
          <div className="flex-1 min-w-0 rounded-full bg-black/35 backdrop-blur-sm border border-white/30 px-3 py-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-white/95 truncate">
              {item.storyFooterTag}
            </span>
            <span className="text-[10px] text-[#F4C542] font-semibold shrink-0">
              🎄
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLiked((prev) => !prev);
            }}
            aria-pressed={liked}
            aria-label={liked ? `Remover curtida do story de ${handle}` : `Curtir story de ${handle}`}
            className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/45 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-150 ${
                liked
                  ? 'text-[#FF3040] fill-[#FF3040] scale-110'
                  : 'text-white'
              }`}
              aria-hidden="true"
            />
          </button>

          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/90 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function StoriesReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
    pointerId: number | null;
  }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    pointerId: null,
  });

  const [isPointerDragging, setIsPointerDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const total = STORIES_REVIEWS_ITEMS.length;

  const updateScrollIndicators = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - 8);

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>('[data-testid^="story-card-"]')
    );
    if (cards.length === 0) return;

    const trackRect = track.getBoundingClientRect();
    const isDesktopWide = track.clientWidth >= 640;
    const referenceX = isDesktopWide
      ? trackRect.left + 24
      : trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardPoint = isDesktopWide ? rect.left : rect.left + rect.width / 2;
      const distance = Math.abs(cardPoint - referenceX);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    updateScrollIndicators();
    window.addEventListener('resize', updateScrollIndicators);
    return () => window.removeEventListener('resize', updateScrollIndicators);
  }, [updateScrollIndicators]);

  const scrollToIndex = (targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(
      `[data-testid="story-card-${targetIndex}"]`
    );
    if (!card) return;

    const isDesktopWide = track.clientWidth >= 640;
    const targetLeft = isDesktopWide
      ? card.offsetLeft - track.offsetLeft
      : card.offsetLeft -
        track.offsetLeft -
        (track.clientWidth - card.clientWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    setActiveIndex(targetIndex);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // On mobile touch screens, let native 60fps touch scroll + snap-mandatory handle finger swipes.
    if (e.pointerType === 'touch') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a')) return;

    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      pointerId: e.pointerId,
    };
    track.setPointerCapture?.(e.pointerId);
    setIsPointerDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const track = trackRef.current;
    if (track && dragStateRef.current.pointerId !== null) {
      try {
        track.releasePointerCapture?.(dragStateRef.current.pointerId);
      } catch {
        // Ignore if capture was already released
      }
    }
    dragStateRef.current.isDown = false;
    dragStateRef.current.pointerId = null;
    setIsPointerDragging(false);

    if (track) {
      const deltaX = e.clientX - dragStateRef.current.startX;
      if (Math.abs(deltaX) > 24) {
        updateScrollIndicators();
      }
    }
  };

  const handlePrev = () => {
    scrollToIndex(getPrevStoryIndex(activeIndex));
  };

  const handleNext = () => {
    scrollToIndex(getNextStoryIndex(activeIndex, total));
  };

  return (
    <section
      id="avaliacoes-stories"
      aria-labelledby="stories-reviews-heading"
      className="py-16 sm:py-24 bg-[#FFF8F0] border-y border-[#17452D]/10 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading + Desktop-Only Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C62828] mb-2">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Stories das professoras</span>
            </p>
            <h2
              id="stories-reviews-heading"
              className="font-display font-bold text-[#17452D] text-[clamp(1.7rem,3.3vw,2.55rem)] leading-tight text-balance mb-3"
            >
              Olha só o que as professoras estão preparando! ❤️
            </h2>
            <p className="text-[#526456] text-base sm:text-lg leading-relaxed">
              Veja algumas inspirações de como o Natal pode transformar a sua
              sala de aula.
            </p>
          </div>

          {/* Desktop Navigation Arrows (hidden on mobile where users drag with their finger) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canScrollPrev}
              aria-label="Ver story anterior"
              className="w-11 h-11 rounded-full bg-white border border-[#17452D]/15 text-[#17452D] hover:bg-[#176B3A] hover:text-white hover:border-[#176B3A] disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#17452D] disabled:hover:border-[#17452D]/15 flex items-center justify-center shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canScrollNext}
              aria-label="Ver próximo story"
              className="w-11 h-11 rounded-full bg-white border border-[#17452D]/15 text-[#17452D] hover:bg-[#176B3A] hover:text-white hover:border-[#176B3A] disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#17452D] disabled:hover:border-[#17452D]/15 flex items-center justify-center shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Stories Interactive Carousel — native finger-drag on mobile, drag & arrows on desktop */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Stories de clientes com salas decoradas usando o Kit Natal Encantado"
          className="relative"
        >
          <div
            ref={trackRef}
            onScroll={updateScrollIndicators}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            tabIndex={0}
            aria-label="Lista de stories das professoras"
            className={`flex gap-4 sm:gap-5 overflow-x-auto overscroll-x-contain pb-4 pt-1 px-[10vw] sm:px-0 -mx-4 sm:mx-0 [touch-action:pan-x_pan-y] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] rounded-3xl ${
              isPointerDragging
                ? 'snap-none cursor-grabbing'
                : 'snap-x snap-mandatory cursor-grab'
            }`}
          >
            {STORIES_REVIEWS_ITEMS.map((item, idx) => (
              <StoryCard
                key={item.id}
                item={item}
                index={idx}
                total={total}
                isActive={idx === activeIndex}
              />
            ))}
          </div>

          {/* Right subtle peek fade on desktop when more cards remain */}
          {canScrollNext && (
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-1 bottom-4 right-0 w-16 bg-gradient-to-l from-[#FFF8F0] to-transparent"
            />
          )}

          {/* Pagination Dots + Mobile Swipe Cue */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div
              className="flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Selecionar story"
            >
              {STORIES_REVIEWS_ITEMS.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Ir para story ${idx + 1} de ${formatInstagramHandle(item.instagramHandle)}`}
                    onClick={() => scrollToIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] ${
                      selected
                        ? 'w-7 bg-[#C62828]'
                        : 'w-2 bg-[#17452D]/25 hover:bg-[#17452D]/45'
                    }`}
                  />
                );
              })}
            </div>

            <p className="text-xs text-[#526456] text-center sm:text-right">
              <span className="md:hidden">
                Arraste com o dedo para o lado para ver mais stories
              </span>
              <span className="hidden md:inline">
                Use as setas ou arraste para ver todos os stories
              </span>
            </p>
          </div>
        </div>

        {/* Discreet bottom callout & Checkout CTA */}
        <div className="mt-10 sm:mt-12 rounded-3xl bg-white border border-[#17452D]/12 px-6 py-7 sm:px-10 sm:py-8 text-center shadow-[0_14px_32px_-20px_rgba(23,69,45,0.18)]">
          <p className="font-display font-bold text-[#17452D] text-xl sm:text-2xl leading-snug mb-4">
            Imagine sua sala assim neste Natal! 🎄
          </p>
          <div className="flex justify-center">
            <BuyButton
              label="QUERO MEU KIT NATAL ENCANTADO"
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
