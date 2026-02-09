import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* --- Animated Background Layers --- */}
      <div className="p5r-bg-stripes" aria-hidden="true" />
      <div className="p5r-halftone" aria-hidden="true" />

      {/* Decorative ink splashes */}
      <div
        className="p5r-ink-bg p5r-animate-ink p5r-delay-3"
        style={{ top: '10%', left: '-5%', width: '300px', height: '300px' }}
        aria-hidden="true"
      />
      <div
        className="p5r-ink-bg p5r-animate-ink p5r-delay-5"
        style={{ bottom: '5%', right: '-5%', width: '250px', height: '250px' }}
        aria-hidden="true"
      />

      {/* Decorative diagonal accent lines */}
      <div
        className="absolute top-0 left-[15%] w-[3px] h-full bg-p5r-red/10 -skew-x-12"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-[20%] w-[2px] h-full bg-p5r-red/5 skew-x-6"
        aria-hidden="true"
      />

      {/* --- Main Content --- */}
      <div className="relative z-10 flex flex-col items-center px-6 py-12 max-w-2xl w-full">

        {/* Chain decoration top */}
        <div className="p5r-chain mb-6 p5r-animate-fade-up p5r-delay-1" aria-hidden="true">
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
          <div className="p5r-chain-link" />
        </div>

        {/* Mask icon — angular diamond shape instead of emoji */}
        <div className="p5r-animate-pop p5r-delay-1 mb-4">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div
              className="absolute inset-0 border-4 border-p5r-red rotate-45"
              style={{ animation: 'p5r-pulse-glow 2s ease-in-out infinite' }}
            />
            <div className="absolute inset-3 bg-p5r-red/20 rotate-45" />
            <span
              className="relative text-3xl font-black italic text-p5r-white z-10"
              style={{ textShadow: '2px 2px 0 #DC0000' }}
            >
              PR
            </span>
          </div>
        </div>

        {/* Title — P5R slam-in typography */}
        <div className="text-center mb-2 p5r-animate-slam p5r-delay-2">
          <h1 className="p5r-title text-6xl sm:text-8xl tracking-tight">
            PERSONA
          </h1>
        </div>
        <div className="text-center mb-6 p5r-animate-slam p5r-delay-3">
          <h1 className="p5r-title p5r-text-red text-5xl sm:text-7xl tracking-tight">
            ROYAL
          </h1>
        </div>

        {/* Subtitle bar */}
        <div className="p5r-animate-wipe p5r-delay-4 mb-8">
          <div className="p5r-subtitle-bar text-sm sm:text-base">
            AI PERSONA CARD GENERATOR
          </div>
        </div>

        {/* Description */}
        <p className="text-p5r-white/70 text-lg sm:text-xl text-center mb-10 max-w-md p5r-animate-fade-up p5r-delay-5 font-sans">
          用 Second Me 生成你的专属 AI 人设<br />
          一张卡片，让 AI 秒懂你
        </p>

        {/* Feature cards — angular P5R style */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-12 w-full max-w-lg">
          {/* Card 1 */}
          <div className="p5r-animate-slide-left p5r-delay-5">
            <div className="relative p5r-feature-clip bg-p5r-black-soft border-l-4 border-p5r-red p-4 sm:p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-p5r-yellow group">
              <div className="text-2xl sm:text-3xl font-black italic text-p5r-red mb-2 transition-colors group-hover:text-p5r-yellow">
                //
              </div>
              <div className="text-p5r-white/60 text-xs sm:text-sm font-sans">
                思维风格
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p5r-animate-pop p5r-delay-6">
            <div className="relative p5r-feature-clip bg-p5r-black-soft border-l-4 border-p5r-red p-4 sm:p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-p5r-yellow group">
              <div className="text-2xl sm:text-3xl font-black italic text-p5r-red mb-2 transition-colors group-hover:text-p5r-yellow">
                &gt;_
              </div>
              <div className="text-p5r-white/60 text-xs sm:text-sm font-sans">
                沟通偏好
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p5r-animate-slide-right p5r-delay-7">
            <div className="relative p5r-feature-clip bg-p5r-black-soft border-l-4 border-p5r-red p-4 sm:p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-p5r-yellow group">
              <div className="text-2xl sm:text-3xl font-black italic text-p5r-red mb-2 transition-colors group-hover:text-p5r-yellow">
                *
              </div>
              <div className="text-p5r-white/60 text-xs sm:text-sm font-sans">
                独特优势
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 p5r-animate-fade-up p5r-delay-8">
          <Link href="/api/auth/login" className="p5r-menu-item text-base sm:text-lg">
            <span className="font-black">&gt;&gt;</span>
            <span>用 Second Me 生成</span>
          </Link>

          <Link href="/demo" className="p5r-menu-item-secondary text-base sm:text-lg">
            <span className="font-black">?!</span>
            <span>Demo 模式</span>
          </Link>
        </div>

        {/* Auth note */}
        <p className="text-p5r-white/30 text-sm mt-5 p5r-animate-fade-up p5r-delay-9 font-sans">
          需要授权 Second Me 读取你的 context
        </p>

        {/* Red bar separator */}
        <div className="p5r-red-bar mt-12 mb-4 p5r-animate-wipe p5r-delay-10" aria-hidden="true" />
      </div>

      {/* Footer */}
      <footer className="relative z-10 pb-8 text-p5r-white/20 text-sm tracking-widest uppercase font-sans p5r-animate-fade-up p5r-delay-10">
        Second Me A2A Hackathon 2026
      </footer>
    </main>
  );
}
