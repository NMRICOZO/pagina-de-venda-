import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GUARANTEED_PRIZE_INDEX,
  ROULETTE_CHECKOUT_URL,
  ROULETTE_DELAY_MS,
  ROULETTE_SEGMENTS,
  ROULETTE_SPIN_DURATION_MS,
} from '../data/promoRouletteConfig';
import {
  INITIAL_WHEEL_ROTATION_DEG,
  calculateSpinTargetRotation,
  canAutoShowRoulette,
  describeWheelSlicePath,
  getSegmentCenterAngle,
  getSegmentIndexAtPointer,
  markRouletteSessionStatus,
  type StorageLike,
} from './promoRoulette';
import {
  buildRouletteEventPayload,
  trackRouletteEvent,
  type RouletteTrackingEvent,
} from './promoRouletteTracking';

const MAIN_CHECKOUT_URL_EXPECTED =
  'https://lastlink.com/p/CF5E3A5F2/checkout-payment/';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

test('ROULETTE_SEGMENTS has exact 8 required segments ending in 50% OFF', () => {
  assert.equal(ROULETTE_SEGMENTS.length, 8);
  assert.deepEqual(
    ROULETTE_SEGMENTS.map((s) => s.label),
    [
      '10% OFF',
      'Bônus Especial',
      '20% OFF',
      'Oferta Surpresa',
      '15% OFF',
      'Presente Especial',
      '30% OFF',
      '50% OFF',
    ]
  );
  assert.equal(ROULETTE_SEGMENTS[GUARANTEED_PRIZE_INDEX].label, '50% OFF');
  assert.equal(ROULETTE_SEGMENTS[GUARANTEED_PRIZE_INDEX].isGuaranteedPrize, true);
});

test('timing configuration matches 60s delay and 4-6s spin duration', () => {
  assert.equal(ROULETTE_DELAY_MS, 60_000);
  assert.ok(
    ROULETTE_SPIN_DURATION_MS >= 4_000 && ROULETTE_SPIN_DURATION_MS <= 6_000
  );
});

test('ROULETTE_CHECKOUT_URL is distinct from main checkout and has no invented discount params', () => {
  assert.notEqual(ROULETTE_CHECKOUT_URL, MAIN_CHECKOUT_URL_EXPECTED);
  assert.equal(
    ROULETTE_CHECKOUT_URL,
    'https://lastlink.com/p/CF67A2979/checkout-payment/'
  );
  assert.equal(ROULETTE_CHECKOUT_URL.includes('?'), false);
  assert.equal(ROULETTE_CHECKOUT_URL.includes('coupon'), false);
});

test('calculateSpinTargetRotation always lands dead-center on 50% OFF from any starting angle', () => {
  const startingAngles = [0, 22.5, 45, 90, 157.5, 213, 337.5, 720, INITIAL_WHEEL_ROTATION_DEG];

  for (const startAngle of startingAngles) {
    const finalAngle = calculateSpinTargetRotation(startAngle);
    assert.ok(
      finalAngle - startAngle >= 5 * 360,
      `Expected at least 5 full spins from ${startAngle}, got delta ${finalAngle - startAngle}`
    );
    const landedIndex = getSegmentIndexAtPointer(finalAngle);
    assert.equal(
      landedIndex,
      GUARANTEED_PRIZE_INDEX,
      `Expected pointer to land on index ${GUARANTEED_PRIZE_INDEX} (50% OFF) from start ${startAngle}, got ${landedIndex}`
    );
    assert.equal(ROULETTE_SEGMENTS[landedIndex].label, '50% OFF');
  }
});

test('segment center angles and SVG slice paths are well-formed', () => {
  assert.equal(getSegmentCenterAngle(0, 8), 22.5);
  assert.equal(getSegmentCenterAngle(7, 8), 337.5);
  const path = describeWheelSlicePath(160, 160, 140, 315, 360);
  assert.ok(path.startsWith('M 160 160 L '));
  assert.ok(path.endsWith(' Z'));
});

test('sessionStorage helper shows roulette only once per session and respects close', () => {
  const storage = createMemoryStorage();
  assert.equal(canAutoShowRoulette(storage), true);

  markRouletteSessionStatus(storage, 'shown');
  assert.equal(canAutoShowRoulette(storage), false);

  const storage2 = createMemoryStorage();
  markRouletteSessionStatus(storage2, 'closed');
  assert.equal(canAutoShowRoulette(storage2), false);
});

test('trackRouletteEvent calls existing fbq trackCustom for all 5 events without PII', () => {
  const fbqCalls: Array<{ cmd: string; event: string; params?: Record<string, unknown> }> = [];
  const dataLayer: Array<Record<string, unknown>> = [];

  const mockWindow = {
    fbq: (cmd: 'trackCustom', event: string, params?: Record<string, unknown>) => {
      fbqCalls.push({ cmd, event, params });
    },
    dataLayer,
  };

  const events: RouletteTrackingEvent[] = [
    'WheelShown',
    'WheelStarted',
    'WheelDiscountRevealed',
    'WheelCheckoutClicked',
    'WheelClosed',
  ];

  for (const ev of events) {
    trackRouletteEvent(ev, mockWindow);
  }

  assert.equal(fbqCalls.length, 5);
  assert.deepEqual(
    fbqCalls.map((c) => c.event),
    events
  );
  assert.equal(fbqCalls[2].params?.discount_percent, 50);
  assert.equal(fbqCalls[2].params?.promotional_price, 12.45);
  assert.equal(fbqCalls[0].params?.promotional_price, undefined);
  assert.equal(dataLayer.length, 5);

  // Verify no personal data fields exist in payload
  const payload = buildRouletteEventPayload('WheelCheckoutClicked');
  assert.equal('email' in payload, false);
  assert.equal('name' in payload, false);
  assert.equal('phone' in payload, false);

  // Safely handles missing fbq
  assert.doesNotThrow(() => trackRouletteEvent('WheelShown', {}));
});
