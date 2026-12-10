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

const renderPizzaTopping = (type: PizzaToppingType, id: string, cx: number, cy: number, rot: number, scale: number) => {
  return (
    <g key={id} transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}>
      <g className="animate-pop-in">
        {type === 'pepperoni' && (
        <g>
          <circle r="17" fill="#D32F2F" stroke="#4A2C1D" strokeWidth="2.5" />
          <circle r="13" fill="#E53935" />
          <circle cx="-5" cy="-4" r="2.2" fill="#FFCDD2" />
          <circle cx="5" cy="-5" r="2" fill="#FFCDD2" />
          <circle cx="-4" cy="6" r="2" fill="#FFCDD2" />
          <circle cx="5" cy="5" r="2.4" fill="#FFCDD2" />
        </g>
      )}
      {type === 'mushroom' && (
        <g>
          <rect x="-5" y="1" width="10" height="12" rx="3" fill="#F5E6D3" stroke="#4A2C1D" strokeWidth="2.4" />
          <path d="M-15 2C-15 -8 -8 -14 0 -14C8 -14 15 -8 15 2C15 4 13 5 11 5H-11C-13 5 -15 4 -15 2Z" fill="#D7B899" stroke="#4A2C1D" strokeWidth="2.4" />
          <circle cx="-5" cy="-5" r="2" fill="#EFE0CE" />
        </g>
      )}
      {type === 'olive' && (
        <g>
          <circle r="11" fill="#2D2926" stroke="#181512" strokeWidth="2.2" />
          <circle r="4.8" fill="#FFD54F" stroke="#181512" strokeWidth="1.8" />
        </g>
      )}
      {type === 'pineapple' && (
        <g>
          <path d="M-9 -9L9 -9L13 8L-13 8Z" fill="#FFD54F" stroke="#4A2C1D" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M-5 -3L5 4M5 -3L-5 4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {type === 'pepper' && (
        <g>
          <path
            d="M-12 6C-12 -5 -4 -11 6 -9C13 -7 16 1 12 8C9 13 1 15 -6 12"
            fill="none"
            stroke="#22C55E"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M-12 6C-12 -5 -4 -11 6 -9C13 -7 16 1 12 8C9 13 1 15 -6 12"
            fill="none"
            stroke="#166534"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      )}
      {type === 'cheese' && (
        <g>
          <rect x="-11" y="-4" width="18" height="5" rx="2.5" transform="rotate(-18)" fill="#FFF176" stroke="#B45309" strokeWidth="1.4" />
          <rect x="-5" y="2" width="18" height="5" rx="2.5" transform="rotate(24)" fill="#FFE082" stroke="#B45309" strokeWidth="1.4" />
        </g>
      )}
      </g>
    </g>
  );
};

const renderCakeDecor = (type: CakeDecorType, id: string, cx: number, cy: number, rot: number, scale: number) => {
  return (
    <g key={id} transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}>
      <g className="animate-pop-in">
      {type === 'strawberry' && (
        <g>
          <path
            d="M0 16C-9 16 -14 4 -12 -6C-11 -11 -6 -13 0 -13C6 -13 11 -11 12 -6C14 4 9 16 0 16Z"
            fill="#F43F5E"
            stroke="#4A2C1D"
            strokeWidth="2.5"
          />
          <path d="M-8 -12L-3 -18L0 -13L4 -18L8 -12L3 -9H-3L-8 -12Z" fill="#22C55E" stroke="#4A2C1D" strokeWidth="2" />
          <circle cx="-4" cy="-3" r="1.4" fill="#FEF08A" />
          <circle cx="4" cy="-2" r="1.4" fill="#FEF08A" />
          <circle cx="0" cy="6" r="1.4" fill="#FEF08A" />
        </g>
      )}
      {type === 'sprinkles' && (
        <g>
          <rect x="-14" y="-8" width="10" height="4" rx="2" transform="rotate(-25 -14 -8)" fill="#FF5252" />
          <rect x="2" y="-10" width="10" height="4" rx="2" transform="rotate(30 2 -10)" fill="#FACC15" />
          <rect x="-6" y="2" width="10" height="4" rx="2" transform="rotate(12 -6 2)" fill="#38BDF8" />
          <rect x="6" y="5" width="10" height="4" rx="2" transform="rotate(-18 6 5)" fill="#4ADE80" />
          <rect x="-15" y="7" width="9" height="4" rx="2" transform="rotate(42 -15 7)" fill="#E879F9" />
        </g>
      )}
      {type === 'candle' && (
        <g transform="translate(0, -14)">
          <rect x="-5.5" y="-12" width="11" height="26" rx="3" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="2.4" />
          <path d="M-4 -4L4 -8M-4 4L4 0M-4 11L4 7" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <g className="animate-flame" transform="translate(0, -13)">
            <path
              d="M0 -14C0 -14 6 -8 6 -3.5C6 -0.2 3.3 2 0 2C-3.3 2 -6 -0.2 -6 -3.5C-6 -8 0 -14 0 -14Z"
              fill="#FBBF24"
              stroke="#4A2C1D"
              strokeWidth="2"
            />
            <circle cx="0" cy="-3.5" r="2.2" fill="#FEF08A" />
          </g>
        </g>
      )}
      {type === 'cherry' && (
        <g>
          <path d="M0 -4C0 -12 4 -18 10 -20" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="4" r="10.5" fill="#E11D48" stroke="#4A2C1D" strokeWidth="2.5" />
          <ellipse cx="-4" cy="0" rx="3" ry="1.8" transform="rotate(-35 -4 0)" fill="#FDA4AF" />
        </g>
      )}
      </g>
    </g>
  );
};

const SCOOP_COLORS: Record<ScoopFlavor, { bg: string; hi: string; dots: string }> = {
  strawberry: { bg: '#FF85A1', hi: '#FFC2D1', dots: '#F43F5E' },
  chocolate: { bg: '#7F4F24', hi: '#B08968', dots: '#582F0E' },
  mint: { bg: '#6EE7B7', hi: '#D1FAE5', dots: '#3E2723' },
  vanilla: { bg: '#FFFBEB', hi: '#FFFFFF', dots: '#D97706' },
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
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `bite-mask-${uid}`;
  const smoothClipId = `smoothie-clip-${uid}`;

  // Interpolate golden crust color as bakeProgress goes 0 -> 1
  const crustFill = bakeProgress > 0.45 ? '#E8A44C' : '#F3C77E';
  const crustInner = bakeProgress > 0.45 ? '#D48A32' : '#E7B160';

  return (
    <svg viewBox="0 0 300 300" className={className} fill="none">
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="300" height="300" fill="white" />
          {BITE_CIRCLES.slice(0, bitesTaken).map((b, i) => (
            <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill="black" />
          ))}
        </mask>
        <clipPath id={smoothClipId}>
          <path d="M92 92H208L192 246C191 255 182 262 172 262H128C118 262 109 255 108 246L92 92Z" />
        </clipPath>
      </defs>

      {/* Optional background plate / wooden board */}
      {showPlate && dish.recipe === 'pizza' && (
        <g>
          {/* Wooden pizza paddle */}
          <rect x="135" y="242" width="30" height="52" rx="12" fill="#C68B59" stroke="#4A2C1D" strokeWidth="4" />
          <circle cx="150" cy="148" r="134" fill="#D49B6A" stroke="#4A2C1D" strokeWidth="4.5" />
          <circle cx="150" cy="148" r="124" fill="#E3AF7E" />
        </g>
      )}

      {showPlate && dish.recipe !== 'pizza' && (
        <g>
          <ellipse cx="150" cy="248" rx="112" ry="30" fill="#FFFFFF" stroke="#4A2C1D" strokeWidth="4.5" />
          <ellipse cx="150" cy="245" rx="84" ry="18" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2.5" />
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
            {/* Outer crust */}
            <circle r="110" fill={crustFill} stroke="#4A2C1D" strokeWidth="4.5" />
            <circle r="96" fill={crustInner} opacity="0.5" />
            {/* Inner dough */}
            <circle r="89" fill="#FFF3D1" />

            {/* Tomato sauce base + organic spread strokes */}
            {dish.pizza.sauceLevel > 0 && (
              <g opacity={Math.min(1, 0.35 + dish.pizza.sauceLevel * 0.65)}>
                <circle r={85 * Math.min(1, 0.38 + dish.pizza.sauceLevel * 0.62)} fill="#E53935" />
                <circle r={75 * Math.min(1, 0.35 + dish.pizza.sauceLevel * 0.65)} fill="#EF4444" />
              </g>
            )}
            {dish.pizza.sauceStrokes.map((s, idx) => (
              <circle
                key={idx}
                cx={s.x * 84}
                cy={s.y * 84}
                r="24"
                fill="#E53935"
                opacity="0.92"
              />
            ))}

            {/* Shredded cheese layer */}
            {Array.from({ length: Math.min(dish.pizza.cheeseCount * 5, CHEESE_SPOTS.length) }).map((_, i) => {
              const spot = CHEESE_SPOTS[i];
              return (
                <g key={i} transform={`translate(${spot.x}, ${spot.y}) rotate(${spot.r})`}>
                  <g className="animate-pop-in">
                    <rect
                      x="-13"
                      y="-3.5"
                      width="26"
                      height="7"
                      rx="3.5"
                      fill={bakeProgress > 0.5 ? '#FFD54F' : '#FFF59D'}
                      stroke="#D97706"
                      strokeWidth="1.2"
                    />
                  </g>
                </g>
              );
            })}

            {/* Melted cheese bubbles when baked */}
            {bakeProgress > 0.65 && dish.pizza.cheeseCount > 0 && (
              <g opacity="0.65">
                <circle cx="-30" cy="-22" r="6" fill="#D97706" />
                <circle cx="38" cy="14" r="5" fill="#D97706" />
                <circle cx="-12" cy="40" r="5.5" fill="#D97706" />
              </g>
            )}

            {/* Placed pizza toppings */}
            {dish.pizza.toppings.map((t) =>
              renderPizzaTopping(t.type, t.id, t.x * 82, t.y * 82, t.rotation, t.scale)
            )}
          </g>
        )}

        {/* ================= BIRTHDAY CAKE ================= */}
        {dish.recipe === 'cake' && (
          <g
            transform={`translate(150, 155) scale(${1 + bakeProgress * 0.045})`}
            style={{ transition: 'transform 0.3s ease-out' }}
          >
            {(() => {
              const sponge =
                dish.cake.flavor === 'vanilla'
                  ? { side: '#FCD34D', top: '#FEF3C7' }
                  : dish.cake.flavor === 'chocolate'
                  ? { side: '#6B3E26', top: '#8D5534' }
                  : { side: '#FB7185', top: '#FECDD3' };

              const frost =
                dish.cake.frosting === 'pink'
                  ? { main: '#FF70A6', hi: '#FFB3D1' }
                  : dish.cake.frosting === 'chocolate'
                  ? { main: '#5C3317', hi: '#8D5534' }
                  : { main: '#FFFDF7', hi: '#FEF3C7' };

              return (
                <g>
                  {/* Cake bottom body */}
                  <path
                    d="M-86 -10V58C-86 78 -48 92 0 92C48 92 86 78 86 58V-10H-86Z"
                    fill={sponge.side}
                    stroke="#4A2C1D"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />
                  {/* Middle cream stripe */}
                  <path
                    d="M-84 26C-45 40 45 40 84 26"
                    stroke="#FFFBEB"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  {/* Cake top face */}
                  <ellipse cx="0" cy="-10" rx="86" ry="34" fill={sponge.top} stroke="#4A2C1D" strokeWidth="4.5" />

                  {/* Frosting coverage */}
                  {dish.cake.frosting && dish.cake.frostingSpread > 0 && (
                    <g opacity={Math.min(1, 0.45 + dish.cake.frostingSpread * 0.55)}>
                      <ellipse cx="0" cy="-10" rx="85" ry="33" fill={frost.main} stroke="#4A2C1D" strokeWidth="4" />
                      {/* Frosting drips down the front */}
                      <path
                        d="M-85 -8C-85 12 -72 26 -62 24C-52 22 -48 8 -38 12C-28 16 -24 36 -10 34C2 32 6 12 18 14C30 16 34 32 48 28C60 24 66 8 74 16C80 22 85 12 85 -8"
                        fill={frost.main}
                        stroke="#4A2C1D"
                        strokeWidth="4"
                        strokeLinejoin="round"
                      />
                      <ellipse cx="-18" cy="-18" rx="34" ry="11" fill={frost.hi} opacity="0.55" />
                    </g>
                  )}

                  {/* Extra frosting swirl strokes */}
                  {dish.cake.frosting &&
                    dish.cake.frostingStrokes.map((s, idx) => (
                      <circle
                        key={idx}
                        cx={s.x * 70}
                        cy={-10 + s.y * 24}
                        r="18"
                        fill={frost.main}
                        opacity="0.9"
                      />
                    ))}

                  {/* Decorations */}
                  {dish.cake.decorations.map((d) =>
                    renderCakeDecor(d.type, d.id, d.x * 68, -12 + d.y * 25, d.rotation, d.scale)
                  )}
                </g>
              );
            })()}
          </g>
        )}

        {/* ================= ICE CREAM SUNDAE ================= */}
        {dish.recipe === 'sundae' && (
          <g transform="translate(150, 152)">
            {/* Cone */}
            {dish.sundae.container === 'cone' && (
              <g transform="translate(0, 18)">
                <path
                  d="M-46 0H46L0 104L-46 0Z"
                  fill="#EAB308"
                  stroke="#4A2C1D"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M-32 18L16 54M32 18L-16 54M-20 46L10 72M20 46L-10 72"
                  stroke="#A16207"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <rect x="-52" y="-12" width="104" height="18" rx="9" fill="#FACC15" stroke="#4A2C1D" strokeWidth="4.5" />
              </g>
            )}

            {/* Bowl */}
            {dish.sundae.container === 'bowl' && (
              <g transform="translate(0, 22)">
                <path d="M-28 56L-36 74H36L28 56" fill="#0284C7" stroke="#4A2C1D" strokeWidth="4.5" strokeLinejoin="round" />
                <path
                  d="M-74 0H74C74 38 42 62 0 62C-42 62 -74 38 -74 0Z"
                  fill="#38BDF8"
                  stroke="#4A2C1D"
                  strokeWidth="4.5"
                />
                <path d="M-54 8C-46 34 -24 50 0 50C24 50 46 34 54 8" stroke="#E0F2FE" strokeWidth="5" strokeLinecap="round" />
              </g>
            )}

            {/* Stacked Scoops */}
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
                      stroke="#4A2C1D"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <path d="M-26 -8C-24 -18 -16 -25 -6 -27" stroke={col.hi} strokeWidth="6" strokeLinecap="round" />
                    <circle cx="15" cy="-10" r="3" fill={col.dots} />
                    <circle cx="-12" cy="4" r="2.6" fill={col.dots} />
                    <circle cx="18" cy="6" r="3" fill={col.dots} />

                    {/* Drizzle syrup on top scoop */}
                    {isTop && dish.sundae.syrup && (
                      <path
                        d="M-30 -18C-18 -34 18 -34 30 -18C34 -12 34 6 26 8C20 10 18 -6 12 -4C6 -2 6 14 -2 14C-10 14 -8 -4 -16 -4C-24 -4 -22 10 -30 6C-36 3 -34 -12 -30 -18Z"
                        fill={dish.sundae.syrup === 'chocolate' ? '#4A2511' : '#F59E0B'}
                        stroke="#4A2C1D"
                        strokeWidth="2.6"
                      />
                    )}
                  </g>
                </g>
              );
            })}

            {/* Whipped cream swirl */}
            {dish.sundae.whippedCream && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -24 : -16) - Math.max(1, dish.sundae.scoops.length) * 34})`}
              >
                <g className="animate-pop-in">
                  <path
                    d="M-30 14C-30 3 -22 -4 -14 -6C-15 -15 -8 -22 0 -25C2 -34 9 -36 11 -29C17 -23 18 -14 14 -6C22 -4 30 3 30 14C30 22 20 26 0 26C-20 26 -30 22 -30 14Z"
                    fill="#FFFFFF"
                    stroke="#4A2C1D"
                    strokeWidth="3.5"
                  />
                </g>
              </g>
            )}

            {/* Sprinkles over top */}
            {dish.sundae.sprinkles && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -14 : -6) - Math.max(1, dish.sundae.scoops.length) * 33})`}
              >
                <g className="animate-pop-in">
                  <rect x="-22" y="-6" width="10" height="4.5" rx="2.2" transform="rotate(-25 -22 -6)" fill="#FF5252" />
                  <rect x="6" y="-12" width="10" height="4.5" rx="2.2" transform="rotate(28 6 -12)" fill="#FACC15" />
                  <rect x="-6" y="4" width="10" height="4.5" rx="2.2" transform="rotate(14 -6 4)" fill="#38BDF8" />
                  <rect x="14" y="2" width="10" height="4.5" rx="2.2" transform="rotate(-20 14 2)" fill="#4ADE80" />
                  <rect x="-18" y="8" width="9" height="4.5" rx="2.2" transform="rotate(38 -18 8)" fill="#E879F9" />
                </g>
              </g>
            )}

            {/* Top Cherry */}
            {dish.sundae.cherry && (
              <g
                transform={`translate(0, ${(dish.sundae.container === 'cone' ? -40 : -32) - Math.max(1, dish.sundae.scoops.length) * 35})`}
              >
                <g className="animate-pop-in">
                  <path d="M0 -4C0 -14 5 -22 14 -24" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <circle cx="0" cy="4" r="12" fill="#E11D48" stroke="#4A2C1D" strokeWidth="3" />
                  <ellipse cx="-4" cy="0" rx="3.5" ry="2" transform="rotate(-35 -4 0)" fill="#FDA4AF" />
                </g>
              </g>
            )}
          </g>
        )}

        {/* ================= FRUIT SMOOTHIE ================= */}
        {dish.recipe === 'smoothie' && (
          <g>
            {/* Striped straw behind rim if chosen */}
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
                        stroke="#4A2C1D"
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

            {/* Glass Cup / Blender Pitcher Body */}
            <g clipPath={`url(#${smoothClipId})`}>
              {/* Liquid when blended */}
              {dish.smoothie.blended && (
                <g
                  transform={`translate(0, ${bitesTaken * 26})`}
                  style={{ transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  <rect x="80" y="106" width="140" height="175" fill={dish.smoothie.blendedColor} />
                  <ellipse cx="150" cy="108" rx="60" ry="12" fill="#FFFFFF" opacity="0.28" />
                  {/* Playful bubbles */}
                  <circle cx="124" cy="150" r="6" fill="#FFFFFF" opacity="0.35" />
                  <circle cx="172" cy="175" r="8" fill="#FFFFFF" opacity="0.3" />
                  <circle cx="138" cy="212" r="5" fill="#FFFFFF" opacity="0.35" />
                  <circle cx="165" cy="132" r="4" fill="#FFFFFF" opacity="0.4" />
                </g>
              )}

              {/* Unblended dropped fruits inside pitcher */}
              {!dish.smoothie.blended && (
                <g className={dish.smoothie.blendingNow ? 'animate-spin' : ''} style={{ transformOrigin: '150px 185px' }}>
                  {/* Splash of milk if milk was added */}
                  {dish.smoothie.ingredients.some((i) => i.type === 'milk') && (
                    <rect x="85" y="176" width="130" height="95" fill="#F8FAFC" opacity="0.88" />
                  )}
                  {dish.smoothie.ingredients.map((ing, idx) => {
                    const cx = 150 + ing.x * 36;
                    const cy = 232 - Math.min(idx, 7) * 14 + ing.y * 8;
                    if (ing.type === 'milk') return null;
                    return (
                      <g key={ing.id} transform={`translate(${cx}, ${cy}) rotate(${ing.rotation})`}>
                        <g className="animate-pop-in">
                          <circle
                            r="16"
                            fill={FRUIT_MINI_COLORS[ing.type]}
                            stroke="#4A2C1D"
                            strokeWidth="3"
                          />
                          <circle cx="-5" cy="-5" r="4" fill="#FFFFFF" opacity="0.45" />
                        </g>
                      </g>
                    );
                  })}
                </g>
              )}
            </g>

            {/* Clear glass outline & gloss */}
            <path
              d="M92 92H208L192 246C191 255 182 262 172 262H128C118 262 109 255 108 246L92 92Z"
              stroke="#4A2C1D"
              strokeWidth="4.5"
              fill="#E0F2FE"
              fillOpacity="0.16"
              strokeLinejoin="round"
            />
            <ellipse cx="150" cy="92" rx="58" ry="11" fill="#F0F9FF" fillOpacity="0.45" stroke="#4A2C1D" strokeWidth="4" />
            {/* Glass shine streak */}
            <path d="M108 118L119 236" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          </g>
        )}
      </g>
    </svg>
  );
};
