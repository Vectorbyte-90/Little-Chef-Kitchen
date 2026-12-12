import React, { useId } from 'react';
import type {
  ActiveDishData,
  CakeDecorType,
  PizzaToppingType,
  ScoopFlavor,
  SmoothieFruit,
} from '../types/game';

interface DishRendererProps {
  dish: ActiveDishData;
  /** 0 to 1 baking progress for golden crust/puff */
  bakeProgress?: number;
  /** 0 to 6 bites taken on Eat screen */
  bitesTaken?: number;
  /** Whether to show wooden board/plate behind the dish */
  showPlate?: boolean;
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

const CHEESE_SPOTS = [
  { x: -45, y: -32, r: 18 },
  { x: 35, y: -42, r: -25 },
  { x: -12, y: -62, r: 40 },
  { x: -64, y: 12, r: -12 },
  { x: 18, y: 8, r: 28 },
  { x: 58, y: 18, r: -35 },
  { x: -30, y: 45, r: 14 },
  { x: 25, y: 54, r: -18 },
  { x: -5, y: -12, r: 65 },
  { x: 48, y: -12, r: 52 },
  { x: -48, y: 38, r: -48 },
  { x: 5, y: 34, r: 8 },
  { x: -24, y: -48, r: -60 },
  { x: 64, y: -24, r: 22 },
  { x: -72, y: -15, r: 30 },
  { x: 0, y: 66, r: -15 },
];

const BITE_CIRCLES = [
  { cx: 155, cy: 72, r: 48 },
  { cx: 208, cy: 122, r: 50 },
  { cx: 96, cy: 125, r: 50 },
  { cx: 185, cy: 192, r: 54 },
  { cx: 112, cy: 196, r: 58 },
  { cx: 150, cy: 150, r: 150 },
];

const renderPizzaTopping = (
  type: PizzaToppingType,
  id: string,
  cx: number,
  cy: number,
  rot: number,
  scale: number,
  shadowFilter: string
) => {
  return (
    <g
      key={id}
      transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}
      filter={shadowFilter}
    >
      <g className="animate-pop-in">
        {type === 'pepperoni' && (
          <g>
            {/* 3D extruded rim underneath */}
            <circle cy="3.5" r="18" fill="#7F1D1D" stroke="#450A0A" strokeWidth="2" />
            <circle r="17.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.2" />
            <circle r="13.5" fill="#EF4444" />
            {/* Specular top-left highlight */}
            <path d="M-11 -7C-7 -12 0 -13 6 -11" stroke="#FCA5A5" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="-5" cy="-3" r="2.3" fill="#FECACA" />
            <circle cx="5" cy="-5" r="2.1" fill="#FECACA" />
            <circle cx="-4" cy="6" r="2.2" fill="#FECACA" />
            <circle cx="5" cy="5" r="2.5" fill="#FECACA" />
          </g>
        )}
        {type === 'mushroom' && (
          <g>
            <rect x="-5.5" y="3" width="11" height="12" rx="3.5" fill="#D6D3D1" stroke="#4A2C1D" strokeWidth="2.2" />
            <rect x="-5" y="1" width="10" height="11" rx="3" fill="#FFFBEB" stroke="#4A2C1D" strokeWidth="2.2" />
            <path
              d="M-16 4C-16 -7 -8 -14 0 -14C8 -14 16 -7 16 4C16 6.5 13 8 11 8H-11C-13 8 -16 6.5 -16 4Z"
              fill="#92400E"
            />
            <path
              d="M-15 2C-15 -8 -8 -14 0 -14C8 -14 15 -8 15 2C15 4 13 5 11 5H-11C-13 5 -15 4 -15 2Z"
              fill="#D97706"
              stroke="#4A2C1D"
              strokeWidth="2.2"
            />
            <path d="M-9 -6C-6 -10 -1 -11 3 -10" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {type === 'olive' && (
          <g>
            {/* 3D thickness */}
            <circle cy="3" r="11.5" fill="#020617" />
            <circle r="11.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <circle r="4.8" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.8" />
            {/* Glossy white specular dot */}
            <circle cx="-5.5" cy="-5.5" r="2.2" fill="#FFFFFF" opacity="0.9" />
          </g>
        )}
        {type === 'pineapple' && (
          <g>
            {/* 3D chunk underside */}
            <path d="M-10 -6L10 -6L14 12L-14 12Z" fill="#CA8A04" stroke="#713F12" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-10 -10L10 -10L13 7L-13 7Z" fill="#FDE047" stroke="#854D0E" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M-6 -6L4 -6" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-5 -2L5 4M5 -2L-5 4" stroke="#EAB308" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {type === 'pepper' && (
          <g>
            <path
              d="M-12 8C-12 -3 -4 -9 6 -7C13 -5 16 3 12 10C9 15 1 17 -6 14"
              fill="none"
              stroke="#15803D"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d="M-12 5C-12 -6 -4 -12 6 -10C13 -8 16 0 12 7C9 12 1 14 -6 11"
              fill="none"
              stroke="#22C55E"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M-8 -4C-3 -9 3 -9 8 -6"
              fill="none"
              stroke="#BBF7D0"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}
        {type === 'tomato' && (
          <g>
            <circle cy="3" r="15.5" fill="#991B1B" />
            <circle r="15" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.2" />
            <circle r="10.5" fill="#F87171" />
            <path d="M-9 -6C-6 -10 0 -11 5 -10" stroke="#FECACA" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="-4" cy="-3" r="2" fill="#FEF08A" />
            <circle cx="4" cy="-3" r="2" fill="#FEF08A" />
            <circle cx="-4" cy="4" r="2" fill="#FEF08A" />
            <circle cx="4" cy="4" r="2" fill="#FEF08A" />
          </g>
        )}
        {type === 'basil' && (
          <g>
            <path
              d="M-12 12C-14 -2 -4 -12 12 -10C14 4 4 16 -12 12Z"
              fill="#065F46"
            />
            <path
              d="M-12 9C-14 -5 -4 -15 12 -13C14 1 4 13 -12 9Z"
              fill="#10B981"
              stroke="#065F46"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M-10 8L8 -10" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
        {type === 'cheese' && (
          <g>
            {/* Puffy 3D mozzarella blob */}
            <ellipse cx="0" cy="3" rx="14" ry="10" fill="#EAB308" />
            <path
              d="M-13 0C-14 -7 -6 -11 2 -10C10 -9 14 -3 12 3C10 8 2 10 -6 8C-11 7 -13 4 -13 0Z"
              fill="#FEF9C3"
              stroke="#CA8A04"
              strokeWidth="2"
            />
            <ellipse cx="-4" cy="-4" rx="5" ry="2.2" transform="rotate(-15 -4 -4)" fill="#FFFFFF" />
          </g>
        )}
      </g>
    </g>
  );
};

const renderCakeDecor = (
  type: CakeDecorType,
  id: string,
  cx: number,
  cy: number,
  rot: number,
  scale: number,
  shadowFilter: string
) => {
  return (
    <g key={id} transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`} filter={shadowFilter}>
      <g className="animate-pop-in">
        {type === 'strawberry' && (
          <g>
            <path
              d="M0 16C-9 16 -14 4 -12 -6C-11 -11 -6 -13 0 -13C6 -13 11 -11 12 -6C14 4 9 16 0 16Z"
              fill="#F43F5E"
              stroke="#881337"
              strokeWidth="2.4"
            />
            <path d="M-8 -12L-3 -18L0 -13L4 -18L8 -12L3 -9H-3L-8 -12Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
            <ellipse cx="-4" cy="-4" rx="2.5" ry="4" transform="rotate(-15 -4 -4)" fill="#FDA4AF" opacity="0.65" />
            <circle cx="-4" cy="-2" r="1.4" fill="#FEF08A" />
            <circle cx="4" cy="-2" r="1.4" fill="#FEF08A" />
            <circle cx="0" cy="6" r="1.4" fill="#FEF08A" />
          </g>
        )}
        {type === 'sprinkles' && (
          <g>
            <rect x="-14" y="-8" width="11" height="4.8" rx="2.4" transform="rotate(-25 -14 -8)" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1" />
            <rect x="2" y="-10" width="11" height="4.8" rx="2.4" transform="rotate(30 2 -10)" fill="#FACC15" stroke="#854D0E" strokeWidth="1" />
            <rect x="-6" y="2" width="11" height="4.8" rx="2.4" transform="rotate(12 -6 2)" fill="#38BDF8" stroke="#0369A1" strokeWidth="1" />
            <rect x="6" y="5" width="11" height="4.8" rx="2.4" transform="rotate(-18 6 5)" fill="#22C55E" stroke="#14532D" strokeWidth="1" />
            <rect x="-15" y="7" width="10" height="4.8" rx="2.4" transform="rotate(42 -15 7)" fill="#EC4899" stroke="#831843" strokeWidth="1" />
          </g>
        )}
        {type === 'candle' && (
          <g transform="translate(0, -14)">
            <rect x="-5.5" y="-12" width="11" height="26" rx="3" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.4" />
            <path d="M-4 -4L4 -8M-4 4L4 0M-4 11L4 7" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <g className="animate-flame" transform="translate(0, -13)">
              <path
                d="M0 -14C0 -14 6 -8 6 -3.5C6 -0.2 3.3 2 0 2C-3.3 2 -6 -0.2 -6 -3.5C-6 -8 0 -14 0 -14Z"
                fill="#FBBF24"
                stroke="#92400E"
                strokeWidth="2"
              />
              <circle cx="0" cy="-3.5" r="2.2" fill="#FEF08A" />
            </g>
          </g>
        )}
        {type === 'cherry' && (
          <g>
            <path d="M0 -4C0 -12 4 -18 10 -20" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="0" cy="4" r="11" fill="#E11D48" stroke="#881337" strokeWidth="2.4" />
            <ellipse cx="-4" cy="0" rx="3.5" ry="2" transform="rotate(-35 -4 0)" fill="#FFFFFF" opacity="0.85" />
          </g>
        )}
      </g>
    </g>
  );
};

const SCOOP_COLORS: Record<ScoopFlavor, { bg: string; shade: string; hi: string; dots: string }> = {
  strawberry: { bg: '#FF5C8D', shade: '#BE185D', hi: '#FFC2D6', dots: '#9D174D' },
  chocolate: { bg: '#8B4513', shade: '#4A2511', hi: '#D2A679', dots: '#3E1E0D' },
  mint: { bg: '#34D399', shade: '#047857', hi: '#D1FAE5', dots: '#3E2723' },
  vanilla: { bg: '#FEF9C3', shade: '#D97706', hi: '#FFFFFF', dots: '#B45309' },
};

const FRUIT_MINI_COLORS: Record<SmoothieFruit, string> = {
  banana: '#FDE047',
  strawberry: '#F43F5E',
  blueberry: '#3B82F6',
  mango: '#FB923C',
  milk: '#FFFFFF',
};

export const DishRenderer: React.FC<DishRendererProps> = ({
  dish,
  bakeProgress = 0,
  bitesTaken = 0,
  showPlate = true,
  svgRef,
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `bite-mask-${uid}`;
  const smoothClipId = `smoothie-clip-${uid}`;
  const pizzaInnerClipId = `pizza-inner-clip-${uid}`;
  const shadowId = `shadow-3d-${uid}`;
  const doughGradId = `dough-grad-${uid}`;
  const crustGradId = `crust-grad-${uid}`;
  const boardGradId = `board-grad-${uid}`;
  const sauceGradId = `sauce-grad-${uid}`;

  const saucePalette =
    dish.pizza.sauceType === 'pesto'
      ? { top: '#34D399', mid: '#10B981', dark: '#047857', shine: '#D1FAE5' }
      : dish.pizza.sauceType === 'cheddar'
      ? { top: '#FEF08A', mid: '#FACC15', dark: '#CA8A04', shine: '#FFFFFF' }
      : { top: '#F87171', mid: '#EF4444', dark: '#B91C1C', shine: '#FECACA' };

  const renderPizzaInnerShape = () => {
    switch (dish.pizza.shape) {
      case 'heart':
        return (
          <path d="M0 82C0 82 -82 28 -82 -26C-82 -58 -58 -78 -32 -78C-14 -78 -4 -66 0 -54C4 -66 14 -78 32 -78C58 -78 82 -58 82 -26C82 28 0 82 0 82Z" />
        );
      case 'star':
        return (
          <path d="M0 -94L24 -36L88 -30L39 11L54 74L0 40L-54 74L-39 11L-88 -30L-24 -36L0 -94Z" />
        );
      case 'bear':
        return (
          <>
            <circle cx="-58" cy="-64" r="24" />
            <circle cx="58" cy="-64" r="24" />
            <circle cx="0" cy="6" r="84" />
          </>
        );
      case 'round':
      default:
        return <circle r="89" />;
    }
  };

  const renderPizzaCrust = () => {
    switch (dish.pizza.shape) {
      case 'heart':
        return (
          <>
            {/* 3D extruded crust underside */}
            <path
              d="M0 113C0 113 -106 46 -106 -22C-106 -62 -76 -88 -42 -88C-19 -88 -6 -73 0 -58C6 -73 19 -88 42 -88C76 -88 106 -62 106 -22C106 46 0 113 0 113Z"
              fill="#B45309"
              stroke="#78350F"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M0 105C0 105 -106 38 -106 -30C-106 -70 -76 -96 -42 -96C-19 -96 -6 -81 0 -66C6 -81 19 -96 42 -96C76 -96 106 -70 106 -30C106 38 0 105 0 105Z"
              fill={`url(#${crustGradId})`}
              stroke="#92400E"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M0 82C0 82 -82 28 -82 -26C-82 -58 -58 -78 -32 -78C-14 -78 -4 -66 0 -54C4 -66 14 -78 32 -78C58 -78 82 -58 82 -26C82 28 0 82 0 82Z"
              fill={`url(#${doughGradId})`}
              stroke="#D97706"
              strokeWidth="2.5"
            />
          </>
        );
      case 'star':
        return (
          <>
            <path
              d="M0 -108L31 -38L108 -30L49 22L66 100L0 59L-66 100L-49 22L-108 -30L-31 -38L0 -108Z"
              fill="#B45309"
              stroke="#78350F"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M0 -116L31 -46L108 -38L49 14L66 92L0 51L-66 92L-49 14L-108 -38L-31 -46L0 -116Z"
              fill={`url(#${crustGradId})`}
              stroke="#92400E"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M0 -94L24 -36L88 -30L39 11L54 74L0 40L-54 74L-39 11L-88 -30L-24 -36L0 -94Z"
              fill={`url(#${doughGradId})`}
              stroke="#D97706"
              strokeWidth="2.5"
            />
          </>
        );
      case 'bear':
        return (
          <>
            <circle cx="-60" cy="-58" r="34" fill="#B45309" stroke="#78350F" strokeWidth="4" />
            <circle cx="60" cy="-58" r="34" fill="#B45309" stroke="#78350F" strokeWidth="4" />
            <circle cx="0" cy="14" r="104" fill="#B45309" stroke="#78350F" strokeWidth="4" />
            <circle cx="-60" cy="-66" r="34" fill={`url(#${crustGradId})`} stroke="#92400E" strokeWidth="4.5" />
            <circle cx="60" cy="-66" r="34" fill={`url(#${crustGradId})`} stroke="#92400E" strokeWidth="4.5" />
            <circle cx="0" cy="6" r="104" fill={`url(#${crustGradId})`} stroke="#92400E" strokeWidth="4.5" />
            <circle cx="-58" cy="-64" r="24" fill={`url(#${doughGradId})`} />
            <circle cx="58" cy="-64" r="24" fill={`url(#${doughGradId})`} />
            <circle cx="0" cy="6" r="84" fill={`url(#${doughGradId})`} stroke="#D97706" strokeWidth="2.5" />
          </>
        );
      case 'round':
      default:
        return (
          <>
            {/* 3D puffy toasted crust underside thickness */}
            <circle cy="8" r="110" fill="#B45309" stroke="#78350F" strokeWidth="4" />
            {/* Main golden-honey 3D crust ring */}
            <circle r="110" fill={`url(#${crustGradId})`} stroke="#92400E" strokeWidth="4.5" />
            {/* Top-left bright specular arc on crust */}
            <path d="M-76 -62C-48 -94 4 -104 46 -88" stroke="#FEF3C7" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
            {/* Inner dough depression with soft 3D inner shadow */}
            <circle r="89" fill={`url(#${doughGradId})`} stroke="#D97706" strokeWidth="3" />
          </>
        );
    }
  };

  const showDoughBall =
    dish.recipe === 'pizza' &&
    bakeProgress === 0 &&
    !dish.pizza.doughRolled &&
    dish.pizza.sauceLevel === 0 &&
    dish.pizza.cheeseCount === 0 &&
    dish.pizza.toppings.length === 0;

  const shadowFilter = `url(#${shadowId})`;

  return (
    <svg ref={svgRef} viewBox="0 0 300 300" className={className} fill="none">
      <defs>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1" dy="4" stdDeviation="2.2" floodColor="#451A03" floodOpacity="0.34" />
        </filter>

        <radialGradient id={doughGradId} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="65%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>

        <linearGradient id={crustGradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={bakeProgress > 0.45 ? '#FBBF24' : '#FDE68A'} />
          <stop offset="50%" stopColor={bakeProgress > 0.45 ? '#D97706' : '#F59E0B'} />
          <stop offset="100%" stopColor={bakeProgress > 0.45 ? '#92400E' : '#B45309'} />
        </linearGradient>

        <linearGradient id={boardGradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <radialGradient id={sauceGradId} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor={saucePalette.top} />
          <stop offset="65%" stopColor={saucePalette.mid} />
          <stop offset="100%" stopColor={saucePalette.dark} />
        </radialGradient>

        <mask id={maskId}>
          <rect x="0" y="0" width="300" height="300" fill="white" />
          {BITE_CIRCLES.slice(0, bitesTaken).map((b, i) => (
            <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill="black" />
          ))}
        </mask>
        <clipPath id={smoothClipId}>
          <path d="M92 92H208L192 246C191 255 182 262 172 262H128C118 262 109 255 108 246L92 92Z" />
        </clipPath>
        <clipPath id={pizzaInnerClipId}>{renderPizzaInnerShape()}</clipPath>
      </defs>

      {/* Optional background 3D wooden board / thick ceramic plate */}
      {showPlate && dish.recipe === 'pizza' && (
        <g>
          {/* Ambient contact shadow */}
          <ellipse cx="150" cy="162" rx="136" ry="132" fill="#451A03" opacity="0.22" />
          {/* 3D thick extruded wooden handle & board rim */}
          <rect x="135" y="250" width="30" height="48" rx="12" fill="#78350F" stroke="#451A03" strokeWidth="3.5" />
          <circle cx="150" cy="158" r="134" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          {/* Top wooden paddle */}
          <rect x="135" y="240" width="30" height="50" rx="12" fill="#D97706" stroke="#78350F" strokeWidth="4" />
          <circle cx="150" cy="148" r="134" fill={`url(#${boardGradId})`} stroke="#78350F" strokeWidth="4.5" />
          <circle cx="150" cy="148" r="122" fill="#F59E0B" opacity="0.45" />
          {/* Top-left wood bevel highlight */}
          <path d="M55 72C90 36 146 22 198 34" stroke="#FEF3C7" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        </g>
      )}

      {showPlate && dish.recipe !== 'pizza' && (
        <g>
          <ellipse cx="150" cy="256" rx="112" ry="30" fill="#94A3B8" stroke="#334155" strokeWidth="4" />
          <ellipse cx="150" cy="248" rx="112" ry="30" fill="#FFFFFF" stroke="#475569" strokeWidth="4.5" />
          <ellipse cx="150" cy="245" rx="84" ry="18" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2.5" />
        </g>
      )}

      {/* Masked food body so bites cleanly cut away the dish */}
      <g mask={bitesTaken > 0 && dish.recipe !== 'smoothie' ? `url(#${maskId})` : undefined}>
        {/* ================= PIZZA ================= */}
        {dish.recipe === 'pizza' && (
          <g
            transform={`translate(150, 148) scale(${1 + bakeProgress * 0.04})`}
            style={{ transition: 'transform 0.3s ease-out' }}
          >
            {showDoughBall ? (
              /* Plump 3D golden-honey dough ball ready to squish */
              <g className="animate-gentle-bob" filter={shadowFilter}>
                <ellipse cx="0" cy="15" rx="64" ry="50" fill="#B45309" stroke="#78350F" strokeWidth="4" />
                <ellipse cx="0" cy="6" rx="64" ry="50" fill={`url(#${doughGradId})`} stroke="#92400E" strokeWidth="4.5" />
                <ellipse cx="-18" cy="-14" rx="24" ry="11" transform="rotate(-18 -18 -14)" fill="#FFFFFF" opacity="0.7" />
                <circle cx="24" cy="12" r="5" fill="#FFFFFF" opacity="0.7" />
                <circle cx="-26" cy="20" r="4" fill="#FFFFFF" opacity="0.6" />
              </g>
            ) : (
              <>
                {renderPizzaCrust()}

                {/* Sauce, Cheese, and Toppings clipped cleanly inside the chosen shape */}
                <g clipPath={`url(#${pizzaInnerClipId})`}>
                  {dish.pizza.sauceLevel > 0 && (
                    <g opacity={Math.min(1, 0.55 + dish.pizza.sauceLevel * 0.45)}>
                      <circle
                        r={105 * Math.min(1, 0.42 + dish.pizza.sauceLevel * 0.58)}
                        fill={`url(#${sauceGradId})`}
                      />
                      {/* Glossy specular shine curves on sauce */}
                      <path
                        d="M-45 -38C-24 -58 10 -62 38 -48"
                        stroke={saucePalette.shine}
                        strokeWidth="6"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <path
                        d="M-56 16C-48 42 -22 56 8 56"
                        stroke={saucePalette.shine}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                    </g>
                  )}

                  {dish.pizza.sauceStrokes.map((s, idx) => (
                    <g key={idx} transform={`translate(${s.x * 84}, ${s.y * 84})`}>
                      <circle r="26" fill={s.color} opacity="0.92" />
                      <path
                        d="M-13 -11C-7 -17 2 -18 9 -14"
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        opacity="0.55"
                      />
                    </g>
                  ))}

                  {/* Puffy 3D mozzarella & shredded cheese layer */}
                  {Array.from({ length: Math.min(dish.pizza.cheeseCount * 5, CHEESE_SPOTS.length) }).map((_, i) => {
                    const spot = CHEESE_SPOTS[i];
                    return (
                      <g key={i} transform={`translate(${spot.x}, ${spot.y}) rotate(${spot.r})`} filter={shadowFilter}>
                        <g className="animate-pop-in">
                          <rect
                            x="-13"
                            y="-2"
                            width="26"
                            height="7.5"
                            rx="3.75"
                            fill="#CA8A04"
                          />
                          <rect
                            x="-13"
                            y="-4.5"
                            width="26"
                            height="7.5"
                            rx="3.75"
                            fill={bakeProgress > 0.5 ? '#FACC15' : '#FEF9C3'}
                            stroke="#CA8A04"
                            strokeWidth="1.2"
                          />
                          <line x1="-8" y1="-2.5" x2="4" y2="-2.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                        </g>
                      </g>
                    );
                  })}

                  {/* Melted golden cheese bubbles when baked */}
                  {bakeProgress > 0.65 && dish.pizza.cheeseCount > 0 && (
                    <g opacity="0.8">
                      <circle cx="-30" cy="-22" r="6.5" fill="#B45309" />
                      <circle cx="-31" cy="-23" r="2.5" fill="#FEF08A" />
                      <circle cx="38" cy="14" r="5.5" fill="#B45309" />
                      <circle cx="37" cy="13" r="2" fill="#FEF08A" />
                      <circle cx="-12" cy="40" r="6" fill="#B45309" />
                      <circle cx="-13" cy="39" r="2" fill="#FEF08A" />
                    </g>
                  )}

                  {/* Placed 3D pizza toppings */}
                  {dish.pizza.toppings.map((t) =>
                    renderPizzaTopping(t.type, t.id, t.x * 82, t.y * 82, t.rotation, t.scale, shadowFilter)
                  )}
                </g>
              </>
            )}
          </g>
        )}

        {/* ================= BIRTHDAY CAKE ================= */}
        {dish.recipe === 'cake' && (
          <g
            transform={`translate(150, 155) scale(${1 + bakeProgress * 0.045})`}
            style={{ transition: 'transform 0.3s ease-out' }}
            filter={shadowFilter}
          >
            {(() => {
              const sponge =
                dish.cake.flavor === 'vanilla'
                  ? { side: '#F59E0B', top: '#FEF08A' }
                  : dish.cake.flavor === 'chocolate'
                  ? { side: '#78350F', top: '#B45309' }
                  : { side: '#FB7185', top: '#FDA4AF' };

              const frost =
                dish.cake.frosting === 'pink'
                  ? { main: '#EC4899', hi: '#FBCFE8' }
                  : dish.cake.frosting === 'chocolate'
                  ? { main: '#78350F', hi: '#B45309' }
                  : { main: '#FFFFFF', hi: '#FEF9C3' };

              return (
                <g>
                  <path
                    d="M-86 -10V58C-86 78 -48 92 0 92C48 92 86 78 86 58V-10H-86Z"
                    fill={sponge.side}
                    stroke="#451A03"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M-84 26C-45 40 45 40 84 26"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                  <ellipse cx="0" cy="-10" rx="86" ry="34" fill={sponge.top} stroke="#451A03" strokeWidth="4.5" />

                  {dish.cake.frosting && dish.cake.frostingSpread > 0 && (
                    <g opacity={Math.min(1, 0.55 + dish.cake.frostingSpread * 0.45)}>
                      <ellipse cx="0" cy="-10" rx="85" ry="33" fill={frost.main} stroke="#451A03" strokeWidth="4" />
                      <path
                        d="M-85 -8C-85 12 -72 26 -62 24C-52 22 -48 8 -38 12C-28 16 -24 36 -10 34C2 32 6 12 18 14C30 16 34 32 48 28C60 24 66 8 74 16C80 22 85 12 85 -8"
                        fill={frost.main}
                        stroke="#451A03"
                        strokeWidth="4"
                        strokeLinejoin="round"
                      />
                      <ellipse cx="-20" cy="-18" rx="34" ry="10" fill={frost.hi} opacity="0.7" />
                    </g>
                  )}

                  {dish.cake.frosting &&
                    dish.cake.frostingStrokes.map((s, idx) => (
                      <circle key={idx} cx={s.x * 70} cy={-10 + s.y * 24} r="18" fill={frost.main} opacity="0.9" />
                    ))}

                  {dish.cake.decorations.map((d) =>
                    renderCakeDecor(d.type, d.id, d.x * 68, -12 + d.y * 25, d.rotation, d.scale, shadowFilter)
                  )}
                </g>
              );
            })()}
          </g>
        )}

        {/* ================= ICE CREAM SUNDAE ================= */}
        {dish.recipe === 'sundae' && (
          <g transform="translate(150, 152)" filter={shadowFilter}>
            {dish.sundae.container === 'cone' && (
              <g transform="translate(0, 18)">
                <path
                  d="M-46 0H46L0 104L-46 0Z"
                  fill="#F59E0B"
                  stroke="#78350F"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M-32 18L16 54M32 18L-16 54M-20 46L10 72M20 46L-10 72"
                  stroke="#B45309"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <rect x="-52" y="-12" width="104" height="18" rx="9" fill="#FDE047" stroke="#78350F" strokeWidth="4.5" />
              </g>
            )}

            {dish.sundae.container === 'bowl' && (
              <g transform="translate(0, 22)">
                <path d="M-28 56L-36 74H36L28 56" fill="#0284C7" stroke="#0C4A6E" strokeWidth="4.5" strokeLinejoin="round" />
                <path
                  d="M-74 0H74C74 38 42 62 0 62C-42 62 -74 38 -74 0Z"
                  fill="#38BDF8"
                  stroke="#0C4A6E"
                  strokeWidth="4.5"
                />
                <path d="M-54 8C-46 34 -24 50 0 50C24 50 46 34 54 8" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.85" />
              </g>
            )}

            {dish.sundae.scoops.map((flavor, idx) => {
              const yOffset = (dish.sundae.container === 'cone' ? -10 : -2) - idx * 36;
              const col = SCOOP_COLORS[flavor];
              const isTop = idx === dish.sundae.scoops.length - 1;
              return (
                <g key={idx} transform={`translate(0, ${yOffset})`}>
                  <g className="animate-pop-in">
                    <path
                      d="M-44 10C-44 -16 -24 -36 0 -36C24 -36 44 -16 44 10C44 18 37 22 30 22C24 22 20 17 15 17C10 17 6 22 0 22C-6 22 -10 17 -15 17C-20 17 -24 22 -30 22C-37 22 -44 18 -44 10Z"
                      fill={col.bg}
                      stroke={col.shade}
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <path d="M-26 -8C-24 -18 -16 -25 -6 -27" stroke={col.hi} strokeWidth="6" strokeLinecap="round" />
                    <circle cx="15" cy="-10" r="3" fill={col.dots} />
                    <circle cx="-12" cy="4" r="2.6" fill={col.dots} />
                    <circle cx="18" cy="6" r="3" fill={col.dots} />

                    {isTop && dish.sundae.syrup && (
                      <path
                        d="M-30 -18C-18 -34 18 -34 30 -18C34 -12 34 6 26 8C20 10 18 -6 12 -4C6 -2 6 14 -2 14C-10 14 -8 -4 -16 -4C-24 -4 -22 10 -30 6C-36 3 -34 -12 -30 -18Z"
                        fill={dish.sundae.syrup === 'chocolate' ? '#451A03' : '#F59E0B'}
                        stroke="#451A03"
                        strokeWidth="2.6"
                      />
                    )}
                  </g>
                </g>
              );
            })}

            {dish.sundae.whippedCream && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -24 : -16) - Math.max(1, dish.sundae.scoops.length) * 34})`}
              >
                <g className="animate-pop-in">
                  <path
                    d="M-30 14C-30 3 -22 -4 -14 -6C-15 -15 -8 -22 0 -25C2 -34 9 -36 11 -29C17 -23 18 -14 14 -6C22 -4 30 3 30 14C30 22 20 26 0 26C-20 26 -30 22 -30 14Z"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="3.5"
                  />
                </g>
              </g>
            )}

            {dish.sundae.sprinkles && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -14 : -6) - Math.max(1, dish.sundae.scoops.length) * 33})`}
              >
                <g className="animate-pop-in">
                  <rect x="-22" y="-6" width="10" height="4.5" rx="2.2" transform="rotate(-25 -22 -6)" fill="#EF4444" />
                  <rect x="6" y="-12" width="10" height="4.5" rx="2.2" transform="rotate(28 6 -12)" fill="#FACC15" />
                  <rect x="-6" y="4" width="10" height="4.5" rx="2.2" transform="rotate(14 -6 4)" fill="#38BDF8" />
                  <rect x="14" y="2" width="10" height="4.5" rx="2.2" transform="rotate(-20 14 2)" fill="#22C55E" />
                  <rect x="-18" y="8" width="9" height="4.5" rx="2.2" transform="rotate(38 -18 8)" fill="#EC4899" />
                </g>
              </g>
            )}

            {dish.sundae.cherry && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -40 : -32) - Math.max(1, dish.sundae.scoops.length) * 35})`}
              >
                <g className="animate-pop-in">
                  <path d="M0 -4C0 -14 5 -22 14 -24" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <circle cx="0" cy="4" r="12" fill="#E11D48" stroke="#881337" strokeWidth="3" />
                  <ellipse cx="-4" cy="0" rx="3.5" ry="2" transform="rotate(-35 -4 0)" fill="#FFFFFF" opacity="0.85" />
                </g>
              </g>
            )}
          </g>
        )}

        {/* ================= FRUIT SMOOTHIE ================= */}
        {dish.recipe === 'smoothie' && (
          <g filter={shadowFilter}>
            {dish.smoothie.straw && (
              <g className="animate-pop-in">
                {(() => {
                  const stripe =
                    dish.smoothie.straw === 'red'
                      ? '#EF4444'
                      : dish.smoothie.straw === 'mint'
                      ? '#10B981'
                      : '#A855F7';
                  return (
                    <g>
                      <path
                        d="M158 235L176 58L212 42"
                        stroke="#FFFFFF"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M158 235L176 58L212 42"
                        stroke={stripe}
                        strokeWidth="12"
                        strokeDasharray="10 10"
                        strokeLinecap="butt"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M158 235L176 58L212 42"
                        stroke="#451A03"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.35"
                      />
                    </g>
                  );
                })()}
              </g>
            )}

            <g clipPath={`url(#${smoothClipId})`}>
              {dish.smoothie.blended && (
                <g
                  transform={`translate(0, ${bitesTaken * 26})`}
                  style={{ transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  <rect x="80" y="106" width="140" height="175" fill={dish.smoothie.blendedColor} />
                  <ellipse cx="150" cy="108" rx="60" ry="12" fill="#FFFFFF" opacity="0.35" />
                  <circle cx="124" cy="150" r="6" fill="#FFFFFF" opacity="0.4" />
                  <circle cx="172" cy="175" r="8" fill="#FFFFFF" opacity="0.35" />
                  <circle cx="138" cy="212" r="5" fill="#FFFFFF" opacity="0.4" />
                  <circle cx="165" cy="132" r="4" fill="#FFFFFF" opacity="0.45" />
                </g>
              )}

              {!dish.smoothie.blended && (
                <g className={dish.smoothie.blendingNow ? 'animate-spin' : ''} style={{ transformOrigin: '150px 185px' }}>
                  {dish.smoothie.ingredients.some((i) => i.type === 'milk') && (
                    <rect x="85" y="176" width="130" height="95" fill="#FFFFFF" opacity="0.9" />
                  )}
                  {dish.smoothie.ingredients.map((ing, idx) => {
                    const cx = 150 + ing.x * 36;
                    const cy = 232 - Math.min(idx, 7) * 14 + ing.y * 8;
                    if (ing.type === 'milk') return null;
                    return (
                      <g key={ing.id} transform={`translate(${cx}, ${cy}) rotate(${ing.rotation})`}>
                        <g className="animate-pop-in">
                          <circle r="16" fill={FRUIT_MINI_COLORS[ing.type]} stroke="#451A03" strokeWidth="3" />
                          <circle cx="-5" cy="-5" r="4.5" fill="#FFFFFF" opacity="0.7" />
                        </g>
                      </g>
                    );
                  })}
                </g>
              )}
            </g>

            <path
              d="M92 92H208L192 246C191 255 182 262 172 262H128C118 262 109 255 108 246L92 92Z"
              stroke="#0C4A6E"
              strokeWidth="4.5"
              fill="#E0F2FE"
              fillOpacity="0.2"
              strokeLinejoin="round"
            />
            <ellipse cx="150" cy="92" rx="58" ry="11" fill="#F0F9FF" fillOpacity="0.55" stroke="#0C4A6E" strokeWidth="4" />
            <path d="M108 118L119 236" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.8" />
          </g>
        )}
      </g>
    </svg>
  );
};
