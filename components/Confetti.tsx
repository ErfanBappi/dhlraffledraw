import React, { useEffect, useRef } from 'react';

const Confetti: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // DHL & Festive Palette
    const colors = [
        '#d71635', // DHL Red
        '#ffcb05', // DHL Yellow
        '#FFD700', // Gold
        '#C8102E', // Deep Red
        '#FFFFFF', // White
        '#FDB931', // Light Gold
    ];
    
    interface Particle {
      x: number;
      y: number;
      w: number;
      h: number;
      vx: number;
      vy: number;
      rotation: number;
      rotationSpeed: number;
      color: string;
      shape: 'rect' | 'circle';
    }

    const particles: Particle[] = [];
    const particleCount = 200; // Standard count

    const createParticle = (): Particle => {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 5 + 5,
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: Math.random() > 0.6 ? 'rect' : 'circle',
        };
    };

    // Initialize rain particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();

        // Respawn logic (Continuous rain)
        if (p.y > canvas.height + 50) {
           p.y = -50;
           p.x = Math.random() * canvas.width;
           p.vy = Math.random() * 5 + 2;
           p.vx = (Math.random() - 0.5) * 2;
        }
      });
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', resizeCanvas);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100]"
    />
  );
};

export default Confetti;