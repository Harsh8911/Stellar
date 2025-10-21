import { useEffect, useRef } from 'react';

export default function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Star {
      x: number;
      y: number;
      z: number;
      size: number;
      speed: number;
      opacity: number;
      twinkleSpeed: number;
      twinklePhase: number;

      constructor() {
        this.reset();
        this.z = Math.random() * 1500;
        this.twinklePhase = Math.random() * Math.PI * 2;
      }

      reset() {
        this.x = (Math.random() - 0.5) * 2000;
        this.y = (Math.random() - 0.5) * 2000;
        this.z = 1500;
        this.size = Math.random() * 2 + 0.5;
        this.speed = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
      }

      update() {
        this.z -= this.speed;
        this.twinklePhase += this.twinkleSpeed;

        if (this.z <= 0) {
          this.reset();
        }
      }

      draw(ctx: CanvasRenderingContext2D, width: number, height: number) {
        const scale = 1000 / (1000 + this.z);
        const x2d = this.x * scale + width / 2;
        const y2d = this.y * scale + height / 2;

        if (x2d < 0 || x2d > width || y2d < 0 || y2d > height) {
          this.reset();
          return;
        }

        const size = this.size * scale;
        const twinkle = Math.sin(this.twinklePhase) * 0.3 + 0.7;
        const alpha = this.opacity * twinkle * Math.min(1, (1500 - this.z) / 500);

        const gradient = ctx.createRadialGradient(x2d, y2d, 0, x2d, y2d, size * 2);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(200, 220, 255, ${alpha * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x2d, y2d, size * 2, 0, Math.PI * 2);
        ctx.fill();

        if (this.z < 500) {
          const lineLength = Math.max(0, (500 - this.z) / 50);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
          ctx.lineWidth = size * 0.5;
          ctx.beginPath();
          ctx.moveTo(x2d, y2d);
          ctx.lineTo(x2d, y2d + lineLength * scale * 20);
          ctx.stroke();
        }
      }
    }

    class Nebula {
      x: number;
      y: number;
      radius: number;
      color: string;
      opacity: number;
      pulsePhase: number;
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.radius = Math.random() * 200 + 100;
        const colors = [
          '100, 150, 255',
          '150, 100, 255',
          '255, 150, 200',
          '100, 255, 200',
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.1 + 0.05;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.005 + 0.002;
      }

      update() {
        this.pulsePhase += this.pulseSpeed;
      }

      draw(ctx: CanvasRenderingContext2D) {
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7;
        const gradient = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.radius * pulse
        );
        gradient.addColorStop(0, `rgba(${this.color}, ${this.opacity * pulse})`);
        gradient.addColorStop(0.5, `rgba(${this.color}, ${this.opacity * pulse * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const stars: Star[] = [];
    const nebulas: Nebula[] = [];

    for (let i = 0; i < 800; i++) {
      stars.push(new Star());
    }

    for (let i = 0; i < 5; i++) {
      nebulas.push(new Nebula());
    }

    let animationFrameId: number;

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 10, 20, 0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nebulas.forEach((nebula) => {
        nebula.update();
        nebula.draw(ctx);
      });

      stars.forEach((star) => {
        star.update();
        star.draw(ctx, canvas.width, canvas.height);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'radial-gradient(ellipse at center, #0a1428 0%, #050a14 100%)' }}
    />
  );
}
