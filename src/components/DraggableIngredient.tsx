import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { sound } from '../utils/sound';

interface DraggableIngredientProps {
  ariaLabel: string;
  onTap: () => void;
  /** Called if dragged & released over dropTargetRef; receives normalized (-1..1) coordinates and raw client coordinates */
  onDropOnTarget?: (normX: number, normY: number, clientX: number, clientY: number) => void;
  dropTargetRef?: React.RefObject<HTMLDivElement | null>;
  active?: boolean;
  highlightPulse?: boolean;
  bgClass?: string;
  children: React.ReactNode;
}

export const DraggableIngredient: React.FC<DraggableIngredientProps> = ({
  ariaLabel,
  onTap,
  onDropOnTarget,
  dropTargetRef,
  active = false,
  highlightPulse = false,
  bgClass = 'bg-white',
  children,
}) => {
  const [dragging, setDragging] = useState<{ x: number; y: number } | null>(null);
  const startPos = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    sound.unlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    startPos.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!startPos.current) return;
    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;
    if (!startPos.current.moved && Math.hypot(dx, dy) > 10) {
      startPos.current.moved = true;
    }
    if (startPos.current.moved) {
      setDragging({ x: e.clientX, y: e.clientY });
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!startPos.current) return;
    const wasMoved = startPos.current.moved;
    startPos.current = null;
    setDragging(null);

    if (!wasMoved) {
      onTap();
      return;
    }

    if (dropTargetRef?.current && onDropOnTarget) {
      const rect = dropTargetRef.current.getBoundingClientRect();
      // Generous toddler hitbox around the food plate
      const pad = 28;
      if (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      ) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const normX = Math.max(-0.85, Math.min(0.85, (e.clientX - cx) / (rect.width / 2)));
        const normY = Math.max(-0.85, Math.min(0.85, (e.clientY - cy) / (rect.height / 2)));
        onDropOnTarget(normX, normY, e.clientX, e.clientY);
        return;
      }
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={() => {
          startPos.current = null;
          setDragging(null);
        }}
        className={`relative flex items-center justify-center rounded-3xl border-4 transition-transform duration-150 active:scale-90 touch-none select-none min-w-[68px] min-h-[68px] sm:min-w-[78px] sm:min-h-[78px] p-2 shadow-[0_5px_0_rgba(74,44,29,0.22)] ${bgClass} ${
          active
            ? 'border-amber-400 ring-4 ring-amber-300/60 scale-105'
            : 'border-[#4A2C1D]'
        } ${highlightPulse ? 'animate-pulse-glow' : ''}`}
      >
        <div className="pointer-events-none flex items-center justify-center">{children}</div>
      </button>

      {dragging &&
        createPortal(
          <div
            className="fixed z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 scale-125 drop-shadow-xl"
            style={{ left: dragging.x, top: dragging.y }}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
};
