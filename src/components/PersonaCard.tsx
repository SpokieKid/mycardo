'use client';

import { useRef } from 'react';

export interface PersonaCardProps {
  name: string;
  avatar?: string;
  coreTags: string[];
  thinkingStyle: string;
  communicationStyle: string;
  aiCollabGuide: string;
  superpower: string;
  quote: string;
  colorTheme: 'purple' | 'blue' | 'green' | 'orange' | 'pink';
}

const themeColors = {
  purple: { bg: 'from-purple-600 to-indigo-700', accent: 'bg-purple-500', text: 'text-purple-300' },
  blue: { bg: 'from-blue-600 to-cyan-700', accent: 'bg-blue-500', text: 'text-blue-300' },
  green: { bg: 'from-emerald-600 to-teal-700', accent: 'bg-emerald-500', text: 'text-emerald-300' },
  orange: { bg: 'from-orange-500 to-amber-600', accent: 'bg-orange-500', text: 'text-orange-300' },
  pink: { bg: 'from-pink-500 to-rose-600', accent: 'bg-pink-500', text: 'text-pink-300' },
};

export default function PersonaCard({
  name,
  avatar,
  coreTags,
  thinkingStyle,
  communicationStyle,
  aiCollabGuide,
  superpower,
  quote,
  colorTheme,
}: PersonaCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const colors = themeColors[colorTheme];

  return (
    <div
      ref={cardRef}
      id="persona-card"
      className={`w-[380px] rounded-3xl bg-gradient-to-br ${colors.bg} p-6 text-white shadow-2xl`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl overflow-hidden">
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span>🎭</span>
          )}
        </div>
        <div>
          <h2 className="text-xl font-bold">{name} 的 AI 人设</h2>
          <p className="text-white/60 text-sm">Second Me × AI Persona</p>
        </div>
      </div>

      {/* Core Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {coreTags.map((tag, i) => (
          <span
            key={i}
            className={`${colors.accent} px-3 py-1 rounded-full text-sm font-medium`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="space-y-4 mb-5">
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>🧠 思维风格</div>
          <div className="font-medium">{thinkingStyle}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>💬 沟通偏好</div>
          <div className="font-medium">{communicationStyle}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>🤖 AI 协作指南</div>
          <div className="font-medium">{aiCollabGuide}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>⚡ 超能力</div>
          <div className="font-medium">{superpower}</div>
        </div>
      </div>

      {/* Quote */}
      <div className="border-t border-white/20 pt-4">
        <p className="text-white/80 italic text-sm">"{quote}"</p>
      </div>

      {/* Footer */}
      <div className="mt-4 text-center">
        <p className="text-white/40 text-xs">生成你的 AI 人设 → aipersona.card</p>
      </div>
    </div>
  );
}
