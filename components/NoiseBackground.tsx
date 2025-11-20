import React, { useEffect, useRef } from 'react';

export const NoiseBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      // Ensure canvas has at least 1px dimensions to prevent IndexSizeError
      canvas.width = Math.max(1, window.innerWidth);
      canvas.height = Math.max(1, window.innerHeight);
    };

    const drawNoise = () => {
      const w = canvas.width;
      const h = canvas.height;
      
      // Extra safety check before createImageData to prevent crashes
      if (w <= 0 || h <= 0) {
         animationId = requestAnimationFrame(drawNoise);
         return;
      }

      // Create pixel buffer
      const idata = ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;

      for (let i = 0; i < len; i++) {
        if (Math.random() < 0.05) {
          // 0xff222222 is a dark grey with full opacity (assuming Little Endian ABGR)
          buffer32[i] = 0xff222222; 
        }
      }
      ctx.putImageData(idata, 0, 0);
      animationId = requestAnimationFrame(drawNoise);
    };

    window.addEventListener('resize', resize);
    resize();
    drawNoise();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full opacity-10 pointer-events-none z-0"
    />
  );
};