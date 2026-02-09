'use client';

import { useEffect, useState, useRef } from 'react';
import PersonaCard, { PersonaCardProps } from '@/components/PersonaCard';
import html2canvas from 'html2canvas';

export default function CardPage() {
  const [persona, setPersona] = useState<PersonaCardProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [sharing, setSharing] = useState(false);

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

      // 转换为图片并下载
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

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">
          <span className="animate-pulse">🎭 正在生成你的 AI 人设...</span>
        </div>
      </main>
    );
  }

  if (!persona) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-8">
      {/* Card */}
      <PersonaCard {...persona} />

      {/* Actions */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={handleShare}
          disabled={sharing}
          className="flex items-center gap-2 bg-white text-gray-900 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-all disabled:opacity-50"
        >
          {sharing ? '⏳' : '📥'} {sharing ? '生成中...' : '保存图片'}
        </button>
        <button
          onClick={handleCopyLink}
          className="flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-all"
        >
          🔗 分享链接
        </button>
      </div>

      {/* Regenerate */}
      <a
        href="/api/auth/login"
        className="mt-4 text-gray-400 hover:text-white transition-colors"
      >
        重新生成
      </a>

      {/* Viral CTA */}
      <div className="mt-12 text-center">
        <p className="text-gray-400 mb-2">你的朋友也想知道自己的 AI 人设吗？</p>
        <button
          onClick={handleCopyLink}
          className="text-purple-400 hover:text-purple-300 font-medium"
        >
          邀请 TA 生成 →
        </button>
      </div>
    </main>
  );
}
