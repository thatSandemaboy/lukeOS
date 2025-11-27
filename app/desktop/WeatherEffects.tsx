'use client';

import React, { useEffect, useRef } from 'react';
import { useDesktop } from './DesktopContext';

export default function WeatherEffects() {
  const { weather } = useDesktop();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (weather === 'snow' || weather === 'rain') {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles: Array<{
        x: number;
        y: number;
        speed: number;
        size: number;
      }> = [];

      const particleCount = weather === 'snow' ? 50 : 100;

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: weather === 'snow' ? Math.random() * 2 + 1 : Math.random() * 5 + 3,
          size: weather === 'snow' ? Math.random() * 4 + 2 : 2,
        });
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle) => {
          if (weather === 'snow') {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            particle.x += Math.sin(particle.y * 0.01) * 0.5;
          } else {
            ctx.strokeStyle = '#4682B4';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particle.x, particle.y + 10);
            ctx.stroke();
          }

          particle.y += particle.speed;

          if (particle.y > canvas.height) {
            particle.y = 0;
            particle.x = Math.random() * canvas.width;
          }
        });

        requestAnimationFrame(animate);
      };

      animate();

      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [weather]);

  if (weather === 'sunny') {
    return (
      <div className="weather-effects absolute inset-0 pointer-events-none">
        <div
          className="sun sun-pulse absolute top-20 right-20 w-32 h-32 rounded-full"
          style={{
            background: 'radial-gradient(circle, #FFD700 0%, #FFA500 100%)',
            boxShadow: '0 0 40px rgba(255, 215, 0, 0.6)',
          }}
        />
      </div>
    );
  }

  if (weather === 'snow' || weather === 'rain') {
    return (
      <canvas
        ref={canvasRef}
        className="weather-effects absolute inset-0 pointer-events-none"
        style={{ opacity: weather === 'snow' ? 0.8 : 0.6 }}
      />
    );
  }

  return null;
}

