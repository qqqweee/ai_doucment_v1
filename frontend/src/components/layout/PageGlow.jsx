function PageGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#faf9f6] -z-10">

      {/* Dashboard Glow Accent */}
      <div className="absolute top-[-120px] left-[260px] w-[420px] h-[420px] rounded-full bg-gradient-to-br from-zinc-900/12 via-zinc-500/8 to-transparent blur-3xl opacity-80" />

      {/* Top-Left Champagne Ambient Ray */}
      <div className="absolute top-[-250px] left-[-150px] w-[750px] h-[750px] rounded-full bg-gradient-to-br from-[#eadecc]/30 via-[#f3ede2]/15 to-transparent blur-[120px]" />

      {/* Top-Right Muted Clay Soft Whisper */}
      <div className="absolute top-[-200px] right-[-200px] w-[650px] h-[650px] rounded-full bg-gradient-to-bl from-[#e3ded5]/20 via-[#ede8df]/10 to-transparent blur-[100px]" />

      {/* Bottom-Left Soft Counter-Light Balance */}
      <div className="absolute bottom-[-200px] left-[-100px] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#efeae0]/35 via-transparent to-transparent blur-[90px]" />

      {/* Studio Core Center-Weight Soft Light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.6),transparent_70%)]" />

      {/* Subtle Bottom Vignette Transition */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(243,237,226,0.03)] to-[rgba(47,43,38,0.02)]" />

    </div>
  );
}

export default PageGlow;