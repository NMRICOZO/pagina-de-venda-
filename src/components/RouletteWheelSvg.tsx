import { ROULETTE_SEGMENTS, ROULETTE_SPIN_DURATION_MS } from '../data/promoRouletteConfig';
import { describeWheelSlicePath } from '../utils/promoRoulette';

interface RouletteWheelSvgProps {
  rotationDeg: number;
  isSpinning: boolean;
  isLanded: boolean;
}

const CENTER = 170;
const WHEEL_RADIUS = 142;
const RIM_BULB_RADIUS = 155;
const BULB_COUNT = 16;

export function RouletteWheelSvg({
  rotationDeg,
  isSpinning,
  isLanded,
}: RouletteWheelSvgProps) {
  const sliceAngle = 360 / ROULETTE_SEGMENTS.length;

  const bulbs = Array.from({ length: BULB_COUNT }, (_, i) => {
    const angleDeg = (i * 360) / BULB_COUNT;
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      id: i,
      cx: CENTER + RIM_BULB_RADIUS * Math.cos(rad),
      cy: CENTER + RIM_BULB_RADIUS * Math.sin(rad),
      isAlt: i % 2 === 0,
    };
  });

  return (
    <div
      className="relative mx-auto aspect-square w-[252px] sm:w-[292px] select-none"
      data-testid="promo-roulette-wheel"
      data-rotation={rotationDeg}
      data-spinning={isSpinning ? 'true' : 'false'}
      data-landed={isLanded ? 'true' : 'false'}
    >
      {/* Top stationary pointer (12 o'clock) */}
      <div
        className={`pointer-events-none absolute left-1/2 -top-2.5 z-20 -translate-x-1/2 drop-shadow-[0_4px_8px_rgba(23,69,45,0.38)] transition-transform duration-150 ${
          isSpinning ? 'scale-105' : isLanded ? 'scale-110' : 'scale-100'
        }`}
        aria-hidden="true"
      >
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none">
          <path
            d="M18 42L4 15C2.5 11.8 4.4 4 18 4C31.6 4 33.5 11.8 32 15L18 42Z"
            fill="#C62828"
            stroke="#FFF4DC"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="14" r="4.5" fill="#F4C542" />
        </svg>
      </div>

      {/* Main wheel SVG */}
      <svg
        viewBox="0 0 340 340"
        className="h-full w-full overflow-visible drop-shadow-[0_14px_26px_rgba(23,69,45,0.24)]"
        role="img"
        aria-label="Roleta promocional com 8 opções incluindo 50% OFF"
      >
        <defs>
          <linearGradient id="rouletteGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE184" />
            <stop offset="35%" stopColor="#F4C542" />
            <stop offset="70%" stopColor="#C98A13" />
            <stop offset="100%" stopColor="#F4C542" />
          </linearGradient>
          <radialGradient id="rouletteHubGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E53935" />
            <stop offset="100%" stopColor="#9B1C1C" />
          </radialGradient>
        </defs>

        {/* Outer festive golden bezel */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r="164"
          fill="url(#rouletteGoldRim)"
          stroke="#9E6A0A"
          strokeWidth="2"
        />
        {/* Inner crimson trim ring */}
        <circle cx={CENTER} cy={CENTER} r="147" fill="#8E1919" />

        {/* Decorative warm marquee lights around bezel */}
        {bulbs.map((bulb) => (
          <circle
            key={bulb.id}
            cx={bulb.cx}
            cy={bulb.cy}
            r="3.8"
            fill={bulb.isAlt ? '#FFFDF5' : '#FFE082'}
            opacity={isSpinning && bulb.isAlt ? 0.98 : 0.92}
          />
        ))}

        {/* Rotating wheel disc (GPU compositor transform) */}
        <g
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transformOrigin: `${CENTER}px ${CENTER}px`,
            transition: isSpinning
              ? `transform ${ROULETTE_SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.85, 0.14, 1)`
              : 'none',
            willChange: isSpinning ? 'transform' : 'auto',
          }}
        >
          {ROULETTE_SEGMENTS.map((segment, index) => {
            const startDeg = index * sliceAngle;
            const endDeg = (index + 1) * sliceAngle;
            const midDeg = startDeg + sliceAngle / 2;
            const path = describeWheelSlicePath(
              CENTER,
              CENTER,
              WHEEL_RADIUS,
              startDeg,
              endDeg
            );

            return (
              <g key={segment.id}>
                <path
                  d={path}
                  fill={segment.fill}
                  stroke={segment.isGuaranteedPrize && isLanded ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                  strokeWidth={segment.isGuaranteedPrize && isLanded ? '2.5' : '1.4'}
                />

                {/* Upright radial label positioned in the outer-middle area of each wedge */}
                <g transform={`rotate(${midDeg} ${CENTER} ${CENTER})`}>
                  <text
                    x={CENTER}
                    y={segment.isGuaranteedPrize ? 68 : 69}
                    textAnchor="middle"
                    fill={segment.textColor}
                    fontFamily="Fredoka, ui-rounded, system-ui, sans-serif"
                    fontWeight="700"
                    fontSize={segment.isGuaranteedPrize ? '18.5' : segment.lines[0].includes('%') ? '16' : '11.5'}
                    letterSpacing="-0.01em"
                  >
                    {segment.lines[0]}
                  </text>
                  {segment.lines[1] && (
                    <text
                      x={CENTER}
                      y={segment.isGuaranteedPrize ? 85 : 84}
                      textAnchor="middle"
                      fill={segment.textColor}
                      fontFamily="Fredoka, ui-rounded, system-ui, sans-serif"
                      fontWeight={segment.isGuaranteedPrize ? '700' : '600'}
                      fontSize={segment.isGuaranteedPrize ? '13' : segment.lines[0].includes('%') ? '12' : '11'}
                      letterSpacing="0.01em"
                    >
                      {segment.lines[1]}
                    </text>
                  )}
                </g>
              </g>
            );
          })}

          {/* Inner subtle ring framing the hub */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r="35"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
        </g>

        {/* Stationary center medallion */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r="30"
          fill="url(#rouletteGoldRim)"
          stroke="#FFF4DC"
          strokeWidth="2"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r="24"
          fill="url(#rouletteHubGrad)"
        />
        {/* Crisp festive star emblem inside hub */}
        <path
          d="M170 156L173.4 164.2L182.3 164.9L175.5 170.7L177.6 179.4L170 174.7L162.4 179.4L164.5 170.7L157.7 164.9L166.6 164.2L170 156Z"
          fill="#F4C542"
        />
      </svg>
    </div>
  );
}
