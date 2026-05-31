import { useLocation } from "react-router-dom";

function PageGlow() {
  const location = useLocation();
  const path = location.pathname;

  let gradients = [];

  if (path === "/") {
    // Dashboard
    gradients = [
      "bg-zinc-400/25 top-[-15%] right-[2%] w-[48vw] h-[48vw] blur-[120px]",
      "bg-stone-500/20 top-[5%] right-[-12%] w-[38vw] h-[38vw] blur-[110px]",
      "bg-neutral-300/15 bottom-[-20%] left-[5%] w-[30vw] h-[30vw] blur-[100px]",
    ];
  } else if (path === "/upload") {
    // Upload
    gradients = [
      "bg-slate-400/25 top-[-15%] right-[0%] w-[50vw] h-[50vw] blur-[125px]",
      "bg-zinc-300/20 top-[8%] right-[-10%] w-[38vw] h-[38vw] blur-[110px]",
      "bg-stone-400/15 bottom-[-20%] left-[10%] w-[32vw] h-[32vw] blur-[100px]",
    ];
  } else if (path.startsWith("/invoice/")) {
    // Invoice details
    gradients = [
      "bg-zinc-400/18 top-[12%] right-[-8%] w-[34vw] h-[34vw] blur-[110px]",
      "bg-stone-300/14 bottom-[-18%] left-[8%] w-[28vw] h-[28vw] blur-[100px]",
    ];
  } else if (path === "/manual-invoice") {
    // Manual invoice
    gradients = [
      "bg-amber-200/25 top-[-12%] right-[8%] w-[46vw] h-[46vw] blur-[120px]",
      "bg-stone-400/18 top-[10%] right-[-10%] w-[34vw] h-[34vw] blur-[110px]",
      "bg-neutral-300/14 bottom-[-18%] left-[10%] w-[28vw] h-[28vw] blur-[100px]",
    ];
  } else if (path === "/analytics") {
    // Analytics
    gradients = [
      "bg-zinc-300/28 top-[-15%] right-[2%] w-[52vw] h-[52vw] blur-[120px]",
      "bg-slate-400/22 top-[8%] right-[-12%] w-[40vw] h-[40vw] blur-[110px]",
      "bg-stone-300/16 bottom-[-20%] left-[5%] w-[32vw] h-[32vw] blur-[100px]",
    ];
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* metallic base atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-100/30 via-transparent to-stone-200/20" />

      {/* primary metallic glow */}
      {gradients.map((gClass, idx) => (
        <div
          key={idx}
          className={`
            absolute
            rounded-full
            transition-all
            duration-1000
            ease-out
            mix-blend-multiply
            ${gClass}
          `}
        />
      ))}

      {/* top reflective shine */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_30%)]" />

      {/* bottom metallic depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.04]" />
    </div>
  );
}

export default PageGlow;
