import React from 'react';
import type {
  CakeDecorType,
  CakeFlavor,
  FrostingColor,
  PizzaSauceType,
  PizzaShape,
  PizzaToppingType,
  ScoopFlavor,
  SmoothieFruit,
  StrawStyle,
  SundaeContainer,
  SyrupFlavor,
} from '../types/game';

interface IconProps {
  className?: string;
}

export const ChefHatIcon: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <path
      d="M16 34C10 34 6 29 6 23C6 17 11 12 17 12C19 7 25 4 32 4C39 4 45 7 47 12C53 12 58 17 58 23C58 29 54 34 48 34V47C48 49.2 46.2 51 44 51H20C17.8 51 16 49.2 16 47V34Z"
      fill="#FFFFFF"
      stroke="#4A2C1D"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <rect x="16" y="42" width="32" height="9" rx="2" fill="#FFE082" stroke="#4A2C1D" strokeWidth="3.5" />
    <path d="M25 26V36M32 24V36M39 26V36" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const RollingPinIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <path d="M10 50L18 42M46 14L54 6" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
    <rect
      x="15"
      y="24"
      width="36"
      height="16"
      rx="7"
      transform="rotate(-45 33 32)"
      fill="#F3C77E"
      stroke="#4A2C1D"
      strokeWidth="3.5"
    />
    <path d="M24 35L35 24" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const PizzaShapeIcon: React.FC<{ shape: PizzaShape; className?: string }> = ({
  shape,
  className = 'w-12 h-12',
}) => {
  switch (shape) {
    case 'round':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="32" r="22" fill="#F3C77E" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="15" fill="#FFF3D1" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M32 52C32 52 10 38 10 23C10 15 16 10 23 10C27.5 10 30.5 12.5 32 15C33.5 12.5 36.5 10 41 10C48 10 54 15 54 23C54 38 32 52 32 52Z"
            fill="#F3C77E"
            stroke="#4A2C1D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 45C32 45 16 34 16 23C16 18 19.5 15 23.5 15C27 15 30 17.5 32 20.5C34 17.5 37 15 40.5 15C44.5 15 48 18 48 23C48 34 32 45 32 45Z"
            fill="#FFF3D1"
          />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M32 8L39 22L54 24L43 35L46 51L32 43L18 51L21 35L10 24L25 22L32 8Z"
            fill="#F3C77E"
            stroke="#4A2C1D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 15L36.5 24.5L47 26L39.5 33.5L41.5 44L32 38.8L22.5 44L24.5 33.5L17 26L27.5 24.5L32 15Z"
            fill="#FFF3D1"
          />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="17" cy="18" r="8" fill="#F3C77E" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="47" cy="18" r="8" fill="#F3C77E" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="32" cy="36" r="20" fill="#F3C77E" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="32" cy="36" r="14" fill="#FFF3D1" />
        </svg>
      );
  }
};

export const PizzaSauceIcon: React.FC<{ sauce: PizzaSauceType; className?: string }> = ({
  sauce,
  className = 'w-12 h-12',
}) => {
  const palette =
    sauce === 'tomato'
      ? { bowl: '#B91C1C', top: '#EF4444', hi: '#FFFFFF', dot: '#991B1B' }
      : sauce === 'pesto'
      ? { bowl: '#047857', top: '#10B981', hi: '#FFFFFF', dot: '#065F46' }
      : { bowl: '#CA8A04', top: '#FACC15', hi: '#FFFFFF', dot: '#92400E' };

  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <ellipse cx="32" cy="43" rx="22" ry="13" fill={palette.bowl} stroke="#451A03" strokeWidth="3.2" />
      <ellipse cx="32" cy="39" rx="22" ry="13" fill={palette.top} stroke="#451A03" strokeWidth="3.2" />
      <ellipse cx="32" cy="36" rx="17" ry="9" fill={palette.top} />
      <path d="M19 34C23 30 29 29 35 30" stroke={palette.hi} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <path
        d="M34 35L47 14C48.5 11.5 52 12.5 51.5 15.5L46 37"
        fill="#F8FAFC"
        stroke="#451A03"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="42" r="2.5" fill={palette.dot} />
      <circle cx="38" cy="44" r="2" fill={palette.dot} />
    </svg>
  );
};

export const TomatoSauceIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <PizzaSauceIcon sauce="tomato" className={className} />
);

export const ShreddedCheeseIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    {/* Puffy 3D mozzarella & cheddar shreds */}
    <ellipse cx="26" cy="34" rx="13" ry="9" fill="#CA8A04" />
    <ellipse cx="26" cy="31" rx="13" ry="9" fill="#FEF9C3" stroke="#92400E" strokeWidth="2.8" />
    <ellipse cx="22" cy="28" rx="5" ry="2.2" fill="#FFFFFF" />
    <ellipse cx="41" cy="39" rx="12" ry="8" fill="#CA8A04" />
    <ellipse cx="41" cy="36" rx="12" ry="8" fill="#FDE047" stroke="#92400E" strokeWidth="2.8" />
    <ellipse cx="37" cy="33" rx="4.5" ry="2" fill="#FFFFFF" />
    <ellipse cx="33" cy="23" rx="10" ry="7" fill="#FEF08A" stroke="#92400E" strokeWidth="2.8" />
    <ellipse cx="30" cy="20" rx="4" ry="1.8" fill="#FFFFFF" />
  </svg>
);

export const PizzaToppingIcon: React.FC<{ type: PizzaToppingType; className?: string }> = ({
  type,
  className = 'w-12 h-12',
}) => {
  switch (type) {
    case 'pepperoni':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="36" r="22" fill="#7F1D1D" stroke="#450A0A" strokeWidth="3.2" />
          <circle cx="32" cy="31" r="22" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.2" />
          <circle cx="32" cy="31" r="17" fill="#EF4444" />
          <path d="M18 22C22 16 30 14 37 16" stroke="#FCA5A5" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="25" r="3.4" fill="#FECACA" />
          <circle cx="39" cy="24" r="2.8" fill="#FECACA" />
          <circle cx="26" cy="39" r="2.8" fill="#FECACA" />
          <circle cx="38" cy="37" r="3.6" fill="#FECACA" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M25 32H39V49C39 51.8 36.8 54 34 54H30C27.2 54 25 51.8 25 49V32Z"
            fill="#FFFBEB"
            stroke="#78350F"
            strokeWidth="3.4"
          />
          <path
            d="M11 35C11 22 20 13 32 13C44 13 53 22 53 35C53 37.5 51 39 48 39H16C13 39 11 37.5 11 35Z"
            fill="#92400E"
          />
          <path
            d="M11 31C11 18 20 10 32 10C44 10 53 18 53 31C53 33.5 51 35 48 35H16C13 35 11 33.5 11 31Z"
            fill="#D97706"
            stroke="#78350F"
            strokeWidth="3.4"
          />
          <path d="M20 20C24 15 31 14 37 15" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'olive':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="36" r="20" fill="#020617" />
          <circle cx="32" cy="31" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="3.4" />
          <circle cx="32" cy="31" r="9" fill="#FEF9C3" stroke="#0F172A" strokeWidth="3" />
          <circle cx="21" cy="21" r="3.2" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );
    case 'pineapple':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M18 26C24 18 40 18 46 26L52 44C44 52 20 52 12 44L18 26Z"
            fill="#CA8A04"
            stroke="#713F12"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M18 21C24 13 40 13 46 21L52 38C44 46 20 46 12 38L18 21Z"
            fill="#FDE047"
            stroke="#854D0E"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M22 26L38 36M42 26L26 36" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
          <path d="M23 20H37" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
        </svg>
      );
    case 'pepper':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M16 41C16 27 26 19 38 21C47 23 52 32 48 42C44 50 33 53 24 49"
            stroke="#15803D"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M16 36C16 22 26 14 38 16C47 18 52 27 48 37C44 45 33 48 24 44"
            stroke="#22C55E"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path d="M22 21C28 16 36 16 41 19" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="36" r="21" fill="#991B1B" />
          <circle cx="32" cy="31" r="21" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.2" />
          <circle cx="32" cy="31" r="15" fill="#F87171" />
          <path d="M19 22C23 17 30 16 36 17" stroke="#FECACA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="25" cy="26" r="3" fill="#FEF08A" />
          <circle cx="39" cy="26" r="3" fill="#FEF08A" />
          <circle cx="25" cy="37" r="3" fill="#FEF08A" />
          <circle cx="39" cy="37" r="3" fill="#FEF08A" />
        </svg>
      );
    case 'basil':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M16 51C14 33 28 17 48 19C50 37 36 53 16 51Z" fill="#065F46" />
          <path
            d="M16 47C14 29 28 13 48 15C50 33 36 49 16 47Z"
            fill="#10B981"
            stroke="#065F46"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M16 47L44 19" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cheese':
      return <ShreddedCheeseIcon className={className} />;
  }
};

export const CakeFlavorIcon: React.FC<{ flavor: CakeFlavor; className?: string }> = ({
  flavor,
  className = 'w-12 h-12',
}) => {
  const fill =
    flavor === 'vanilla' ? '#FDE68A' : flavor === 'chocolate' ? '#7B4B31' : '#FDA4AF';
  const top =
    flavor === 'vanilla' ? '#FEF3C7' : flavor === 'chocolate' ? '#9C6644' : '#FECDD3';
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <rect x="12" y="24" width="40" height="24" rx="6" fill={fill} stroke="#4A2C1D" strokeWidth="3.5" />
      <ellipse cx="32" cy="24" rx="20" ry="8" fill={top} stroke="#4A2C1D" strokeWidth="3.5" />
      <circle cx="24" cy="37" r="2" fill="#4A2C1D" opacity="0.25" />
      <circle cx="38" cy="40" r="2.2" fill="#4A2C1D" opacity="0.25" />
    </svg>
  );
};

export const FrostingIcon: React.FC<{ color: FrostingColor; className?: string }> = ({
  color,
  className = 'w-12 h-12',
}) => {
  const main = color === 'pink' ? '#FF70A6' : color === 'chocolate' ? '#6D3D22' : '#FFFDF7';
  const highlight = color === 'pink' ? '#FFB3D1' : color === 'chocolate' ? '#8D5534' : '#FEF3C7';
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path
        d="M14 42C14 34 19 29 24 27C23 21 28 16 33 14C34 10 38 9 39 13C43 17 44 22 42 27C47 29 50 35 50 42C50 47 45 50 32 50C19 50 14 47 14 42Z"
        fill={main}
        stroke="#4A2C1D"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M24 38C28 35 36 35 41 38" stroke={highlight} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M27 28C30 26 34 26 37 28" stroke={highlight} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export const CakeDecorIcon: React.FC<{ type: CakeDecorType; className?: string }> = ({
  type,
  className = 'w-12 h-12',
}) => {
  switch (type) {
    case 'strawberry':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M32 54C21 54 14 38 16 26C17 20 24 18 32 18C40 18 47 20 48 26C50 38 43 54 32 54Z"
            fill="#F43F5E"
            stroke="#4A2C1D"
            strokeWidth="3.5"
          />
          <path d="M22 18L28 11L32 17L37 11L42 18L36 22H28L22 18Z" fill="#22C55E" stroke="#4A2C1D" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="25" cy="30" r="1.8" fill="#FEF08A" />
          <circle cx="35" cy="29" r="1.8" fill="#FEF08A" />
          <circle cx="30" cy="38" r="1.8" fill="#FEF08A" />
          <circle cx="39" cy="39" r="1.8" fill="#FEF08A" />
          <circle cx="26" cy="44" r="1.8" fill="#FEF08A" />
        </svg>
      );
    case 'sprinkles':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="14" y="20" width="16" height="6" rx="3" transform="rotate(-25 14 20)" fill="#FF5252" stroke="#4A2C1D" strokeWidth="2.5" />
          <rect x="34" y="16" width="16" height="6" rx="3" transform="rotate(28 34 16)" fill="#FACC15" stroke="#4A2C1D" strokeWidth="2.5" />
          <rect x="24" y="32" width="16" height="6" rx="3" transform="rotate(10 24 32)" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="2.5" />
          <rect x="12" y="40" width="16" height="6" rx="3" transform="rotate(25 12 40)" fill="#4ADE80" stroke="#4A2C1D" strokeWidth="2.5" />
          <rect x="36" y="42" width="16" height="6" rx="3" transform="rotate(-20 36 42)" fill="#E879F9" stroke="#4A2C1D" strokeWidth="2.5" />
        </svg>
      );
    case 'candle':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="25" y="25" width="14" height="30" rx="4" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="3.5" />
          <path d="M26 33L38 29M26 42L38 38M26 51L38 47" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M32 8C32 8 39 14 39 19C39 22.8 35.8 25 32 25C28.2 25 25 22.8 25 19C25 14 32 8 32 8Z"
            fill="#FBBF24"
            stroke="#4A2C1D"
            strokeWidth="2.8"
          />
          <circle cx="32" cy="19" r="3" fill="#FEF08A" />
        </svg>
      );
    case 'cherry':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M32 30C32 21 36 13 44 10" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="44" cy="12" rx="7" ry="4" transform="rotate(-20 44 12)" fill="#4ADE80" stroke="#4A2C1D" strokeWidth="2.8" />
          <circle cx="32" cy="40" r="14" fill="#E11D48" stroke="#4A2C1D" strokeWidth="3.5" />
          <ellipse cx="26" cy="34" rx="4" ry="2.5" transform="rotate(-35 26 34)" fill="#FDA4AF" />
        </svg>
      );
  }
};

export const SundaeContainerIcon: React.FC<{ container: SundaeContainer; className?: string }> = ({
  container,
  className = 'w-12 h-12',
}) => {
  if (container === 'cone') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none">
        <path d="M16 20H48L32 56L16 20Z" fill="#EAB308" stroke="#4A2C1D" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M22 28L38 38M42 28L26 38M27 42L35 47" stroke="#A16207" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="14" y="16" width="36" height="8" rx="4" fill="#FACC15" stroke="#4A2C1D" strokeWidth="3.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path d="M12 24H52C52 38 43 46 32 46C21 46 12 38 12 24Z" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="3.5" />
      <path d="M24 46L20 54H44L40 46" fill="#0284C7" stroke="#4A2C1D" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M18 24C21 35 26 42 32 42C38 42 43 35 46 24" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
};

export const ScoopIcon: React.FC<{ flavor: ScoopFlavor; className?: string }> = ({
  flavor,
  className = 'w-12 h-12',
}) => {
  const colors = {
    strawberry: { bg: '#FF85A1', hi: '#FFC2D1', dots: '#F43F5E' },
    chocolate: { bg: '#7F4F24', hi: '#B08968', dots: '#582F0E' },
    mint: { bg: '#6EE7B7', hi: '#D1FAE5', dots: '#3E2723' },
    vanilla: { bg: '#FFFBEB', hi: '#FFFFFF', dots: '#D97706' },
  }[flavor];
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path
        d="M14 40C14 26 22 16 32 16C42 16 50 26 50 40C50 44 47 47 43 47C41 47 39 45 36 45C33 45 31 47 28 47C25 47 23 45 20 45C17 45 14 44 14 40Z"
        fill={colors.bg}
        stroke="#4A2C1D"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M21 29C22 24 26 21 31 20" stroke={colors.hi} strokeWidth="4" strokeLinecap="round" />
      <circle cx="38" cy="28" r="2.2" fill={colors.dots} />
      <circle cx="27" cy="36" r="2" fill={colors.dots} />
      <circle cx="40" cy="38" r="2.4" fill={colors.dots} />
    </svg>
  );
};

export const SyrupIcon: React.FC<{ flavor: SyrupFlavor; className?: string }> = ({
  flavor,
  className = 'w-12 h-12',
}) => {
  const fill = flavor === 'chocolate' ? '#5C3317' : '#F59E0B';
  const bottle = flavor === 'chocolate' ? '#8D5524' : '#FBBF24';
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path d="M27 10H37L39 18H25L27 10Z" fill={fill} stroke="#4A2C1D" strokeWidth="3.2" strokeLinejoin="round" />
      <rect x="20" y="18" width="24" height="36" rx="8" fill={bottle} stroke="#4A2C1D" strokeWidth="3.5" />
      <circle cx="32" cy="36" r="6" fill="#FFF8EC" stroke="#4A2C1D" strokeWidth="2.5" />
      <path d="M32 32C32 32 35 35 35 37.5C35 39 33.6 40 32 40C30.4 40 29 39 29 37.5C29 35 32 32 32 32Z" fill={fill} />
    </svg>
  );
};

export const WhippedCreamIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <path
      d="M15 44C15 37 20 33 25 32C24 26 28 22 32 20C32 14 37 11 38 16C42 20 43 26 40 32C45 33 49 38 49 44C49 49 43 52 32 52C21 52 15 49 15 44Z"
      fill="#FFFFFF"
      stroke="#4A2C1D"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path d="M23 42C28 40 36 40 41 42" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const SmoothieFruitIcon: React.FC<{ type: SmoothieFruit; className?: string }> = ({
  type,
  className = 'w-12 h-12',
}) => {
  switch (type) {
    case 'banana':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M16 42C24 49 44 45 50 22C51 18 47 14 44 17C38 30 28 36 16 35C13 35 12 39 16 42Z"
            fill="#FDE047"
            stroke="#4A2C1D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="17" r="2.5" fill="#78350F" />
        </svg>
      );
    case 'strawberry':
      return <CakeDecorIcon type="strawberry" className={className} />;
    case 'blueberry':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="26" cy="36" r="14" fill="#3B82F6" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="41" cy="28" r="12" fill="#2563EB" stroke="#4A2C1D" strokeWidth="3.5" />
          <path d="M23 26L26 23L29 26" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="21" cy="33" rx="3" ry="2" transform="rotate(-30 21 33)" fill="#93C5FD" />
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M22 18C34 12 50 18 50 32C50 45 36 52 24 48C14 45 12 24 22 18Z"
            fill="#FB923C"
            stroke="#4A2C1D"
            strokeWidth="3.5"
          />
          <ellipse cx="32" cy="28" rx="9" ry="5" transform="rotate(-20 32 28)" fill="#FDE047" opacity="0.65" />
          <ellipse cx="44" cy="16" rx="6" ry="3.5" transform="rotate(-25 44 16)" fill="#4ADE80" stroke="#4A2C1D" strokeWidth="2.8" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M20 22L24 12H40L44 22V52H20V22Z" fill="#FFFFFF" stroke="#4A2C1D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="20" y="30" width="24" height="14" fill="#BAE6FD" stroke="#4A2C1D" strokeWidth="2.8" />
          <path d="M24 12L32 18L40 12" stroke="#4A2C1D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const StrawIcon: React.FC<{ style: StrawStyle; className?: string }> = ({
  style,
  className = 'w-12 h-12',
}) => {
  const stripe = style === 'red' ? '#EF4444' : style === 'mint' ? '#10B981' : '#A855F7';
  const stripe2 = style === 'rainbow' ? '#F59E0B' : stripe;
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <path
        d="M22 52L34 18L48 14"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 52L34 18L48 14"
        stroke={stripe}
        strokeWidth="7"
        strokeDasharray="6 7"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path d="M25 44L29 33" stroke={stripe2} strokeWidth="7" />
      <path
        d="M22 52L34 18L48 14"
        stroke="#4A2C1D"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
    </svg>
  );
};

export const OvenButtonIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <rect x="10" y="12" width="44" height="42" rx="8" fill="#FFFFFF" stroke="#14532D" strokeWidth="4" />
    <rect x="17" y="25" width="30" height="21" rx="4" fill="#FEF08A" stroke="#14532D" strokeWidth="3.5" />
    <circle cx="22" cy="18" r="2.5" fill="#14532D" />
    <circle cx="32" cy="18" r="2.5" fill="#14532D" />
    <circle cx="42" cy="18" r="2.5" fill="#14532D" />
    <path d="M25 36C28 32 36 32 39 36" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const BlendButtonIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <path d="M18 14H46L42 40H22L18 14Z" fill="#FFFFFF" stroke="#4A2C1D" strokeWidth="3.5" strokeLinejoin="round" />
    <rect x="20" y="40" width="24" height="14" rx="5" fill="#F43F5E" stroke="#4A2C1D" strokeWidth="3.5" />
    <path d="M24 27C28 23 36 31 40 27" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
    <circle cx="32" cy="47" r="3" fill="#FEF08A" />
  </svg>
);
