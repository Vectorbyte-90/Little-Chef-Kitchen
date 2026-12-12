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
  bgClass = 'bg-gradient-to-b from-white to-amber-100',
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
      const pad = 34;
      if (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      ) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const normX = Math.max(-0.88, Math.min(0.88, (e.clientX - cx) / (rect.width / 2)));
        const normY = Math.max(-0.88, Math.min(0.88, (e.clientY - cy) / (rect.height / 2)));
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
        className={`relative overflow-hidden flex items-center justify-center rounded-2xl sm:rounded-3xl border-4 border-[#451A03] transition-all duration-100 touch-none select-none min-w-[54px] min-h-[58px] sm:min-w-[76px] sm:min-h-[76px] p-1.5 sm:p-2 shadow-[0_7px_0_#78350F,0_10px_14px_rgba(69,26,3,0.28)] active:translate-y-[5px] active:shadow-[0_2px_0_#78350F] ${bgClass} ${
          active
            ? 'ring-4 ring-yellow-300 border-amber-500 scale-105'
            : ''
        } ${highlightPulse ? 'animate-pulse-glow' : ''}`}
      >
        {/* Glossy 3D Arcade Button Top Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-2 right-2 h-2.5 rounded-full bg-white/75"
        />
        <div className="pointer-events-none relative z-10 flex items-center justify-center drop-shadow-sm">
          {children}
        </div>
      </button>

      {dragging &&
        createPortal(
          <div
            className="fixed z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 scale-135 drop-shadow-2xl"
            style={{ left: dragging.x, top: dragging.y }}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
};
