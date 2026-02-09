import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Persona Royal | AI 人设卡片',
  description: '用 Second Me 生成你的专属 AI 人设卡片 — Persona 5 Royal 风格',
  openGraph: {
    title: 'Persona Royal | AI 人设卡片',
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-p5r-black text-p5r-white">
        {children}
      </body>
    </html>
  );
}
