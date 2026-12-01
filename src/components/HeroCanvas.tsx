import { useEffect, useRef } from 'react';
import type { Theme, Track } from '../types';

interface HeroCanvasProps {
  theme: Theme;
  track: Track;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export function HeroCanvas({ theme, track }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = Math.min(48, Math.max(22, Math.floor((width * height) / 22000)));
    const nodes: Node[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.8 + 1.4,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    canvas.parentElement?.addEventListener('mouseleave', handleMouseLeave);

    const getPalette = () => {
      if (track === 'ai') {
        return theme === 'dark'
          ? { node: 'rgba(34, 211, 238, 0.72)', line: '34, 211, 238' }
          : { node: 'rgba(8, 145, 178, 0.55)', line: '8, 145, 178' };
      }
      if (track === 'software') {
        return theme === 'dark'
          ? { node: 'rgba(99, 102, 241, 0.75)', line: '99, 102, 241' }
          : { node: 'rgba(79, 70, 229, 0.55)', line: '79, 70, 229' };
      }
      return theme === 'dark'
        ? { node: 'rgba(129, 140, 248, 0.7)', line: '56, 189, 248' }
        : { node: 'rgba(79, 70, 229, 0.48)', line: '79, 70, 229' };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { node: nodeColor, line: lineRgb } = getPalette();
      const maxDist = 135;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxM = mouse.x - n.x;
        const dyM = mouse.y - n.y;
        const distM = Math.hypot(dxM, dyM);
        if (distM < 150 && distM > 1) {
          n.x -= (dxM / distM) * 0.28;
          n.y -= (dyM / distM) * 0.28;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (theme === 'dark' ? 0.22 : 0.16);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (distM < 170) {
          const alpha = (1 - distM / 170) * 0.38;
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('mousemove', handleMouseMove);
      canvas.parentElement?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, track]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
