import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gift, Sparkles, X } from 'lucide-react';
import {
  GUARANTEED_PRIZE_INDEX,
  ROULETTE_CHECKOUT_URL,
  ROULETTE_DELAY_MS,
  ROULETTE_PRICING,
  ROULETTE_REVEAL_HOLD_MS,
  ROULETTE_SPIN_DURATION_MS,
} from '../data/promoRouletteConfig';
import {
  INITIAL_WHEEL_ROTATION_DEG,
  calculateSpinTargetRotation,
  canAutoShowRoulette,
  markRouletteSessionStatus,
} from '../utils/promoRoulette';
import { trackRouletteEvent } from '../utils/promoRouletteTracking';
import { RouletteWheelSvg } from './RouletteWheelSvg';

type RoulettePhase = 'idle' | 'spinning' | 'landed' | 'revealed';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
  delay: number;
}

const CONFETTI_PIECES: readonly ConfettiPiece[] = [
  { id: 1, x: -120, y: -95, rotate: -140, color: '#C62828', size: 9, delay: 0 },
  { id: 2, x: -95, y: -125, rotate: 95, color: '#F4C542', size: 8, delay: 0.03 },
  { id: 3, x: -65, y: -110, rotate: -80, color: '#176B3A', size: 10, delay: 0.02 },
  { id: 4, x: -35, y: -135, rotate: 160, color: '#C62828', size: 7, delay: 0.05 },
  { id: 5, x: -10, y: -120, rotate: -110, color: '#F4C542', size: 9, delay: 0.01 },
  { id: 6, x: 18, y: -132, rotate: 120, color: '#176B3A', size: 8, delay: 0.04 },
  { id: 7, x: 48, y: -115, rotate: -150, color: '#C62828', size: 10, delay: 0.02 },
  { id: 8, x: 82, y: -128, rotate: 85, color: '#F4C542', size: 8, delay: 0.06 },
  { id: 9, x: 112, y: -96, rotate: 145, color: '#176B3A', size: 9, delay: 0.03 },
  { id: 10, x: -135, y: -45, rotate: -70, color: '#F4C542', size: 8, delay: 0.07 },
  { id: 11, x: 132, y: -50, rotate: 110, color: '#C62828', size: 8, delay: 0.05 },
  { id: 12, x: -78, y: -62, rotate: 190, color: '#176B3A', size: 7, delay: 0.08 },
  { id: 13, x: 76, y: -65, rotate: -180, color: '#F4C542', size: 7, delay: 0.06 },
  { id: 14, x: -18, y: -78, rotate: 65, color: '#C62828', size: 9, delay: 0.04 },
  { id: 15, x: 26, y: -82, rotate: -90, color: '#176B3A', size: 8, delay: 0.07 },
  { id: 16, x: 0, y: -145, rotate: 130, color: '#F4C542', size: 10, delay: 0.02 },
];

export function PromoRouletteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState<RoulettePhase>('idle');
  const [rotationDeg, setRotationDeg] = useState(INITIAL_WHEEL_ROTATION_DEG);

  const isSpinningRef = useRef(false);
  const showTimerRef = useRef<number | null>(null);
  const spinTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  const clearSpinTimers = useCallback(() => {
    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
      spinTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  // Schedule auto-open after 60 seconds of page dwell, once per session
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const storage = window.sessionStorage;
    if (!canAutoShowRoulette(storage)) {
      return;
    }

    showTimerRef.current = window.setTimeout(() => {
      if (!canAutoShowRoulette(storage)) return;
      markRouletteSessionStatus(storage, 'shown');
      setIsOpen(true);
      trackRouletteEvent('WheelShown');
    }, ROULETTE_DELAY_MS);

    return () => {
      if (showTimerRef.current !== null) {
        window.clearTimeout(showTimerRef.current);
        showTimerRef.current = null;
      }
    };
  }, []);

  // Clean up any active spin timers on unmount
  useEffect(() => {
    return () => {
      clearSpinTimers();
    };
  }, [clearSpinTimers]);

  const handleClose = useCallback(() => {
    clearSpinTimers();
    isSpinningRef.current = false;
    if (typeof window !== 'undefined') {
      markRouletteSessionStatus(window.sessionStorage, 'closed');
    }
    setIsOpen(false);
    trackRouletteEvent('WheelClosed');
  }, [clearSpinTimers]);

  // Lock page scroll while modal is open and support Escape key
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleSpin = useCallback(() => {
    if (isSpinningRef.current || phase !== 'idle') return;

    isSpinningRef.current = true;
    setPhase('spinning');
    trackRouletteEvent('WheelStarted');

    const targetRotation = calculateSpinTargetRotation(
      rotationDeg,
      GUARANTEED_PRIZE_INDEX
    );
    setRotationDeg(targetRotation);

    spinTimerRef.current = window.setTimeout(() => {
      setPhase('landed');

      revealTimerRef.current = window.setTimeout(() => {
        isSpinningRef.current = false;
        setPhase('revealed');
        if (typeof window !== 'undefined') {
          markRouletteSessionStatus(window.sessionStorage, 'revealed');
        }
        trackRouletteEvent('WheelDiscountRevealed');
      }, ROULETTE_REVEAL_HOLD_MS);
    }, ROULETTE_SPIN_DURATION_MS);
  }, [phase, rotationDeg]);

  const handleCheckoutClick = useCallback(() => {
    if (typeof window !== 'undefined') {
      markRouletteSessionStatus(window.sessionStorage, 'clicked');
    }
    trackRouletteEvent('WheelCheckoutClicked');
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="promo-roulette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F2418]/72 backdrop-blur-[3px] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-roulette-title"
          data-testid="promo-roulette-modal"
          data-phase={phase}
        >
          <motion.div
            key="promo-roulette-card"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[94%] max-w-[430px] sm:max-w-[464px] max-h-[92dvh] overflow-y-auto overflow-x-hidden overscroll-contain rounded-3xl border-2 border-[#F4C542]/80 bg-[#FFFBF2] text-[#17452D] shadow-[0_24px_64px_-12px_rgba(8,26,16,0.58)]"
          >
            {/* Festive top accent bar */}
            <div
              className="h-2 w-full bg-gradient-to-r from-[#C62828] via-[#F4C542] to-[#176B3A]"
              aria-hidden="true"
            />

            {/* Discreet close button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar roleta promocional"
              className="absolute right-3 top-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#17452D]/70 shadow-xs transition-colors hover:bg-white hover:text-[#17452D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
              {phase !== 'revealed' ? (
                <div className="flex flex-col items-center text-center">
                  <h2
                    id="promo-roulette-title"
                    className="font-display text-[1.18rem] sm:text-[1.45rem] font-bold leading-snug tracking-tight text-[#17452D] text-balance px-8"
                  >
                    🎁 GIRE E DESBLOQUEIE UM PRESENTE ESPECIAL!
                  </h2>

                  <p className="mt-1.5 max-w-[34ch] text-sm sm:text-[15px] leading-relaxed text-[#526456]">
                    Preparamos uma condição especial para você aproveitar o Kit
                    Natal Encantado!
                  </p>

                  {/* Interactive Prize Wheel */}
                  <div className="my-4 sm:my-5 w-full flex justify-center">
                    <RouletteWheelSvg
                      rotationDeg={rotationDeg}
                      isSpinning={phase === 'spinning'}
                      isLanded={phase === 'landed'}
                    />
                  </div>

                  {/* Spin Action Button */}
                  <button
                    type="button"
                    onClick={handleSpin}
                    disabled={phase !== 'idle'}
                    className="inline-flex w-full min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#C62828] px-6 py-3.5 font-display text-base sm:text-lg font-bold tracking-tight text-white shadow-[0_10px_24px_-6px_rgba(198,40,40,0.48)] transition-all duration-200 hover:bg-[#A81F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#C62828]/85 cursor-pointer"
                  >
                    <Sparkles
                      className={`h-5 w-5 shrink-0 ${
                        phase === 'spinning' ? 'animate-spin' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {phase === 'idle'
                        ? 'GIRAR ROLETA'
                        : phase === 'spinning'
                          ? 'Girando a roleta...'
                          : '50% OFF desbloqueado!'}
                    </span>
                  </button>

                  <p className="mt-3 text-xs text-[#526456]/90">
                    {phase === 'idle'
                      ? 'Toque no botão acima para girar e ver sua condição especial.'
                      : phase === 'spinning'
                        ? 'Aguarde... revelando sua condição especial!'
                        : 'Preparando seu desconto exclusivo...'}
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col items-center text-center pt-1"
                  data-testid="promo-roulette-result"
                >
                  {/* Celebratory confetti burst (compositor-only) */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-16 z-10"
                    aria-hidden="true"
                  >
                    {CONFETTI_PIECES.map((piece) => (
                      <motion.span
                        key={piece.id}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.5, rotate: 0 }}
                        animate={{
                          x: piece.x,
                          y: piece.y,
                          opacity: [1, 1, 0],
                          scale: [0.6, 1.15, 0.85],
                          rotate: piece.rotate,
                        }}
                        transition={{
                          duration: 1.15,
                          delay: piece.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          backgroundColor: piece.color,
                          width: `${piece.size}px`,
                          height: `${piece.size * 0.6}px`,
                        }}
                        className="absolute block rounded-[2px]"
                      />
                    ))}
                  </div>

                  {/* Celebratory Gift Icon */}
                  <motion.div
                    initial={{ scale: 0.6, rotate: -8 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 18,
                    }}
                    className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF4DC] border border-[#F4C542] text-[#C62828] shadow-sm"
                    aria-hidden="true"
                  >
                    <Gift className="h-7 w-7" />
                  </motion.div>

                  <h2
                    id="promo-roulette-title"
                    className="font-display text-lg sm:text-xl font-bold leading-snug tracking-wide text-[#17452D] px-6"
                  >
                    🎉 PARABÉNS!
                    <span className="block">VOCÊ DESBLOQUEOU!</span>
                  </h2>

                  <div className="mt-2.5 w-full rounded-2xl bg-[#FFF4DC] border border-[#F4C542]/80 px-4 py-3.5">
                    <p className="font-display text-2xl sm:text-[1.85rem] font-bold tracking-tight text-[#C62828] leading-none">
                      50% DE DESCONTO
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#17452D]/85">
                      Você acaba de desbloquear uma condição especial para
                      garantir seu Kit Natal Encantado na Escola!
                    </p>
                  </div>

                  {/* Price comparison */}
                  <div className="mt-4 mb-5 flex flex-col items-center">
                    <p className="text-sm sm:text-base font-medium text-[#526456] tabular-nums">
                      De{' '}
                      <span className="line-through decoration-[#C62828]/80 decoration-2 font-semibold">
                        {ROULETTE_PRICING.originalPrice}
                      </span>{' '}
                      por
                    </p>
                    <p className="mt-0.5 font-display text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight text-[#176B3A] tabular-nums">
                      {ROULETTE_PRICING.promotionalPrice}
                    </p>
                    <p className="mt-1.5 text-xs text-[#526456]">
                      Acesso digital em PDF · Condição liberada na roleta
                    </p>
                  </div>

                  {/* Exclusive Promotional Checkout CTA (rendered ONLY after 50% OFF reveal) */}
                  <a
                    href={ROULETTE_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCheckoutClick}
                    className="inline-flex w-full min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-4 font-display text-base sm:text-lg font-bold tracking-tight text-white shadow-[0_12px_28px_-6px_rgba(198,40,40,0.52)] transition-all duration-200 hover:bg-[#A81F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] focus-visible:ring-offset-2 active:scale-[0.99]"
                  >
                    <span className="text-center">QUERO MEU KIT COM 50% OFF</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-3 py-1.5 text-xs font-medium text-[#526456] underline-offset-2 hover:text-[#17452D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B3A] rounded cursor-pointer"
                  >
                    Continuar navegando na página
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
