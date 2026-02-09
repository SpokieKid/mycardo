'use client';

import { useEffect, useState } from 'react';
import PersonaCard, { PersonaCardProps, cardThemes } from '@/components/PersonaCard';
import html2canvas from 'html2canvas';

export default function CardPage() {
  const [persona, setPersona] = useState<PersonaCardProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('phantom');

  useEffect(() => {
    fetch('/api/persona')
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          window.location.href = '/?error=no_persona';
        } else {
          setPersona(data);
        }
      })
      .catch(() => {
        window.location.href = '/?error=load_failed';
      })
      .finally(() => setLoading(false));
  }, []);

  const handleShare = async () => {
    setSharing(true);
    try {
      const cardEl = document.getElementById('persona-card');
      if (!cardEl) return;

      const canvas = await html2canvas(cardEl, {
        backgroundColor: null,
        scale: 2,
      });

      const link = document.createElement('a');
      link.download = `${persona?.name || 'ai'}-persona-card.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Share failed:', err);
      alert('生成图片失败，请重试');
    } finally {
      setSharing(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin);
    alert('链接已复制！分享给朋友生成他们的 AI 人设吧');
  };

  /* ========================
     LOADING STATE — P5R Style
     ======================== */
  if (loading) {
    return (
      <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="p5r-bg-stripes" aria-hidden="true" />
        <div className="p5r-halftone" aria-hidden="true" />

        <div className="relative z-10 flex flex-col items-center gap-8">
          {/* Animated diamond loader */}
          <div className="p5r-loader">
            <div className="p5r-loader-diamond" />
            <div className="p5r-loader-diamond" />
            <div className="p5r-loader-diamond" />
          </div>

          {/* Loading text */}
          <div className="text-center">
            <p
              className="text-p5r-white text-xl font-black italic uppercase tracking-wider"
              style={{ textShadow: '2px 2px 0 #DC0000' }}
            >
              正在生成你的 AI 人设...
            </p>
            <div className="p5r-loading-bar mt-4 mx-auto" />
          </div>

          {/* Decorative angular brackets */}
          <div className="flex items-center gap-3 text-p5r-red/40 text-sm font-bold tracking-widest uppercase">
            <span>&lt;&lt;</span>
            <span>LOADING</span>
            <span>&gt;&gt;</span>
          </div>
        </div>
      </main>
    );
  }

  if (!persona) return null;

  /* ========================
     MAIN CARD VIEW — P5R Style
     ======================== */
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div className="p5r-bg-stripes" aria-hidden="true" />
      <div className="p5r-halftone" aria-hidden="true" />

      {/* Decorative elements */}
      <div
        className="p5r-ink-bg"
        style={{ top: '5%', right: '-10%', width: '350px', height: '350px' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-[10%] w-[2px] h-full bg-p5r-red/8 -skew-x-12"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-[12%] w-[2px] h-full bg-p5r-red/5 skew-x-8"
        aria-hidden="true"
      />

      {/* Page title */}
      <div className="relative z-10 mb-8 p5r-animate-slam p5r-delay-1">
        <h1
          className="text-3xl sm:text-4xl font-black italic uppercase text-p5r-white tracking-tight"
          style={{ textShadow: '3px 3px 0 #DC0000' }}
        >
          YOUR PERSONA
        </h1>
        <div className="p5r-red-bar mt-2 mx-auto" />
      </div>

      {/* Theme Selector */}
      <div className="relative z-10 mb-6 p5r-animate-slide-left p5r-delay-2">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="p5r-red-bar" />
          <span className="text-p5r-red text-xs font-bold uppercase tracking-[0.3em]">
            SELECT STYLE
          </span>
          <div className="p5r-red-bar" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 max-w-lg">
          {cardThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              className={`
                relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold uppercase
                tracking-wider transition-all duration-200
                p5r-tab-clip
                ${selectedTheme === theme.id
                  ? 'bg-p5r-red text-white shadow-[0_0_20px_rgba(220,0,0,0.4)] -skew-x-2 scale-105 z-10'
                  : 'bg-p5r-black-soft text-p5r-white/50 hover:bg-p5r-gray hover:text-p5r-white/80 hover:-skew-x-2'
                }
              `}
              title={theme.description}
            >
              {selectedTheme === theme.id && (
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-p5r-yellow rotate-45" />
              )}
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[8px] opacity-50">{theme.nameEn}</span>
                <span>{theme.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="relative z-10 p5r-animate-pop p5r-delay-3">
        <PersonaCard {...persona} cardTheme={selectedTheme} />
      </div>

      {/* Action Buttons — P5R menu style */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 mt-8 p5r-animate-fade-up p5r-delay-4">
        <button
          onClick={handleShare}
          disabled={sharing}
          className="p5r-menu-item disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="font-black text-sm">
            {sharing ? '...' : '//'}
          </span>
          <span>{sharing ? '生成中...' : '保存图片'}</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="p5r-menu-item-secondary"
        >
          <span className="font-black text-sm">&lt;/&gt;</span>
          <span>分享链接</span>
        </button>
      </div>

      {/* Regenerate link */}
      <a
        href="/api/auth/login"
        className="relative z-10 mt-5 text-p5r-white/40 hover:text-p5r-yellow text-sm font-bold uppercase tracking-wider transition-colors duration-200 p5r-animate-fade-up p5r-delay-5 font-sans"
      >
        &gt; 重新生成 &lt;
      </a>

      {/* Separator */}
      <div className="relative z-10 p5r-red-bar mt-10 mb-8 p5r-animate-wipe p5r-delay-6" aria-hidden="true" />

      {/* Viral CTA — "Confidant" invitation style */}
      <div className="relative z-10 p5r-animate-fade-up p5r-delay-7 max-w-md w-full px-4">
        <div className="relative p5r-card-clip bg-p5r-black-soft border-l-4 border-p5r-red p-6 sm:p-8">
          {/* Corner marks */}
          <div className="p5r-corner-marks" />

          {/* Confidant rank indicator */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 border-2 border-p5r-yellow rotate-45 flex items-center justify-center">
              <span className="text-p5r-yellow text-xs font-black -rotate-45">!</span>
            </div>
            <span className="text-p5r-yellow text-xs font-bold uppercase tracking-widest">
              CONFIDANT INVITATION
            </span>
          </div>

          <p className="text-p5r-white/70 mb-4 text-sm sm:text-base font-sans">
            你的朋友也想知道自己的 AI 人设吗？
          </p>

          <button
            onClick={handleCopyLink}
            className="group flex items-center gap-3 text-p5r-red hover:text-p5r-yellow font-bold uppercase tracking-wider text-sm transition-all duration-200"
          >
            <span className="inline-block w-6 h-[2px] bg-current transition-all duration-200 group-hover:w-10" />
            <span>邀请 TA 生成</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">&gt;&gt;</span>
          </button>
        </div>
      </div>

      {/* Chain decoration bottom */}
      <div className="relative z-10 p5r-chain mt-8 p5r-animate-fade-up p5r-delay-8" aria-hidden="true">
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
      </div>
    </main>
  );
}
