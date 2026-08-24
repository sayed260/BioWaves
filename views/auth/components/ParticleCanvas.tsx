'use client';

import Box from '@mui/material/Box';
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface ParticleCanvasProps {
  particleCount?: number;
  className?: string;
}

export default function ParticleCanvas({
  particleCount: customCount,
  className = 'tsparticles-canvas-el',
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const parent = canvas.parentElement;

    let width = (canvas.width = parent ? parent.clientWidth : window.innerWidth);
    let height = (canvas.height = parent ? parent.clientHeight : window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const currentParent = canvas.parentElement;
      width = canvas.width = currentParent ? currentParent.clientWidth : window.innerWidth;
      height = canvas.height = currentParent ? currentParent.clientHeight : window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse coordinates relative to canvas
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 170,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Generate particles
    const calculatedCount = customCount || Math.max(50, Math.min(Math.floor((width * height) / 13000), 120));
    const particles: Particle[] = [];

    for (let i = 0; i < calculatedCount; i++) {
      const radius = Math.random() * 2.2 + 1.2;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius,
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundary
        if (p.x < 0 || p.x > width) p.vx = -p.vx;
        if (p.y < 0 || p.y > height) p.vy = -p.vy;

        // Mouse interaction (repel & connect lines)
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && mouse.x > 0 && mouse.y > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const maxDistance = 3.5;
          p.x -= (dx / dist) * force * maxDistance;
          p.y -= (dy / dist) * force * maxDistance;

          // Draw line to mouse
          ctx.beginPath();
          ctx.strokeStyle = `rgba(180, 215, 255, ${0.4 * (1 - dist / mouse.radius)})`;
          ctx.lineWidth = 0.9;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(215, 235, 255, 0.85)';
        ctx.shadowBlur = 4;
        ctx.shadowColor = 'rgba(140, 195, 255, 0.5)';
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw lines between neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y);
          const maxDist = 130;

          if (dist2 < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(140, 185, 230, ${0.26 * (1 - dist2 / maxDist)})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [customCount]);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      className={className}
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
