import { ROULETTE_PRICING } from '../data/promoRouletteConfig';

export type RouletteTrackingEvent =
  | 'WheelShown'
  | 'WheelStarted'
  | 'WheelDiscountRevealed'
  | 'WheelCheckoutClicked'
  | 'WheelClosed';

export interface RouletteEventPayload {
  campaign: string;
  discount_percent?: number;
  promotional_price?: number;
  currency?: string;
}

export interface TrackingWindowLike {
  fbq?: (
    command: 'trackCustom',
    eventName: string,
    params?: Record<string, unknown>
  ) => void;
  dataLayer?: Array<Record<string, unknown>>;
  dispatchEvent?: (event: Event) => boolean;
}

/**
 * Builds a strictly non-personal event payload (no PII).
 */
export function buildRouletteEventPayload(
  eventName: RouletteTrackingEvent
): RouletteEventPayload {
  const base: RouletteEventPayload = {
    campaign: 'kit_natal_encantado_roleta',
  };

  if (
    eventName === 'WheelDiscountRevealed' ||
    eventName === 'WheelCheckoutClicked'
  ) {
    return {
      ...base,
      discount_percent: ROULETTE_PRICING.discountPercent,
      promotional_price: ROULETTE_PRICING.promotionalNumeric,
      currency: 'BRL',
    };
  }

  return base;
}

/**
 * Dispatches custom promotional roulette events to existing Meta Pixel (`fbq`)
 * without re-initializing Pixel or duplicating standard events.
 */
export function trackRouletteEvent(
  eventName: RouletteTrackingEvent,
  targetWindow: TrackingWindowLike | undefined = typeof window !== 'undefined'
    ? (window as unknown as TrackingWindowLike)
    : undefined
): void {
  if (!targetWindow) return;

  const payload = buildRouletteEventPayload(eventName);

  try {
    if (typeof targetWindow.fbq === 'function') {
      targetWindow.fbq('trackCustom', eventName, { ...payload });
    }
  } catch {
    // Never block user interaction if an external tracking script fails
  }

  try {
    if (Array.isArray(targetWindow.dataLayer)) {
      targetWindow.dataLayer.push({
        event: eventName,
        ...payload,
      });
    }
  } catch {
    // Ignore dataLayer push issues
  }

  try {
    if (
      typeof targetWindow.dispatchEvent === 'function' &&
      typeof CustomEvent !== 'undefined'
    ) {
      targetWindow.dispatchEvent(
        new CustomEvent('promo-roulette:track', {
          detail: { eventName, payload },
        })
      );
    }
  } catch {
    // Ignore CustomEvent issues in restricted runtimes
  }
}
