'use client';

import React, { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
}

export interface ConfettiRef {
  trigger: () => void;
}

const COLORS = [
  '#d946ef', // neon pink
  '#06b6d4', // neon cyan
  '#a855f7', // violet
  '#f59e0b', // amber
  '#10b981', // emerald
  '#ef4444'  // red
];

// eslint-disable-next-line react/display-name
export const Confetti = forwardRef<ConfettiRef>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [active, setActive] = useState(false);

  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setActive(true);
    
    // Add 100 new particles
    for (let i = 0; i < 150; i++) {
      particlesRef.current.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 50,
        y: canvas.height / 2 + (Math.random() - 0.5) * 50,
        size: Math.random() * 8 + 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        speedX: (Math.random() - 0.5) * 15,
        speedY: (Math.random() - 0.7) * 20 - 5, // shoot upwards
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
  };

  useImperativeHandle(ref, () => ({
    trigger: triggerConfetti
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    let animationFrameId: number;

    const update = () => {
      if (particlesRef.current.length === 0) {
        if (active) {
          setActive(false);
        }
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, index) => {
        // Apply gravity
        p.speedY += 0.35;
        // Apply air resistance
        p.speedX *= 0.99;
        
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Draw particle (rectangle or circle)
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        
        if (index % 2 === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();

        // Remove if offscreen
        if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
          particlesRef.current.splice(index, 1);
        }
      });
    };

    const renderLoop = () => {
      update();
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
        display: active ? 'block' : 'none'
      }}
    />
  );
});
