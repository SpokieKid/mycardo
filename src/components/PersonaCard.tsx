'use client';

import { useRef } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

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
  cardTheme?: string;
}

export interface CardTheme {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  preview: string;
}

// ─── Theme Registry ──────────────────────────────────────────────────────────

export const cardThemes: CardTheme[] = [
  {
    id: 'phantom',
    name: '暗影',
    nameEn: 'Phantom',
    description: '经典 P5R 风格：黑底红条纹，锐角切割，暗影降临',
    preview: 'Classic P5R: Black, red diagonal stripes, sharp angular cuts',
  },
  {
    id: 'velvet',
    name: '天鹅绒',
    nameEn: 'Velvet',
    description: '天鹅绒房间：深蓝紫底，金色点缀，神秘优雅',
    preview: 'Velvet Room: Deep blue-purple, golden accents, mysterious elegance',
  },
  {
    id: 'neon',
    name: '霓虹',
    nameEn: 'Neon',
    description: '赛博朋克 × P5R：暗底霓虹光效，扫描线',
    preview: 'Cyberpunk meets P5R: Dark bg, neon glow, scanlines',
  },
  {
    id: 'royal',
    name: '皇家',
    nameEn: 'Royal',
    description: '至尊金黑：奢华金边，皇家气质',
    preview: 'Premium gold & black: Luxurious golden borders, royal motifs',
  },
  {
    id: 'rebel',
    name: '反叛',
    nameEn: 'Rebel',
    description: '街头涂鸦风：喷漆质感，大胆配色，原始能量',
    preview: 'Graffiti/street art: Spray paint energy, bold raw colors',
  },
  {
    id: 'arcana',
    name: '秘术',
    nameEn: 'Arcana',
    description: '塔罗牌风格：华丽边框，神秘符号，复古纸质',
    preview: 'Tarot card: Ornate borders, mystical symbols, vintage paper',
  },
  {
    id: 'showtime',
    name: '华丽处刑',
    nameEn: 'Showtime',
    description: '华丽处刑时间：漫画爆炸效果，极致冲击感',
    preview: 'All-Out Attack: Comic explosion, maximum impact halftone',
  },
];

// ─── Legacy color map (backward compat) ──────────────────────────────────────

const themeColors = {
  purple: { bg: 'from-purple-600 to-indigo-700', accent: 'bg-purple-500', text: 'text-purple-300' },
  blue: { bg: 'from-blue-600 to-cyan-700', accent: 'bg-blue-500', text: 'text-blue-300' },
  green: { bg: 'from-emerald-600 to-teal-700', accent: 'bg-emerald-500', text: 'text-emerald-300' },
  orange: { bg: 'from-orange-500 to-amber-600', accent: 'bg-orange-500', text: 'text-orange-300' },
  pink: { bg: 'from-pink-500 to-rose-600', accent: 'bg-pink-500', text: 'text-pink-300' },
};

// ─── SVG pattern helpers (html2canvas safe) ──────────────────────────────────

function DiagonalStripes({ color = '#FF0000', opacity = 0.12, size = 20 }: { color?: string; opacity?: number; size?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="diag-stripes" width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={size / 2} height={size} fill={color} opacity={opacity} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag-stripes)" />
      </svg>
    </div>
  );
}

function HalftonePattern({ color = '#FF0000', opacity = 0.08 }: { color?: string; opacity?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill={color} opacity={opacity} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#halftone)" />
      </svg>
    </div>
  );
}

function CrosshatchPattern({ color = '#FFD700', opacity = 0.06 }: { color?: string; opacity?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="crosshatch" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 0L12 12M12 0L0 12" stroke={color} strokeWidth="0.5" opacity={opacity} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#crosshatch)" />
      </svg>
    </div>
  );
}

function ScanLines({ color = '#00ffff', opacity = 0.04 }: { color?: string; opacity?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill={color} opacity={opacity} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#scanlines)" />
      </svg>
    </div>
  );
}

function OrnateCorners({ color = '#FFD700' }: { color?: string }) {
  const corner = (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <path d="M0 0L40 0L40 4L4 4L4 40L0 40Z" fill={color} />
      <path d="M8 0L8 8L0 8" stroke={color} strokeWidth="1" fill="none" />
      <circle cx="6" cy="6" r="2" fill={color} opacity="0.5" />
    </svg>
  );
  return (
    <>
      <div style={{ position: 'absolute', top: 8, left: 8 }}>{corner}</div>
      <div style={{ position: 'absolute', top: 8, right: 8, transform: 'scaleX(-1)' }}>{corner}</div>
      <div style={{ position: 'absolute', bottom: 8, left: 8, transform: 'scaleY(-1)' }}>{corner}</div>
      <div style={{ position: 'absolute', bottom: 8, right: 8, transform: 'scale(-1,-1)' }}>{corner}</div>
    </>
  );
}

// ─── Individual Theme Renderers ──────────────────────────────────────────────

interface ThemeRendererProps {
  name: string;
  avatar?: string;
  coreTags: string[];
  thinkingStyle: string;
  communicationStyle: string;
  aiCollabGuide: string;
  superpower: string;
  quote: string;
}

// ── PHANTOM (暗影) ───────────────────────────────────────────────────────────
function PhantomTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Red diagonal accent stripe */}
      <div style={{
        position: 'absolute', top: -40, right: -20, width: 180, height: 600,
        background: '#DC0000', transform: 'rotate(12deg)', opacity: 0.15,
      }} />
      <div style={{
        position: 'absolute', top: -40, right: 30, width: 8, height: 600,
        background: '#FF0000', transform: 'rotate(12deg)', opacity: 0.4,
      }} />
      <DiagonalStripes color="#FF0000" opacity={0.06} size={24} />

      {/* Top red bar */}
      <div style={{
        height: 4, background: '#FF0000', width: '100%',
      }} />

      {/* Header section with angular cut */}
      <div style={{ padding: '20px 24px 16px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Avatar with angular frame */}
          <div style={{
            width: 64, height: 64, position: 'relative',
            background: '#FF0000', transform: 'rotate(-3deg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 58, height: 58, background: '#0a0a0a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', fontSize: 28,
            }}>
              {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🎭'}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: 22, fontWeight: 900, color: '#FFFFFF', letterSpacing: -0.5,
              textTransform: 'uppercase', lineHeight: 1.1,
            }}>
              {name}
            </div>
            <div style={{
              fontSize: 11, color: '#FF0000', fontWeight: 700, letterSpacing: 3,
              textTransform: 'uppercase', marginTop: 4,
            }}>
              PERSONA CARD
            </div>
          </div>
        </div>
      </div>

      {/* Angled separator */}
      <div style={{ position: 'relative', height: 24, zIndex: 1 }}>
        <svg width="380" height="24" viewBox="0 0 380 24">
          <polygon points="0,0 380,12 380,24 0,24" fill="#DC0000" opacity="0.9" />
          <polygon points="0,4 380,16 380,24 0,24" fill="#0a0a0a" />
        </svg>
      </div>

      {/* Tags */}
      <div style={{ padding: '0 24px 12px', display: 'flex', flexWrap: 'wrap', gap: 6, position: 'relative', zIndex: 1 }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            background: '#DC0000', color: '#FFFFFF', padding: '4px 12px',
            fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
            transform: `skewX(-6deg)`, display: 'inline-block',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div style={{ padding: '8px 24px', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
        {[
          { label: '思维风格', icon: '///', value: thinkingStyle },
          { label: '沟通偏好', icon: '>>>', value: communicationStyle },
          { label: 'AI 协作指南', icon: '***', value: aiCollabGuide },
          { label: '超能力', icon: '!!!', value: superpower },
        ].map((item, i) => (
          <div key={i} style={{
            borderLeft: '3px solid #DC0000', paddingLeft: 12,
            background: 'rgba(220, 0, 0, 0.05)',
            padding: '8px 12px 8px 14px',
          }}>
            <div style={{ fontSize: 10, color: '#DC0000', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 3 }}>
              <span style={{ marginRight: 6, opacity: 0.6 }}>{item.icon}</span>{item.label}
            </div>
            <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 500, lineHeight: 1.5 }}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{
        margin: '12px 24px 0', padding: '12px 16px',
        borderTop: '2px solid #DC0000',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ fontSize: 24, color: '#DC0000', fontWeight: 900, lineHeight: 1, marginBottom: 4 }}>&ldquo;</div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', lineHeight: 1.6, margin: 0 }}>{quote}</p>
      </div>

      {/* Footer */}
      <div style={{
        margin: '12px 24px 16px', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ fontSize: 9, color: 'rgba(255,0,0,0.4)', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>
          PERSONA ROYAL
        </div>
      </div>

      {/* Bottom red bar */}
      <div style={{ height: 4, background: '#FF0000', width: '100%' }} />
    </div>
  );
}

// ── VELVET (天鹅绒) ──────────────────────────────────────────────────────────
function VelvetTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #0a0a2e 0%, #15154f 30%, #1a1a6e 60%, #0d0d3a 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <CrosshatchPattern color="#FFD700" opacity={0.04} />

      {/* Gold border frame */}
      <div style={{
        position: 'absolute', inset: 6, border: '1px solid rgba(255,215,0,0.25)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', inset: 10, border: '1px solid rgba(255,215,0,0.12)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      {/* Ethereal glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', width: 250, height: 250,
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(100,100,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ padding: '28px 28px 12px', position: 'relative', zIndex: 3 }}>
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <div style={{
            fontSize: 9, color: '#FFD700', letterSpacing: 6, textTransform: 'uppercase',
            fontWeight: 600, opacity: 0.7,
          }}>
            - WELCOME TO THE -
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 10 }}>
          {/* Avatar with gold ring */}
          <div style={{
            width: 68, height: 68, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
            padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 62, height: 62, borderRadius: '50%',
              background: '#15154f', display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', fontSize: 28,
            }}>
              {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /> : '🎭'}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: 22, fontWeight: 300, color: '#FFD700', letterSpacing: 2, lineHeight: 1.2,
            }}>
              {name}
            </div>
            <div style={{
              fontSize: 10, color: 'rgba(200,200,255,0.5)', letterSpacing: 3, marginTop: 3,
            }}>
              VELVET PERSONA
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 28px', position: 'relative', zIndex: 3 }}>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #FFD700, transparent)', opacity: 0.4 }} />
        <div style={{ margin: '0 10px', fontSize: 10, color: '#FFD700', opacity: 0.5 }}>&#9830;</div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #FFD700, transparent)', opacity: 0.4 }} />
      </div>

      {/* Tags */}
      <div style={{
        padding: '4px 28px 12px', display: 'flex', flexWrap: 'wrap', gap: 6,
        justifyContent: 'center', position: 'relative', zIndex: 3,
      }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            border: '1px solid rgba(255,215,0,0.3)', color: '#FFD700',
            padding: '3px 14px', borderRadius: 20,
            fontSize: 11, fontWeight: 400, letterSpacing: 1,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div style={{ padding: '4px 28px', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 3 }}>
        {[
          { label: '思维风格', value: thinkingStyle },
          { label: '沟通偏好', value: communicationStyle },
          { label: 'AI 协作指南', value: aiCollabGuide },
          { label: '超能力', value: superpower },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'rgba(255,215,0,0.04)', borderRadius: 6,
            padding: '8px 14px',
            border: '1px solid rgba(255,215,0,0.08)',
          }}>
            <div style={{
              fontSize: 9, color: '#FFD700', fontWeight: 600, letterSpacing: 2,
              textTransform: 'uppercase', marginBottom: 4, opacity: 0.7,
            }}>
              {item.label}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(200,200,255,0.9)', fontWeight: 400, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{ padding: '14px 28px 0', position: 'relative', zIndex: 3 }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 0 6px' }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #FFD700, transparent)', opacity: 0.2 }} />
        </div>
        <p style={{
          fontSize: 12, color: 'rgba(200,200,255,0.6)', fontStyle: 'italic',
          textAlign: 'center', lineHeight: 1.6, margin: 0,
        }}>
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '14px 28px 20px', textAlign: 'center',
        position: 'relative', zIndex: 3,
      }}>
        <div style={{ fontSize: 9, color: 'rgba(255,215,0,0.3)', fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase' }}>
          PERSONA ROYAL
        </div>
      </div>

      <OrnateCorners color="rgba(255,215,0,0.3)" />
    </div>
  );
}

// ── NEON (霓虹) ──────────────────────────────────────────────────────────────
function NeonTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0a12 0%, #0d0d1a 50%, #0a0a14 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <ScanLines color="#00ffff" opacity={0.03} />

      {/* Neon glow spots */}
      <div style={{
        position: 'absolute', top: -30, right: -30, width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(255,0,128,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -30, left: -30, width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(0,255,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top neon bar */}
      <div style={{
        height: 2, width: '100%',
        background: 'linear-gradient(90deg, #FF0080, #00FFFF, #FF0080)',
      }} />

      {/* Header */}
      <div style={{ padding: '20px 24px 12px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Avatar with neon border */}
          <div style={{
            width: 64, height: 64, borderRadius: 8,
            background: 'linear-gradient(135deg, #FF0080, #00FFFF)',
            padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: 6,
              background: '#0d0d1a', display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', fontSize: 28,
            }}>
              {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} /> : '🎭'}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: 22, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1,
            }}>
              {name}
            </div>
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: 3, marginTop: 4,
              background: 'linear-gradient(90deg, #FF0080, #00FFFF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              NEON PERSONA
            </div>
          </div>
        </div>
      </div>

      {/* Glitch line */}
      <div style={{ padding: '0 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <div style={{ flex: 2, height: 1, background: '#FF0080' }} />
          <div style={{ flex: 1, height: 1, background: '#00FFFF' }} />
          <div style={{ width: 20, height: 1, background: '#FF0080' }} />
          <div style={{ flex: 3, height: 1, background: 'rgba(0,255,255,0.3)' }} />
        </div>
      </div>

      {/* Tags */}
      <div style={{
        padding: '12px 24px', display: 'flex', flexWrap: 'wrap', gap: 6,
        position: 'relative', zIndex: 1,
      }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            border: `1px solid ${i % 2 === 0 ? '#FF0080' : '#00FFFF'}`,
            color: i % 2 === 0 ? '#FF0080' : '#00FFFF',
            padding: '3px 12px', borderRadius: 2,
            fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div style={{ padding: '4px 24px', display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', zIndex: 1 }}>
        {[
          { label: '思维风格', value: thinkingStyle, color: '#FF0080' },
          { label: '沟通偏好', value: communicationStyle, color: '#00FFFF' },
          { label: 'AI 协作指南', value: aiCollabGuide, color: '#FF0080' },
          { label: '超能力', value: superpower, color: '#00FFFF' },
        ].map((item, i) => (
          <div key={i} style={{
            background: `rgba(${item.color === '#FF0080' ? '255,0,128' : '0,255,255'},0.04)`,
            borderLeft: `2px solid ${item.color}`,
            padding: '8px 12px',
            borderRadius: '0 4px 4px 0',
          }}>
            <div style={{
              fontSize: 9, color: item.color, fontWeight: 700,
              letterSpacing: 2, textTransform: 'uppercase', marginBottom: 3, opacity: 0.8,
            }}>
              [{item.label}]
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 400, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{ padding: '12px 24px 0', position: 'relative', zIndex: 1 }}>
        <div style={{
          height: 1, marginBottom: 10,
          background: 'linear-gradient(90deg, #FF0080, transparent 50%, #00FFFF)',
          opacity: 0.3,
        }} />
        <p style={{
          fontSize: 12, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic',
          lineHeight: 1.6, margin: 0,
        }}>
          &gt; &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '14px 24px 16px', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{
          fontSize: 9, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase',
          background: 'linear-gradient(90deg, #FF0080, #00FFFF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0.5,
        }}>
          PERSONA ROYAL
        </div>
      </div>

      {/* Bottom neon bar */}
      <div style={{
        height: 2, width: '100%',
        background: 'linear-gradient(90deg, #00FFFF, #FF0080, #00FFFF)',
      }} />
    </div>
  );
}

// ── ROYAL (皇家) ─────────────────────────────────────────────────────────────
function RoyalTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #0c0c0c 0%, #1a1a1a 40%, #0c0c0c 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Subtle diamond pattern */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
      }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <pattern id="royal-diamonds" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M12 0L24 12L12 24L0 12Z" fill="none" stroke="#FFD700" strokeWidth="0.3" opacity="0.08" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#royal-diamonds)" />
        </svg>
      </div>

      {/* Gold top border */}
      <div style={{
        height: 3,
        background: 'linear-gradient(90deg, transparent, #FFD700, #FFA500, #FFD700, transparent)',
      }} />

      {/* Crown emblem area */}
      <div style={{
        padding: '20px 24px 8px', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ fontSize: 9, color: '#FFD700', letterSpacing: 5, fontWeight: 600, opacity: 0.6 }}>
          &#9733; ROYAL EDITION &#9733;
        </div>
      </div>

      {/* Header */}
      <div style={{ padding: '8px 24px 12px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Avatar with gold ornate frame */}
          <div style={{
            width: 72, height: 72, position: 'relative',
          }}>
            <div style={{
              position: 'absolute', inset: -3,
              background: 'linear-gradient(135deg, #FFD700, #FFA500, #FFD700, #FFA500)',
              transform: 'rotate(45deg)',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: '#1a1a1a', transform: 'rotate(45deg)',
            }} />
            <div style={{
              position: 'absolute', inset: 2,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', fontSize: 28,
              background: '#0c0c0c',
              transform: 'rotate(45deg)',
            }}>
              <div style={{ transform: 'rotate(-45deg)' }}>
                {avatar ? <img src={avatar} alt={name} style={{ width: 48, height: 48, objectFit: 'cover' }} /> : '🎭'}
              </div>
            </div>
          </div>
          <div style={{ marginLeft: 8 }}>
            <div style={{
              fontSize: 24, fontWeight: 300, color: '#FFD700', lineHeight: 1.1,
              letterSpacing: 2,
            }}>
              {name}
            </div>
            <div style={{
              fontSize: 10, color: 'rgba(255,215,0,0.5)', letterSpacing: 3, marginTop: 4,
              fontWeight: 600,
            }}>
              ROYAL PERSONA
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider with emblem */}
      <div style={{ padding: '4px 24px 8px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #FFD700)', opacity: 0.4 }} />
          <div style={{
            width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 8px',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path d="M8 0L10 6H16L11 9.5L13 16L8 12L3 16L5 9.5L0 6H6Z" fill="#FFD700" opacity="0.5" />
            </svg>
          </div>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #FFD700, transparent)', opacity: 0.4 }} />
        </div>
      </div>

      {/* Tags */}
      <div style={{
        padding: '0 24px 12px', display: 'flex', flexWrap: 'wrap', gap: 6,
        justifyContent: 'center', position: 'relative', zIndex: 1,
      }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.1))',
            border: '1px solid rgba(255,215,0,0.25)',
            color: '#FFD700', padding: '4px 14px', borderRadius: 2,
            fontSize: 11, fontWeight: 500, letterSpacing: 1,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
        {[
          { label: '思维风格', value: thinkingStyle },
          { label: '沟通偏好', value: communicationStyle },
          { label: 'AI 协作指南', value: aiCollabGuide },
          { label: '超能力', value: superpower },
        ].map((item, i) => (
          <div key={i} style={{
            borderLeft: '2px solid rgba(255,215,0,0.3)',
            padding: '8px 14px',
            background: 'rgba(255,215,0,0.02)',
          }}>
            <div style={{
              fontSize: 9, color: '#FFD700', fontWeight: 600, letterSpacing: 2,
              textTransform: 'uppercase', marginBottom: 4, opacity: 0.6,
            }}>
              {item.label}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 400, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{ padding: '14px 24px 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,215,0,0.3), transparent)' }} />
        </div>
        <p style={{
          fontSize: 12, color: 'rgba(255,215,0,0.5)', fontStyle: 'italic',
          textAlign: 'center', lineHeight: 1.6, margin: 0,
        }}>
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '14px 24px 16px', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ fontSize: 9, color: 'rgba(255,215,0,0.25)', fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase' }}>
          PERSONA ROYAL
        </div>
      </div>

      {/* Gold bottom border */}
      <div style={{
        height: 3,
        background: 'linear-gradient(90deg, transparent, #FFD700, #FFA500, #FFD700, transparent)',
      }} />
    </div>
  );
}

// ── REBEL (反叛) ─────────────────────────────────────────────────────────────
function RebelTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #1a1a1a 0%, #222222 50%, #1a1a1a 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Graffiti splatter accent */}
      <div style={{
        position: 'absolute', top: 10, right: 10, width: 120, height: 120,
        background: 'radial-gradient(ellipse at center, rgba(255,0,60,0.2) 0%, transparent 70%)',
        transform: 'rotate(-20deg)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 40, left: -10, width: 100, height: 100,
        background: 'radial-gradient(ellipse at center, rgba(0,200,255,0.15) 0%, transparent 70%)',
        transform: 'rotate(15deg)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '50%', right: -20, width: 80, height: 200,
        background: 'rgba(255,220,0,0.06)', transform: 'rotate(-8deg) skewX(-15deg)',
        pointerEvents: 'none',
      }} />

      <HalftonePattern color="#FFFFFF" opacity={0.03} />

      {/* "REBEL" watermark rotated */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-35deg)',
        fontSize: 80, fontWeight: 900, color: 'rgba(255,0,60,0.04)',
        letterSpacing: 20, pointerEvents: 'none', whiteSpace: 'nowrap',
        zIndex: 0,
      }}>
        REBEL
      </div>

      {/* Spray paint header bar */}
      <div style={{
        height: 60, position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(90deg, #FF003C, #FF0050, #CC0030)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(0,0,0,0.1) 4px, rgba(0,0,0,0.1) 5px)',
        }} />
        <div style={{
          position: 'absolute', bottom: -8, left: 0, right: 0, height: 16,
          background: 'linear-gradient(180deg, transparent, #1a1a1a)',
        }} />
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: '100%', position: 'relative', zIndex: 1,
        }}>
          <span style={{
            fontSize: 28, fontWeight: 900, color: '#FFFFFF', letterSpacing: 6,
            textTransform: 'uppercase', textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
          }}>
            REBEL
          </span>
        </div>
      </div>

      {/* Avatar + Name */}
      <div style={{ padding: '12px 24px 8px', display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 4,
          border: '3px solid #FF003C',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', fontSize: 24, background: '#222',
          transform: 'rotate(-3deg)',
        }}>
          {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🎭'}
        </div>
        <div>
          <div style={{
            fontSize: 22, fontWeight: 900, color: '#FFFFFF',
            letterSpacing: -0.5, lineHeight: 1.1,
          }}>
            {name}
          </div>
          <div style={{
            fontSize: 10, color: '#FF003C', fontWeight: 700,
            letterSpacing: 2, marginTop: 3,
          }}>
            BREAK FREE
          </div>
        </div>
      </div>

      {/* Tags - graffiti style */}
      <div style={{
        padding: '8px 24px 8px', display: 'flex', flexWrap: 'wrap', gap: 6,
        position: 'relative', zIndex: 1,
      }}>
        {coreTags.map((tag, i) => {
          const colors = ['#FF003C', '#00C8FF', '#FFDC00', '#FF6B00'];
          const c = colors[i % colors.length];
          return (
            <span key={i} style={{
              background: c, color: i === 2 ? '#000' : '#FFF',
              padding: '4px 12px', borderRadius: 2,
              fontSize: 12, fontWeight: 800,
              transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
              display: 'inline-block',
            }}>
              {tag}
            </span>
          );
        })}
      </div>

      {/* Stats - raw, street style */}
      <div style={{ padding: '8px 24px', display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', zIndex: 1 }}>
        {[
          { label: '思维风格', value: thinkingStyle, accent: '#FF003C' },
          { label: '沟通偏好', value: communicationStyle, accent: '#00C8FF' },
          { label: 'AI 协作指南', value: aiCollabGuide, accent: '#FFDC00' },
          { label: '超能力', value: superpower, accent: '#FF6B00' },
        ].map((item, i) => (
          <div key={i} style={{
            borderLeft: `4px solid ${item.accent}`,
            padding: '6px 12px',
            background: 'rgba(255,255,255,0.03)',
          }}>
            <div style={{
              fontSize: 10, color: item.accent, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2,
            }}>
              {item.label}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 500, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{
        margin: '8px 24px 0', padding: '10px 14px',
        background: 'rgba(255,0,60,0.08)', borderRadius: 4,
        position: 'relative', zIndex: 1,
      }}>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600, fontStyle: 'italic', lineHeight: 1.6, margin: 0 }}>
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 24px 16px', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ fontSize: 9, color: 'rgba(255,0,60,0.35)', fontWeight: 800, letterSpacing: 4, textTransform: 'uppercase' }}>
          PERSONA ROYAL
        </div>
      </div>
    </div>
  );
}

// ── ARCANA (秘术) ────────────────────────────────────────────────────────────
function ArcanaTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(170deg, #1c1810 0%, #2a2418 30%, #1c1810 60%, #18140c 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Parchment texture simulation */}
      <HalftonePattern color="#C8A86E" opacity={0.04} />

      {/* Ornate triple border */}
      <div style={{
        position: 'absolute', inset: 8,
        border: '2px solid rgba(200,168,110,0.3)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', inset: 14,
        border: '1px solid rgba(200,168,110,0.15)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      {/* Corner ornaments using SVG */}
      <OrnateCorners color="rgba(200,168,110,0.4)" />

      {/* Arcana Number */}
      <div style={{
        position: 'absolute', top: 20, right: 22, zIndex: 3,
        fontSize: 48, fontWeight: 200, color: 'rgba(200,168,110,0.08)',
        lineHeight: 1,
      }}>
        XIII
      </div>

      {/* Title area - tarot style */}
      <div style={{
        padding: '24px 30px 8px', textAlign: 'center',
        position: 'relative', zIndex: 3,
      }}>
        <div style={{
          fontSize: 8, color: 'rgba(200,168,110,0.5)', letterSpacing: 5,
          textTransform: 'uppercase', fontWeight: 600,
        }}>
          THE ARCANA OF
        </div>
      </div>

      {/* Central avatar - tarot illustration zone */}
      <div style={{
        display: 'flex', justifyContent: 'center', padding: '8px 0',
        position: 'relative', zIndex: 3,
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          border: '2px solid rgba(200,168,110,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', fontSize: 36,
          background: 'linear-gradient(180deg, rgba(200,168,110,0.08) 0%, transparent 100%)',
        }}>
          {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /> : '🎭'}
        </div>
      </div>

      {/* Name - centered, ornate */}
      <div style={{
        textAlign: 'center', padding: '6px 30px 4px',
        position: 'relative', zIndex: 3,
      }}>
        <div style={{
          fontSize: 24, fontWeight: 300, color: '#C8A86E',
          letterSpacing: 4, lineHeight: 1.2,
        }}>
          {name}
        </div>
        <div style={{
          fontSize: 9, color: 'rgba(200,168,110,0.4)', letterSpacing: 3,
          marginTop: 4,
        }}>
          ARCANA PERSONA
        </div>
      </div>

      {/* Ornate divider */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 30px', position: 'relative', zIndex: 3 }}>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(200,168,110,0.4))' }} />
        <div style={{ margin: '0 8px' }}>
          <svg width="20" height="12" viewBox="0 0 20 12">
            <path d="M0 6L5 0L10 6L15 0L20 6L15 12L10 6L5 12Z" fill="none" stroke="rgba(200,168,110,0.4)" strokeWidth="0.8" />
          </svg>
        </div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(200,168,110,0.4), transparent)' }} />
      </div>

      {/* Tags - mystical */}
      <div style={{
        padding: '0 30px 8px', display: 'flex', flexWrap: 'wrap', gap: 6,
        justifyContent: 'center', position: 'relative', zIndex: 3,
      }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            border: '1px solid rgba(200,168,110,0.25)',
            color: '#C8A86E', padding: '3px 12px', borderRadius: 20,
            fontSize: 10, fontWeight: 500, letterSpacing: 1,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats - manuscript style */}
      <div style={{ padding: '4px 30px', display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', zIndex: 3 }}>
        {[
          { label: '思维风格', value: thinkingStyle, symbol: 'I' },
          { label: '沟通偏好', value: communicationStyle, symbol: 'II' },
          { label: 'AI 协作指南', value: aiCollabGuide, symbol: 'III' },
          { label: '超能力', value: superpower, symbol: 'IV' },
        ].map((item, i) => (
          <div key={i} style={{
            padding: '6px 12px',
            borderLeft: '1px solid rgba(200,168,110,0.2)',
          }}>
            <div style={{
              fontSize: 9, color: 'rgba(200,168,110,0.5)', fontWeight: 600,
              letterSpacing: 2, marginBottom: 3,
            }}>
              <span style={{ marginRight: 6, opacity: 0.4 }}>{item.symbol}.</span>{item.label}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(240,230,210,0.8)', fontWeight: 400, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{ padding: '10px 30px 0', position: 'relative', zIndex: 3 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(200,168,110,0.2), transparent)' }} />
        </div>
        <p style={{
          fontSize: 12, color: 'rgba(200,168,110,0.5)', fontStyle: 'italic',
          textAlign: 'center', lineHeight: 1.6, margin: 0,
        }}>
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 30px 20px', textAlign: 'center',
        position: 'relative', zIndex: 3,
      }}>
        <div style={{ fontSize: 9, color: 'rgba(200,168,110,0.2)', fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase' }}>
          PERSONA ROYAL
        </div>
      </div>
    </div>
  );
}

// ── SHOWTIME (华丽处刑) ──────────────────────────────────────────────────────
function ShowtimeTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote }: ThemeRendererProps) {
  return (
    <div style={{
      width: 380, minHeight: 520, position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, #1a0000 0%, #000000 40%, #1a0000 70%, #000000 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Background explosion lines */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <svg width="380" height="600" style={{ position: 'absolute', inset: 0 }}>
          {/* Speed lines from center */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15) * Math.PI / 180;
            const x1 = 190 + Math.cos(angle) * 50;
            const y1 = 260 + Math.sin(angle) * 50;
            const x2 = 190 + Math.cos(angle) * 400;
            const y2 = 260 + Math.sin(angle) * 400;
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#FF0000" strokeWidth={i % 3 === 0 ? 2 : 0.5}
                opacity={i % 3 === 0 ? 0.12 : 0.05} />
            );
          })}
        </svg>
      </div>
      <DiagonalStripes color="#FF0000" opacity={0.04} size={16} />

      {/* Large "SHOWTIME" watermark */}
      <div style={{
        position: 'absolute', top: '35%', left: '50%',
        transform: 'translate(-50%, -50%) rotate(-15deg)',
        fontSize: 60, fontWeight: 900, color: 'rgba(255,0,0,0.06)',
        letterSpacing: 10, pointerEvents: 'none', whiteSpace: 'nowrap',
        zIndex: 0,
      }}>
        SHOWTIME
      </div>

      {/* Top bar with dynamic angle */}
      <div style={{ position: 'relative', height: 48, overflow: 'hidden' }}>
        <svg width="380" height="48" viewBox="0 0 380 48">
          <polygon points="0,0 380,0 380,36 0,48" fill="#DC0000" />
          <polygon points="0,0 380,0 380,32 0,44" fill="#FF0000" />
        </svg>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 36,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontSize: 18, fontWeight: 900, color: '#FFFFFF',
            letterSpacing: 8, textTransform: 'uppercase',
          }}>
            ALL-OUT ATTACK
          </span>
        </div>
      </div>

      {/* Avatar - dynamic, angled */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 24px 8px', position: 'relative', zIndex: 2,
      }}>
        <div style={{
          width: 70, height: 70, position: 'relative',
          transform: 'rotate(-5deg)',
        }}>
          {/* Impact frame */}
          <div style={{
            position: 'absolute', inset: -4,
            background: '#FFD700', transform: 'rotate(3deg)',
          }} />
          <div style={{
            position: 'absolute', inset: -1,
            background: '#DC0000', transform: 'rotate(1deg)',
          }} />
          <div style={{
            width: 70, height: 70, position: 'relative',
            background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', fontSize: 30,
          }}>
            {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '🎭'}
          </div>
        </div>
        <div>
          <div style={{
            fontSize: 26, fontWeight: 900, color: '#FFFFFF',
            lineHeight: 1, letterSpacing: -0.5,
            textShadow: '2px 2px 0 #DC0000',
          }}>
            {name}
          </div>
          <div style={{
            fontSize: 10, color: '#FFD700', fontWeight: 800,
            letterSpacing: 3, marginTop: 4,
          }}>
            PERSONA UNLEASHED
          </div>
        </div>
      </div>

      {/* Impact divider */}
      <div style={{ position: 'relative', height: 16, margin: '4px 0', zIndex: 2 }}>
        <svg width="380" height="16" viewBox="0 0 380 16">
          <polygon points="0,4 360,0 380,6 380,16 20,12 0,16" fill="#DC0000" opacity="0.8" />
          <polygon points="0,8 370,2 380,10 380,16 10,14 0,16" fill="#000000" />
        </svg>
      </div>

      {/* Tags - impact style */}
      <div style={{
        padding: '0 24px 8px', display: 'flex', flexWrap: 'wrap', gap: 6,
        position: 'relative', zIndex: 2,
      }}>
        {coreTags.map((tag, i) => (
          <span key={i} style={{
            background: i % 2 === 0 ? '#DC0000' : '#FFD700',
            color: i % 2 === 0 ? '#FFF' : '#000',
            padding: '4px 12px', fontSize: 11, fontWeight: 800,
            transform: `skewX(-8deg) rotate(${i % 2 === 0 ? -1 : 1}deg)`,
            display: 'inline-block',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Stats - high energy layout */}
      <div style={{ padding: '4px 24px', display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', zIndex: 2 }}>
        {[
          { label: '思维风格', value: thinkingStyle },
          { label: '沟通偏好', value: communicationStyle },
          { label: 'AI 协作指南', value: aiCollabGuide },
          { label: '超能力', value: superpower },
        ].map((item, i) => (
          <div key={i} style={{
            background: i % 2 === 0 ? 'rgba(220,0,0,0.08)' : 'rgba(255,215,0,0.05)',
            borderLeft: `3px solid ${i % 2 === 0 ? '#DC0000' : '#FFD700'}`,
            padding: '6px 12px',
          }}>
            <div style={{
              fontSize: 9, color: i % 2 === 0 ? '#DC0000' : '#FFD700',
              fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 2,
            }}>
              {item.label}
            </div>
            <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600, lineHeight: 1.5 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div style={{
        margin: '8px 24px 0', position: 'relative', zIndex: 2,
        padding: '10px 14px',
        borderTop: '2px solid #DC0000',
      }}>
        <p style={{
          fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 700,
          fontStyle: 'italic', lineHeight: 1.6, margin: 0,
          textAlign: 'center',
        }}>
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 24px 14px', textAlign: 'center',
        position: 'relative', zIndex: 2,
      }}>
        <div style={{
          fontSize: 9, fontWeight: 900, letterSpacing: 4, textTransform: 'uppercase',
          color: '#DC0000', opacity: 0.4,
        }}>
          PERSONA ROYAL
        </div>
      </div>

      {/* Bottom impact bar */}
      <div style={{ position: 'relative', height: 6 }}>
        <div style={{ height: 3, background: '#FFD700' }} />
        <div style={{ height: 3, background: '#DC0000' }} />
      </div>
    </div>
  );
}

// ─── Legacy fallback (original rounded card) ─────────────────────────────────
function LegacyTheme({ name, avatar, coreTags, thinkingStyle, communicationStyle, aiCollabGuide, superpower, quote, colorTheme }: ThemeRendererProps & { colorTheme: PersonaCardProps['colorTheme'] }) {
  const colors = themeColors[colorTheme || 'purple'];

  return (
    <div className={`w-[380px] rounded-3xl bg-gradient-to-br ${colors.bg} p-6 text-white shadow-2xl`}>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl overflow-hidden">
          {avatar ? <img src={avatar} alt={name} className="w-full h-full object-cover" /> : <span>🎭</span>}
        </div>
        <div>
          <h2 className="text-xl font-bold">{name} 的 AI 人设</h2>
          <p className="text-white/60 text-sm">Second Me x AI Persona</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-5">
        {coreTags.map((tag, i) => (
          <span key={i} className={`${colors.accent} px-3 py-1 rounded-full text-sm font-medium`}>{tag}</span>
        ))}
      </div>
      <div className="space-y-4 mb-5">
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>思维风格</div>
          <div className="font-medium">{thinkingStyle}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>沟通偏好</div>
          <div className="font-medium">{communicationStyle}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>AI 协作指南</div>
          <div className="font-medium">{aiCollabGuide}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <div className={`text-xs ${colors.text} mb-1`}>超能力</div>
          <div className="font-medium">{superpower}</div>
        </div>
      </div>
      <div className="border-t border-white/20 pt-4">
        <p className="text-white/80 italic text-sm">&ldquo;{quote}&rdquo;</p>
      </div>
      <div className="mt-4 text-center">
        <p className="text-white/40 text-xs">PERSONA ROYAL</p>
      </div>
    </div>
  );
}

// ─── Theme Renderer Map ──────────────────────────────────────────────────────

const themeRenderers: Record<string, React.FC<ThemeRendererProps>> = {
  phantom: PhantomTheme,
  velvet: VelvetTheme,
  neon: NeonTheme,
  royal: RoyalTheme,
  rebel: RebelTheme,
  arcana: ArcanaTheme,
  showtime: ShowtimeTheme,
};

// ─── Main Component ──────────────────────────────────────────────────────────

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
  cardTheme,
}: PersonaCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rendererProps: ThemeRendererProps = {
    name, avatar, coreTags, thinkingStyle, communicationStyle,
    aiCollabGuide, superpower, quote,
  };

  // If cardTheme is set and valid, use the new theme system
  const ThemeRenderer = cardTheme ? themeRenderers[cardTheme] : null;

  if (ThemeRenderer) {
    return (
      <div ref={cardRef} id="persona-card" style={{ width: 380 }}>
        <ThemeRenderer {...rendererProps} />
      </div>
    );
  }

  // Fallback to legacy renderer for backward compatibility
  return (
    <div ref={cardRef} id="persona-card">
      <LegacyTheme {...rendererProps} colorTheme={colorTheme} />
    </div>
  );
}
