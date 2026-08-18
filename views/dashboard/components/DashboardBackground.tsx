'use client';

import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface DashboardBackgroundProps {
  particleCount?: number;
}

export default function DashboardBackground({ particleCount = 60 }: DashboardBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return undefined;
    }

    let animationFrame = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) {
        return;
      }

      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      const styles = getComputedStyle(canvas);
      const particleColor =
        styles.getPropertyValue('--dashboard-particle').trim() || '#4A6FA5';
      const lineColor =
        styles.getPropertyValue('--dashboard-particle-line').trim() || '#2E4A73';

      context.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= canvas.width) {
          particle.vx *= -1;
        }
        if (particle.y <= 0 || particle.y >= canvas.height) {
          particle.vy *= -1;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
        context.fillStyle = particleColor;
        context.fill();

        for (let j = index + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 120) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = lineColor;
            context.globalAlpha = 1 - distance / 120;
            context.lineWidth = 1;
            context.stroke();
            context.globalAlpha = 1;
          }
        }
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, [particleCount]);

  return (
    <Box
      sx={(theme) => ({
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: theme.palette.dashboard.background,
        '--dashboard-particle': theme.palette.dashboard.particle,
        '--dashboard-particle-line': theme.palette.dashboard.particleLine,
      })}
    >
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </Box>
  );
}
