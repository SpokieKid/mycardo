import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-8">
      <div className="max-w-md text-center">
        {/* Logo */}
        <div className="text-6xl mb-6">🎭</div>
        
        {/* Title */}
        <h1 className="text-4xl font-bold text-white mb-4">
          AI 人设卡片
        </h1>
        <p className="text-gray-300 text-lg mb-8">
          用 Second Me 生成你的专属 AI 人设<br/>
          一张卡片，让 AI 秒懂你
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-10 text-sm">
          <div className="bg-white/5 rounded-xl p-4">
            <div className="text-2xl mb-2">🧠</div>
            <div className="text-gray-400">思维风格</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4">
            <div className="text-2xl mb-2">💬</div>
            <div className="text-gray-400">沟通偏好</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-gray-400">独特优势</div>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/api/auth/login"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25"
        >
          <span>🚀</span>
          <span>用 Second Me 生成</span>
        </Link>

        <p className="text-gray-500 text-sm mt-4">
          需要授权 Second Me 读取你的 context
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 text-gray-600 text-sm">
        Second Me A2A Hackathon 2026
      </footer>
    </main>
  );
}
