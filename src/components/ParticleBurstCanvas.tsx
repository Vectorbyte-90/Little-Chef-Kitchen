import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ParticleBurstHandle {
  burst: (normX: number, normY: number, kind?: 'topping' | 'flour' | 'cheese') => void;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rotation: number;
  vRot: number;
  kind: 'star' | 'puff';
}

export const ParticleBurstCanvas = forwardRef<ParticleBurstHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<BurstParticle[]>([]);

  useImperativeHandle(ref, () => ({
    burst(normX: number, normY: number, kind = 'topping') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const cx = canvas.width * (0.5 + (normX * 82) / 300);
      const cy = canvas.height * (0.493 + (normY * 82) / 300);

      const count = kind === 'flour' ? 14 : 12;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 2.2 + Math.random() * 4.5;
        const isStar = kind === 'flour' ? i % 4 === 0 : i % 2 === 0;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: isStar ? 7 + Math.random() * 6 : 8 + Math.random() * 9,
          color: isStar
            ? i % 4 === 0
              ? '#FDE047'
              : '#F59E0B'
            : '#FFFBEB',
          alpha: 1,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          kind: isStar ? 'star' : 'puff',
        });
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.kind === 'star' ? 0.18 : 0.05;
        p.vx *= 0.96;
        p.rotation += p.vRot;
        p.alpha -= p.kind === 'star' ? 0.024 : 0.03;

        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'puff') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * (1.2 - p.alpha * 0.3), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#92400E';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let j = 0; j < 5; j++) {
            const a = (j * Math.PI * 2) / 5 - Math.PI / 2;
            const r = p.size;
            const a2 = a + Math.PI / 5;
            const r2 = p.size * 0.44;
            if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-30 w-full h-full"
      aria-hidden="true"
    />
  );
});

ParticleBurstCanvas.displayName = 'ParticleBurstCanvas';
