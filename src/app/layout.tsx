import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI 人设卡片 | Second Me',
  description: '用 Second Me 生成你的专属 AI 人设卡片，一张卡片让 AI 秒懂你',
  openGraph: {
    title: 'AI 人设卡片',
    description: '用 Second Me 生成你的专属 AI 人设',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
