import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

export default function StarCanvas({ count = 200 }) {
  const canvasRef = useRef(null);
  const starsRef  = useRef([]);
  const animRef   = useRef(null);
  const { dark }  = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    starsRef.current = Array.from({ length: count }, () => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      r:       Math.random() * 1.6 + 0.2,
      speed:   Math.random() * 0.12 + 0.02,
      opacity: Math.random() * 0.7 + 0.3,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let shooting  = null;
    let shootWait = Math.floor(Math.random() * 120) + 100;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // stars
      starsRef.current.forEach((s) => {
        s.twinkle += 0.012;
        const op = s.opacity * (0.6 + 0.4 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(180, 215, 255, ${op})`
          : `rgba(30, 60, 160, ${op * 0.55})`;
        ctx.fill();
      });

      // shooting star
      shootWait--;
      if (shootWait <= 0 && !shooting) {
        shooting = {
          x:       Math.random() * W * 0.6,
          y:       Math.random() * H * 0.35,
          vx:      5 + Math.random() * 4,
          vy:      2.5 + Math.random() * 2,
          life:    55,
          maxLife: 55,
        };
        shootWait = Math.floor(Math.random() * 200) + 180;
      }

      if (shooting) {
        const prog = 1 - shooting.life / shooting.maxLife;
        const tailX = shooting.x - 50 * prog;
        const tailY = shooting.y - 25 * prog;
        const grad  = ctx.createLinearGradient(tailX, tailY, shooting.x, shooting.y);
        grad.addColorStop(0, "rgba(120, 200, 255, 0)");
        grad.addColorStop(1, `rgba(160, 230, 255, ${(shooting.life / shooting.maxLife) * 0.85})`);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(shooting.x, shooting.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.5;
        ctx.stroke();
        shooting.x += shooting.vx;
        shooting.y += shooting.vy;
        shooting.life--;
        if (shooting.life <= 0) shooting = null;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [dark, count]);

  return (
    <canvas
      ref={canvasRef}
      id="star-canvas"
      aria-hidden="true"
    />
  );
}
