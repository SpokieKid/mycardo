'use client';

import { useState } from 'react';
import PersonaCard from '@/components/PersonaCard';
import html2canvas from 'html2canvas';

// Demo 数据用于测试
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

export default function DemoPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sharing, setSharing] = useState(false);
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
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-white text-2xl font-bold mb-8">Demo 模式</h1>

      {/* Card */}
      <PersonaCard {...persona} />

      {/* Switch Persona */}
      <div className="flex gap-2 mt-8">
        {demoPersonas.map((p, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              i === currentIndex
                ? 'bg-white text-gray-900'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handleShare}
          disabled={sharing}
          className="flex items-center gap-2 bg-white text-gray-900 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-all disabled:opacity-50"
        >
          {sharing ? '⏳' : '📥'} 保存图片
        </button>
        <a
          href="/"
          className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          🚀 生成我的
        </a>
      </div>
    </main>
  );
}
