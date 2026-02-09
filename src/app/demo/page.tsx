'use client';

import { useState } from 'react';
import PersonaCard, { cardThemes } from '@/components/PersonaCard';
import html2canvas from 'html2canvas';

const demoPersonas = [
  {
    name: 'Arvin',
    coreTags: ['#创业者', '#技术控', '#数字游民'],
    thinkingStyle: '系统化 × 创新驱动',
    communicationStyle: '直接高效，重结果',
    aiCollabGuide: '给方案不问废话',
    superpower: '把复杂问题简单化',
    quote: '好的产品终是为他人以及这个世界的方便与和谐创造出来的',
    colorTheme: 'purple' as const,
  },
  {
    name: '探索者',
    coreTags: ['#好奇心', '#学习者', '#思考者'],
    thinkingStyle: '发散思维 × 深度探索',
    communicationStyle: '喜欢追问为什么',
    aiCollabGuide: '多给背景和选项',
    superpower: '连接不同领域的洞察',
    quote: '问题本身往往比答案更重要',
    colorTheme: 'blue' as const,
  },
  {
    name: '执行者',
    coreTags: ['#行动派', '#目标导向', '#高效'],
    thinkingStyle: '结果导向 × 快速迭代',
    communicationStyle: '简洁明了，先做再说',
    aiCollabGuide: '直接告诉我怎么做',
    superpower: '把想法变成现实',
    quote: '完成比完美更重要',
    colorTheme: 'orange' as const,
  },
];

/* Confidant arcana labels for each persona */
const confidantLabels = ['I - THE MAGICIAN', 'II - THE PRIESTESS', 'III - THE EMPRESS'];

export default function DemoPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sharing, setSharing] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('phantom');
  const persona = demoPersonas[currentIndex];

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
      link.download = `${persona.name}-persona-card.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Share failed:', err);
    } finally {
      setSharing(false);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-12">
      {/* Background */}
      <div className="p5r-bg-stripes" aria-hidden="true" />
      <div className="p5r-halftone" aria-hidden="true" />

      {/* Decorative elements */}
      <div
        className="p5r-ink-bg"
        style={{ top: '15%', left: '-8%', width: '280px', height: '280px' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-[8%] w-[2px] h-full bg-p5r-red/8 -skew-x-12"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-[15%] w-[2px] h-full bg-p5r-red/5 skew-x-6"
        aria-hidden="true"
      />

      {/* Page Header */}
      <div className="relative z-10 mb-6 text-center p5r-animate-slam p5r-delay-1">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="p5r-red-bar" />
          <span className="text-p5r-red text-xs font-bold uppercase tracking-[0.3em]">
            SELECT CONFIDANT
          </span>
          <div className="p5r-red-bar" />
        </div>
        <h1
          className="text-3xl sm:text-5xl font-black italic uppercase text-p5r-white tracking-tight"
          style={{ textShadow: '3px 3px 0 #DC0000' }}
        >
          DEMO 模式
        </h1>
      </div>

      {/* Confidant Selector Tabs — P5R angular style */}
      <div className="relative z-10 flex items-center gap-1 sm:gap-2 mb-8 p5r-animate-slide-left p5r-delay-2">
        {demoPersonas.map((p, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`
              relative px-4 sm:px-6 py-3 sm:py-4 font-bold uppercase text-sm sm:text-base
              tracking-wider transition-all duration-200
              p5r-tab-clip
              ${i === currentIndex
                ? 'bg-p5r-red text-white shadow-[0_0_20px_rgba(220,0,0,0.4)] -skew-x-2 scale-105 z-10'
                : 'bg-p5r-black-soft text-p5r-white/50 hover:bg-p5r-gray hover:text-p5r-white/80 hover:-skew-x-2'
              }
            `}
          >
            {/* Active indicator diamond */}
            {i === currentIndex && (
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-p5r-yellow rotate-45" />
            )}

            {/* Confidant info */}
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] sm:text-xs opacity-60 tracking-[0.2em]">
                {confidantLabels[i]}
              </span>
              <span>{p.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Theme Selector */}
      <div className="relative z-10 mb-6 p5r-animate-fade-up p5r-delay-3">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-p5r-white/30 text-xs font-bold uppercase tracking-[0.2em]">
            CARD STYLE
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 max-w-md">
          {cardThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              className={`
                px-2 sm:px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase
                tracking-wider transition-all duration-200
                p5r-tab-clip
                ${selectedTheme === theme.id
                  ? 'bg-p5r-red text-white -skew-x-2'
                  : 'bg-p5r-black-soft text-p5r-white/40 hover:bg-p5r-gray hover:text-p5r-white/70'
                }
              `}
            >
              {theme.name}
            </button>
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="relative z-10 p5r-animate-pop p5r-delay-4">
        <PersonaCard {...persona} cardTheme={selectedTheme} />
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 mt-8 p5r-animate-fade-up p5r-delay-5">
        <button
          onClick={handleShare}
          disabled={sharing}
          className="p5r-menu-item-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="font-black text-sm">
            {sharing ? '...' : '//'}
          </span>
          <span>保存图片</span>
        </button>

        <a href="/" className="p5r-menu-item">
          <span className="font-black">&gt;&gt;</span>
          <span>生成我的</span>
        </a>
      </div>

      {/* Back link */}
      <a
        href="/"
        className="relative z-10 mt-6 text-p5r-white/30 hover:text-p5r-yellow text-sm font-bold uppercase tracking-wider transition-colors duration-200 font-sans"
      >
        &lt; 返回首页
      </a>

      {/* Chain decoration */}
      <div className="relative z-10 p5r-chain mt-10 p5r-animate-fade-up p5r-delay-6" aria-hidden="true">
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
        <div className="p5r-chain-link" />
      </div>
    </main>
  );
}
