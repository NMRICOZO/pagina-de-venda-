import { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Video,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { KIT_ASSETS, PRODUCT_PRICE, VSL_VIDEO_URL } from '../data/kitContent';
import { getEmbedUrl, getVideoSourceKind } from '../utils/vsl';
import { BuyButton } from './BuyButton';
import { ResilientImage } from './ResilientImage';

interface VslPlayerProps {
  videoUrl: string | null;
  posterUrl: string;
  title?: string;
}

export function VslPlayer({
  videoUrl,
  posterUrl,
  title = 'Apresentação do Kit Natal Encantado na Escola',
}: VslPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const sourceKind = getVideoSourceKind(videoUrl);
  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;

  const handleStartDirectVideo = () => {
    const video = videoRef.current;
    setHasStarted(true);
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback: native video controls remain visible so user can start playback.
      });
    }
  };

  const handleToggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  if (sourceKind === 'embed' && embedUrl) {
    return (
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#17452D] shadow-[0_24px_48px_-16px_rgba(23,69,45,0.28)] border border-[#17452D]/15"
      >
        <iframe
          src={embedUrl}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (sourceKind === 'direct' && videoUrl) {
    return (
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#17452D] shadow-[0_24px_48px_-16px_rgba(23,69,45,0.28)] border-2 border-[#F4C542]/55 group"
      >
        <video
          ref={videoRef}
          src={videoUrl}
          poster={posterUrl}
          controls={hasStarted}
          playsInline
          preload="metadata"
          aria-label={title}
          onPlay={() => setHasStarted(true)}
          className="w-full h-full object-contain bg-[#17452D]"
        >
          Seu navegador não suporta a reprodução de vídeo.
        </video>

        {!hasStarted && (
          <button
            type="button"
            onClick={handleStartDirectVideo}
            aria-label="Assistir vídeo de apresentação do Kit Natal Encantado"
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 sm:gap-4 p-4 bg-gradient-to-t from-[#17452D]/80 via-[#17452D]/30 to-[#17452D]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#F4C542]"
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C62828] group-hover:bg-[#A81F1F] text-white flex items-center justify-center shadow-[0_14px_32px_rgba(198,40,40,0.55)] ring-4 ring-white/90 transition-transform duration-200 group-hover:scale-105">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" aria-hidden="true" />
            </span>

            <span className="inline-flex items-center gap-2 rounded-xl bg-[#17452D]/85 backdrop-blur-sm px-4 py-2 text-white border border-white/20 shadow-md">
              <Volume2 className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
              <span className="font-display font-semibold text-xs sm:text-sm">
                Clique para assistir à apresentação com som
              </span>
            </span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#17452D] shadow-[0_24px_48px_-16px_rgba(23,69,45,0.28)] border border-[#F4C542]/45 group"
    >
      {/* Christmas Classroom Cover Image */}
      <ResilientImage
        src={posterUrl}
        alt="Capa do vídeo de apresentação do Kit Natal Encantado na Escola"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#17452D]/85 via-[#17452D]/35 to-[#17452D]/25"
      />

      {/* Center Play Overlay or Placeholder Notice */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center">
        {!showPlaceholderNotice ? (
          <div className="flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPlaceholderNotice(true)}
              aria-label="Reproduzir vídeo de apresentação do Kit"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C62828] hover:bg-[#A81F1F] text-white flex items-center justify-center shadow-[0_14px_32px_rgba(198,40,40,0.55)] ring-4 ring-white/85 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4C542] cursor-pointer"
            >
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
            </button>

            <div className="rounded-xl bg-[#17452D]/80 backdrop-blur-sm px-4 py-2 text-white border border-white/15">
              <p className="font-display font-semibold text-sm sm:text-base">
                Apresentação do Kit Natal Encantado na Escola
              </p>
              <p className="text-xs text-[#FFF4DC]/90">
                Espaço reservado para o vídeo oficial
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-md rounded-2xl bg-[#17452D]/95 backdrop-blur-md p-5 sm:p-6 text-white border border-[#F4C542]/45 shadow-xl">
            <div className="w-11 h-11 rounded-xl bg-[#F4C542]/20 text-[#F4C542] flex items-center justify-center mx-auto mb-3">
              <Video className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-lg sm:text-xl mb-2">
              Vídeo de apresentação em breve
            </h3>
            <p className="text-xs sm:text-sm text-[#FFF4DC]/90 leading-relaxed mb-4">
              Este espaço já está preparado para exibir o vídeo de apresentação do
              Kit assim que o link oficial da VSL for adicionado.
            </p>
            <button
              type="button"
              onClick={() => setShowPlaceholderNotice(false)}
              className="px-4 py-2 rounded-lg bg-[#F4C542] hover:bg-[#E7B52D] text-[#17452D] font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Voltar para a capa
            </button>
          </div>
        )}
      </div>

      {/* Accessible Control Bar */}
      <div className="absolute bottom-0 inset-x-0 px-3 sm:px-5 py-2.5 sm:py-3 bg-gradient-to-t from-black/75 to-transparent flex items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setShowPlaceholderNotice((prev) => !prev)}
            aria-label={
              showPlaceholderNotice
                ? 'Voltar para a capa do vídeo'
                : 'Abrir prévia do player'
            }
            className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
          >
            {showPlaceholderNotice ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
            className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <span className="text-xs font-medium text-white/90 hidden sm:inline">
            Player preparado para vídeo
          </span>
        </div>

        {/* Visual Progress Track */}
        <div
          aria-hidden="true"
          className="flex-1 h-1.5 rounded-full bg-white/25 overflow-hidden max-w-xs sm:max-w-md"
        >
          <div className="h-full w-0 bg-[#F4C542] rounded-full" />
        </div>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          aria-label="Alternar tela cheia"
          className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function VslSection() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF4DC] via-[#FFFBF2] to-[#FFFFFF] pt-5 pb-10 sm:pt-7 sm:pb-14"
    >
      {/* Subtle warm decorative washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#F4C542]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-[#176B3A]/6 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#176B3A]/10 border border-[#176B3A]/20 text-[#176B3A] text-xs sm:text-sm font-semibold mb-3">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Especial para Educação Infantil</span>
          </div>

          <h1 className="font-display font-bold text-[#17452D] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-tight text-balance mb-2.5">
            Transforme sua sala de aula em um Natal Encantado sem precisar criar
            tudo do zero!
          </h1>

          <p className="text-[#526456] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Assista ao vídeo abaixo e veja como o Kit em PDF ajuda você a
            decorar a sala e preparar atividades natalinas com praticidade.
          </p>
        </div>

        <div className="max-w-[680px] mx-auto">
          <VslPlayer
            videoUrl={VSL_VIDEO_URL}
            posterUrl={KIT_ASSETS.vslCover}
          />
        </div>

        <div className="mt-5 sm:mt-6 flex flex-col items-center gap-2.5 text-center">
          <BuyButton
            label={`QUERO MEU KIT DE NATAL POR ${PRODUCT_PRICE}`}
            variant="primary"
            className="w-full sm:w-auto"
          />

          <p className="inline-flex items-start sm:items-center justify-center gap-1.5 text-xs sm:text-sm text-[#526456] max-w-md sm:max-w-none">
            <ShieldCheck
              className="w-4 h-4 text-[#176B3A] shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <span>
              Pagamento seguro • Produto digital em PDF • Acesso após confirmação
              do pagamento
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
