import { useEffect, useRef } from "react";

export default function OptimizedSpiralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    window.addEventListener("resize", resize);
    resize();

    const render = () => {
      time += 0.001;

      const rect = canvas.getBoundingClientRect();

      ctx.clearRect(0, 0, rect.width, rect.height);

      /* =====================================
         FULL SCREEN DOT GRID
      ===================================== */

      ctx.fillStyle = document.documentElement.classList.contains("dark")
        ? "rgba(139,92,246,0.2)"
        : "rgba(139,92,246,0.2)";

      const dotSpacing = 20;

      for (let y = dotSpacing / 2; y < rect.height; y += dotSpacing) {
        for (let x = dotSpacing / 2; x < rect.width; x += dotSpacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* =====================================
         RIBBON
      ===================================== */

      const COLS = 41;
      const ROWS = 41;

      for (let i = 0; i < COLS * ROWS; i++) {
        const col = i % COLS;
        const row = Math.floor(i / COLS);

        const x = col / (COLS - 1);
        const y = row / (ROWS - 1);

        const ribbonCenter = 1.3 - x + Math.sin(x * Math.PI * 2) * 0.15;

        const distance = Math.abs(y - ribbonCenter);

        const distanceFromCenter = Math.abs(x - 0.5) * 2;

        const flareCurve = Math.pow(distanceFromCenter, 2);

        const width = 0.1 + flareCurve * 0.7;

        const baseIntensity = Math.max(0, 1 - distance / width);

        if (baseIntensity <= 0) continue;

        const twistPhase = x * 35 + y * 25;

        const twistShadow = Math.sin(twistPhase);

        const intensity = baseIntensity * (0.65 + 0.35 * twistShadow);

        const z = Math.cos(twistPhase) * 180 * baseIntensity;

        const cos = Math.cos(time);
        const sin = Math.sin(time);

        const px = (x - 0.5) * rect.width;

        const py = (y - 0.5) * rect.height;

        const pz = z;

        const rx = px * cos - pz * sin;

        const rz = px * sin + pz * cos;

        const fov = 800;

        const scale = fov / (fov - rz);

        const screenX = rect.width / 2 + rx * scale;

        const screenY = rect.height / 2 + py * scale;

        /* FIXED HERE */

        const size = Math.min(6, (1 + intensity * 5) * scale);

        const opacity = Math.min(
          0.85,
          (0.15 + intensity * 0.5) * Math.max(0.2, scale),
        );

        ctx.beginPath();

        ctx.arc(screenX, screenY, size / 2, 0, Math.PI * 2);

        ctx.fillStyle =
          intensity > 0.8
            ? `rgba(124,58,237,${opacity})`
            : `rgba(139,92,246,${opacity})`;

        ctx.fill();

        if (intensity > 0.35) {
          ctx.shadowBlur = 6 + intensity * 12;

          ctx.shadowColor = "rgba(139,92,246,0.35)";

          ctx.fill();

          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);

      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-[#fafafa] dark:bg-[#09090b] pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
