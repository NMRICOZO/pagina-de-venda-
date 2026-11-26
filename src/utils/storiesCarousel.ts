export interface StoryReviewItem {
  id: string;
  /** Caminho da foto vertical 9:16 do Story */
  photo: string;
  /** Texto alternativo descritivo para acessibilidade */
  photoAlt: string;
  /** Usuário do Instagram exibido no topo do Story (ex.: @prof.camilamendes) */
  instagramHandle: string;
  /** Tempo relativo estilo Instagram Stories (ex.: "2 h", "1 d") */
  postedAgo: string;
  /** Iniciais exibidas no avatar do Story */
  avatarInitials: string;
  /** Cor de fundo do avatar circular */
  avatarBg: string;
  /** Localização ou contexto discreto abaixo do @usuário */
  environmentLabel: string;
  /** Texto da avaliação exibido no adesivo superior do Story */
  reviewText: string | null;
  /** Nome ou identificação da cliente */
  customerName: string | null;
  /** Nota de 1 a 5 estrelas */
  rating: number | null;
  /** Exibir selo de compra verificada quando aplicável */
  verifiedPurchase?: boolean;
  /** Menção ou legenda discreta no rodapé do Story */
  storyFooterTag: string;
}

export function hasRealReview(item: StoryReviewItem): boolean {
  return typeof item.reviewText === 'string' && item.reviewText.trim().length > 0;
}

export function getAuthorizedCustomerName(item: StoryReviewItem): string | null {
  if (!hasRealReview(item) || typeof item.customerName !== 'string') {
    return null;
  }
  const trimmed = item.customerName.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function formatInstagramHandle(handle: string): string {
  const cleaned = handle.trim().replace(/^@+/, '');
  return cleaned ? `@${cleaned}` : '@cliente';
}

export function getClampedRating(item: StoryReviewItem): number | null {
  if (!hasRealReview(item) || typeof item.rating !== 'number' || !Number.isFinite(item.rating)) {
    return null;
  }
  const rounded = Math.round(item.rating);
  if (rounded < 1 || rounded > 5) {
    return null;
  }
  return rounded;
}

export function shouldShowVerifiedBadge(item: StoryReviewItem): boolean {
  return Boolean(item.verifiedPurchase && hasRealReview(item));
}

export function getNextStoryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(currentIndex + 1, total - 1);
}

export function getPrevStoryIndex(currentIndex: number): number {
  return Math.max(currentIndex - 1, 0);
}
