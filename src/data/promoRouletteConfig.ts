export const ROULETTE_CHECKOUT_URL =
  'https://lastlink.com/p/CF67A2979/checkout-payment/';

export const ROULETTE_DELAY_MS = 60_000;
export const ROULETTE_SPIN_DURATION_MS = 5_000;
export const ROULETTE_REVEAL_HOLD_MS = 450;
export const ROULETTE_FULL_SPINS = 6;

export const ROULETTE_SESSION_KEY = 'kit_natal_encantado_roleta_v1';

export const ROULETTE_PRICING = {
  originalPrice: 'R$ 24,90',
  promotionalPrice: 'R$ 12,45',
  promotionalNumeric: 12.45,
  discountPercent: 50,
} as const;

export interface RouletteSegment {
  id: string;
  label: string;
  lines: [string] | [string, string];
  fill: string;
  textColor: string;
  accentColor: string;
  isGuaranteedPrize?: boolean;
}

export const ROULETTE_SEGMENTS: readonly RouletteSegment[] = [
  {
    id: '10-off',
    label: '10% OFF',
    lines: ['10%', 'OFF'],
    fill: '#C62828',
    textColor: '#FFFFFF',
    accentColor: '#FDE8E8',
  },
  {
    id: 'bonus-especial',
    label: 'Bônus Especial',
    lines: ['Bônus', 'Especial'],
    fill: '#FFF4DC',
    textColor: '#17452D',
    accentColor: '#C62828',
  },
  {
    id: '20-off',
    label: '20% OFF',
    lines: ['20%', 'OFF'],
    fill: '#176B3A',
    textColor: '#FFFFFF',
    accentColor: '#F4C542',
  },
  {
    id: 'oferta-surpresa',
    label: 'Oferta Surpresa',
    lines: ['Oferta', 'Surpresa'],
    fill: '#FFF4DC',
    textColor: '#17452D',
    accentColor: '#176B3A',
  },
  {
    id: '15-off',
    label: '15% OFF',
    lines: ['15%', 'OFF'],
    fill: '#C62828',
    textColor: '#FFFFFF',
    accentColor: '#F4C542',
  },
  {
    id: 'presente-especial',
    label: 'Presente Especial',
    lines: ['Presente', 'Especial'],
    fill: '#FFF4DC',
    textColor: '#17452D',
    accentColor: '#C62828',
  },
  {
    id: '30-off',
    label: '30% OFF',
    lines: ['30%', 'OFF'],
    fill: '#176B3A',
    textColor: '#FFFFFF',
    accentColor: '#F4C542',
  },
  {
    id: '50-off',
    label: '50% OFF',
    lines: ['50%', 'OFF'],
    fill: '#F4C542',
    textColor: '#17452D',
    accentColor: '#C62828',
    isGuaranteedPrize: true,
  },
] as const;

export const GUARANTEED_PRIZE_INDEX = 7;
