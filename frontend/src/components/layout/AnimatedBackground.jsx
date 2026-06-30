// import { useEffect, useRef } from "react";

// export default function OptimizedSpiralBackground() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");

//     let animationFrameId;
//     let time = 0;

//     let width = 0;
//     let height = 0;

//     let lastFrameTime = 0;

//     const gridCanvas = document.createElement("canvas");
//     const gridCtx = gridCanvas.getContext("2d");

//     const DOT_SPACING = 20;
//     const COLS = 31;
//     const ROWS = 31;

//     const resize = () => {
//       const rect = canvas.getBoundingClientRect();

//       width = rect.width;
//       height = rect.height;

//       const dpr = window.devicePixelRatio || 1;

//       canvas.width = width * dpr;
//       canvas.height = height * dpr;

//       ctx.setTransform(1, 0, 0, 1, 0, 0);
//       ctx.scale(dpr, dpr);

//       /* =========================
//          PRE-RENDER DOT GRID
//       ========================= */

//       gridCanvas.width = width;
//       gridCanvas.height = height;

//       gridCtx.clearRect(0, 0, width, height);

//       gridCtx.fillStyle = "rgba(139,92,246,0.2)";

//       for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
//         for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
//           gridCtx.beginPath();
//           gridCtx.arc(x, y, 1, 0, Math.PI * 2);
//           gridCtx.fill();
//         }
//       }
//     };

//     const render = (now = 0) => {
//       if (document.hidden) {
//         animationFrameId = requestAnimationFrame(render);
//         return;
//       }

//       if (now - lastFrameTime < 33) {
//         animationFrameId = requestAnimationFrame(render);
//         return;
//       }

//       lastFrameTime = now;

//       time += 0.0015;

//       ctx.clearRect(0, 0, width, height);

//       /* =========================
//          DRAW PRE-RENDERED GRID
//       ========================= */

//       ctx.drawImage(gridCanvas, 0, 0);

//       const cosTime = Math.cos(time);
//       const sinTime = Math.sin(time);

//       /* =========================
//          SPIRAL RIBBON
//       ========================= */

//       for (let i = 0; i < COLS * ROWS; i++) {
//         const col = i % COLS;
//         const row = Math.floor(i / COLS);

//         const x = col / (COLS - 1);
//         const y = row / (ROWS - 1);

//         const ribbonCenter = 1.3 - x + Math.sin(x * Math.PI * 2) * 0.15;

//         const distance = Math.abs(y - ribbonCenter);

//         const distanceFromCenter = Math.abs(x - 0.5) * 2;

//         const flareCurve = distanceFromCenter * distanceFromCenter;

//         const widthFactor = 0.1 + flareCurve * 0.7;

//         const baseIntensity = Math.max(0, 1 - distance / widthFactor);

//         if (baseIntensity <= 0) continue;

//         const twistPhase = x * 35 + y * 25;

//         const twistSin = Math.sin(twistPhase);
//         const twistCos = Math.cos(twistPhase);

//         const intensity = baseIntensity * (0.65 + 0.35 * twistSin);

//         const z = twistCos * 180 * baseIntensity;

//         const px = (x - 0.5) * width;
//         const py = (y - 0.5) * height;
//         const pz = z;

//         const rx = px * cosTime - pz * sinTime;

//         const rz = px * sinTime + pz * cosTime;

//         const fov = 800;

//         const scale = fov / (fov - rz);

//         const screenX = width / 2 + rx * scale;

//         const screenY = height / 2 + py * scale;

//         const size = Math.min(6, (1 + intensity * 5) * scale);

//         const opacity = Math.min(
//           0.85,
//           (0.15 + intensity * 0.5) * Math.max(0.2, scale),
//         );

//         ctx.beginPath();

//         ctx.arc(screenX, screenY, size / 2, 0, Math.PI * 2);

//         ctx.fillStyle =
//           intensity > 0.8
//             ? `rgba(124,58,237,${opacity})`
//             : `rgba(139,92,246,${opacity})`;

//         ctx.fill();

//         if (intensity > 0.55) {
//           ctx.shadowBlur = 4 + intensity * 8;

//           ctx.shadowColor = "rgba(139,92,246,0.3)";

//           ctx.fill();

//           ctx.shadowBlur = 0;
//         }
//       }

//       animationFrameId = requestAnimationFrame(render);
//     };

//     window.addEventListener("resize", resize);

//     resize();
//     render();

//     return () => {
//       window.removeEventListener("resize", resize);

//       cancelAnimationFrame(animationFrameId);
//     };
//   }, []);

//   return (
//     <div className="fixed inset-0 z-0 bg-[#fafafa] dark:bg-[#09090b] pointer-events-none">
//       <canvas ref={canvasRef} className="w-full h-full" />
//     </div>
//   );
// }


export default function DotGridBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#fafafa] dark:bg-[#09090b]">
      {/* Light Mode Grid */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,92,246,0.25) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Dark Mode Grid */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,92,246,0.18) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
    </div>
  );
}