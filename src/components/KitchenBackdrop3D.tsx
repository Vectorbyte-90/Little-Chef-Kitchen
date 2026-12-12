import React from 'react';

export const KitchenBackdrop3D: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Cheerful Sky-Blue to Sunny-Yellow Wall */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #38BDF8 0%, #7DD3FC 30%, #FEF08A 62%, #FDE047 100%)',
        }}
      />

      {/* Subtle Sunny Diagonal Kitchen Wall Tiles */}
      <div
        className="absolute inset-x-0 top-0 h-[55%] opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FFFFFF 2px, transparent 2px), linear-gradient(to bottom, #FFFFFF 2px, transparent 2px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Warm String Lights Across Top */}
      <svg
        viewBox="0 0 420 75"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-16 sm:h-20"
        fill="none"
      >
        <path
          d="M-10 14 Q70 52 145 20 Q215 56 285 20 Q355 52 430 14"
          stroke="#78350F"
          strokeWidth="3.5"
          fill="none"
        />
        {[
          { x: 38, y: 31, c: '#FDE047', d: '0s' },
          { x: 92, y: 34, c: '#FB7185', d: '0.4s' },
          { x: 145, y: 20, c: '#4ADE80', d: '0.8s' },
          { x: 210, y: 38, c: '#FDE047', d: '0.2s' },
          { x: 272, y: 26, c: '#38BDF8', d: '0.6s' },
          { x: 332, y: 34, c: '#FB923C', d: '1s' },
          { x: 386, y: 28, c: '#FDE047', d: '0.3s' },
        ].map((bulb, i) => (
          <g key={i} className="animate-bulb" style={{ animationDelay: bulb.d, transformOrigin: `${bulb.x}px ${bulb.y}px` }}>
            <circle cx={bulb.x} cy={bulb.y + 8} r="13" fill={bulb.c} opacity="0.35" />
            <rect x={bulb.x - 3} y={bulb.y - 2} width="6" height="6" rx="1.5" fill="#4A2C1D" />
            <circle cx={bulb.x} cy={bulb.y + 9} r="7.5" fill={bulb.c} stroke="#78350F" strokeWidth="2.2" />
            <circle cx={bulb.x - 2} cy={bulb.y + 6.5} r="2.2" fill="#FFFFFF" opacity="0.85" />
          </g>
        ))}
      </svg>

      {/* Back Kitchen Counter & Glowing Brick Pizza Oven + Potted Basil */}
      <div className="absolute inset-x-0 top-[10%] sm:top-[11%] flex items-end justify-between px-3 sm:px-10 max-w-4xl mx-auto">
        {/* Glowing Brick Pizza Oven (Left) */}
        <svg viewBox="0 0 180 155" className="w-32 h-28 sm:w-44 sm:h-36 drop-shadow-lg" fill="none">
          {/* Chimney */}
          <rect x="66" y="4" width="44" height="36" rx="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
          <rect x="60" y="2" width="56" height="11" rx="5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="3.5" />
          {/* Oven Brick Dome */}
          <path
            d="M16 140V84C16 42 46 24 88 24C130 24 160 42 160 84V140H16Z"
            fill="#EF4444"
            stroke="#7F1D1D"
            strokeWidth="4.5"
          />
          {/* Brick texture accents */}
          <rect x="30" y="64" width="22" height="10" rx="4" fill="#B91C1C" opacity="0.65" />
          <rect x="118" y="56" width="24" height="10" rx="4" fill="#B91C1C" opacity="0.65" />
          <rect x="26" y="102" width="18" height="10" rx="4" fill="#B91C1C" opacity="0.65" />
          <rect x="132" y="102" width="18" height="10" rx="4" fill="#B91C1C" opacity="0.65" />
          {/* Warm Hearth Arch */}
          <path
            d="M46 140V94C46 71 64 56 88 56C112 56 130 71 130 94V140H46Z"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="4"
          />
          <path
            d="M54 140V96C54 78 68 65 88 65C108 65 122 78 122 96V140H54Z"
            fill="#451A03"
          />
          {/* Glowing Fire Inside */}
          <ellipse cx="88" cy="134" rx="34" ry="12" fill="#F97316" opacity="0.55" />
          <g className="animate-flame" style={{ transformOrigin: '88px 136px' }}>
            <path
              d="M66 136C64 114 76 100 84 90C86 102 92 104 96 92C105 104 113 116 110 136H66Z"
              fill="#F97316"
            />
            <path
              d="M74 136C73 122 81 111 88 103C95 112 103 122 102 136H74Z"
              fill="#FDE047"
            />
          </g>
          {/* Oven Sill */}
          <rect x="10" y="134" width="156" height="14" rx="7" fill="#F59E0B" stroke="#78350F" strokeWidth="4" />
        </svg>

        {/* Potted Bright Basil Plant & Kitchen Shelf (Right) */}
        <svg viewBox="0 0 130 140" className="w-24 h-26 sm:w-32 sm:h-34 drop-shadow-lg" fill="none">
          {/* Wooden shelf */}
          <rect x="8" y="18" width="114" height="12" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <rect x="26" y="4" width="18" height="14" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
          <rect x="52" y="2" width="16" height="16" rx="4" fill="#FACC15" stroke="#854D0E" strokeWidth="3" />
          <rect x="76" y="6" width="20" height="12" rx="4" fill="#10B981" stroke="#065F46" strokeWidth="3" />

          {/* Basil Leaves */}
          <path d="M72 86C52 72 44 50 58 40C72 32 82 54 78 86" fill="#10B981" stroke="#065F46" strokeWidth="3.5" />
          <path d="M80 86C94 64 112 54 116 68C118 82 96 92 80 86" fill="#22C55E" stroke="#065F46" strokeWidth="3.5" />
          <path d="M76 82C66 56 76 34 90 38C104 42 96 66 80 84" fill="#34D399" stroke="#065F46" strokeWidth="3.5" />
          <path d="M68 62L60 48M84 62L88 46M92 76L106 68" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" />

          {/* Terracotta 3D Pot */}
          <path d="M52 88H104L96 132H60L52 88Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="4" strokeLinejoin="round" />
          <rect x="46" y="78" width="64" height="14" rx="6" fill="#F97316" stroke="#7C2D12" strokeWidth="4" />
          <path d="M54 83H86" stroke="#FDBA74" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
