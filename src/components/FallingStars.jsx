import { useEffect, useRef } from "react";

/**
 * Subtle falling stars canvas overlay rendered in dark mode,
 * inspired by the gentle starry night background on CCC AKGEC.
 */
export default function FallingStars({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isDark) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Gentle falling stars
    const starCount = Math.min(70, Math.floor((width * height) / 22000));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.3 + 0.5,
      speedY: Math.random() * 0.45 + 0.18,
      speedX: (Math.random() - 0.5) * 0.08,
      opacity: Math.random() * 0.45 + 0.15,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    // Occasional faint shooting star streaks
    const meteors = [];
    let lastMeteorTime = 0;

    const spawnMeteor = () => {
      meteors.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        length: Math.random() * 55 + 45,
        speed: Math.random() * 4 + 4.5,
        opacity: 0.55,
      });
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.y += star.speedY;
          star.x += star.speedX;
          star.twinklePhase += star.twinkleSpeed;

          if (star.y > height + 4) {
            star.y = -4;
            star.x = Math.random() * width;
          }
          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
        }

        const twinkle = 0.7 + 0.3 * Math.sin(star.twinklePhase);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
        ctx.fill();
      }

      // Spawn a subtle meteor every ~4.5 seconds
      if (!prefersReducedMotion && time - lastMeteorTime > 4500) {
        lastMeteorTime = time;
        if (meteors.length < 2) spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const dx = -m.speed * 0.85;
        const dy = m.speed;

        const grad = ctx.createLinearGradient(
          m.x,
          m.y,
          m.x + m.length * 0.65,
          m.y - m.length * 0.75
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.opacity})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + m.length * 0.65, m.y - m.length * 0.75);
        ctx.stroke();

        m.x += dx;
        m.y += dy;
        m.opacity -= 0.008;

        if (m.opacity <= 0 || m.y > height + 80) {
          meteors.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  if (!isDark) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
