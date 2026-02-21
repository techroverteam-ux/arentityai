'use client';

export default function LandingPage({ onEnterChat }: { onEnterChat: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1419] via-[#1a1f29] to-[#0f1419] overflow-y-auto">
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="mb-8">
          <h1 className="text-7xl font-bold text-white mb-6">AREntity AI</h1>
          <p className="text-3xl text-[#0969da] font-semibold mb-4">Production-Ready AI Code Assistant</p>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Amazon Q-style assistant powered by FREE LLM providers</p>
        </div>
        <button onClick={onEnterChat} className="bg-[#0969da] hover:bg-[#0860ca] text-white text-2xl font-bold px-16 py-5 rounded-lg transition-all transform hover:scale-105 shadow-2xl mb-16">
          Launch Chat Assistant →
        </button>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Core Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1a1f29] border-2 border-[#0969da] rounded-lg p-6 hover:scale-105 transition-transform">
            <div className="text-5xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-white mb-3">Smart Context</h3>
            <p className="text-gray-400">RAG-based retrieval understands your entire project</p>
          </div>
          <div className="bg-[#1a1f29] border-2 border-[#0969da] rounded-lg p-6 hover:scale-105 transition-transform">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-white mb-3">FREE LLMs</h3>
            <p className="text-gray-400">OpenRouter & Ollama with zero cost</p>
          </div>
          <div className="bg-[#1a1f29] border-2 border-[#0969da] rounded-lg p-6 hover:scale-105 transition-transform">
            <div className="text-5xl mb-4">🔌</div>
            <h3 className="text-xl font-bold text-white mb-3">Plug & Play</h3>
            <p className="text-gray-400">Works with any codebase instantly</p>
          </div>
          <div className="bg-[#1a1f29] border-2 border-[#0969da] rounded-lg p-6 hover:scale-105 transition-transform">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-white mb-3">Secure</h3>
            <p className="text-gray-400">API keys protected, code stays private</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Technical Architecture</h2>
        <div className="max-w-5xl mx-auto bg-[#1a1f29] border border-[#2d3748] rounded-lg p-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white px-4 py-2 rounded font-bold min-w-[200px] text-center">Frontend</div>
              <div className="text-gray-300">Next.js 14 + Tailwind CSS + TypeScript</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white px-4 py-2 rounded font-bold min-w-[200px] text-center">Backend</div>
              <div className="text-gray-300">Node.js + Express + TypeScript</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white px-4 py-2 rounded font-bold min-w-[200px] text-center">LLM Providers</div>
              <div className="text-gray-300">OpenRouter / Ollama</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white px-4 py-2 rounded font-bold min-w-[200px] text-center">Context Engine</div>
              <div className="text-gray-300">RAG Service + Project Loader</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white px-4 py-2 rounded font-bold min-w-[200px] text-center">Deployment</div>
              <div className="text-gray-300">Docker + Docker Compose</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white text-center mb-12">How It Works</h2>
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="bg-[#1a1f29] border-l-4 border-[#0969da] p-6 rounded">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">1</div>
              <div>
                <h3 className="text-xl font-bold text-white">User asks question</h3>
                <p className="text-gray-400">Type your question in the chat interface</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1f29] border-l-4 border-[#0969da] p-6 rounded">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">2</div>
              <div>
                <h3 className="text-xl font-bold text-white">Project Loader scans files</h3>
                <p className="text-gray-400">Loads all code files (ignores node_modules, .git)</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1f29] border-l-4 border-[#0969da] p-6 rounded">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">3</div>
              <div>
                <h3 className="text-xl font-bold text-white">RAG retrieves relevant code</h3>
                <p className="text-gray-400">Finds top 5 most relevant files</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1f29] border-l-4 border-[#0969da] p-6 rounded">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">4</div>
              <div>
                <h3 className="text-xl font-bold text-white">Context injection</h3>
                <p className="text-gray-400">Combines system prompt + context + question</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1f29] border-l-4 border-[#0969da] p-6 rounded">
            <div className="flex items-center gap-4">
              <div className="bg-[#0969da] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">5</div>
              <div>
                <h3 className="text-xl font-bold text-white">LLM generates response</h3>
                <p className="text-gray-400">Returns contextual answer</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Use Cases</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <h3 className="text-2xl font-bold text-[#0969da] mb-4">💡 Code Understanding</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Explain how authentication works</li>
              <li>• What does the RAG service do?</li>
              <li>• Show me all API endpoints</li>
            </ul>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <h3 className="text-2xl font-bold text-[#0969da] mb-4">🚀 Feature Development</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Add new user registration endpoint</li>
              <li>• Implement password reset</li>
              <li>• Create new React component</li>
            </ul>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <h3 className="text-2xl font-bold text-[#0969da] mb-4">🐛 Debugging</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Why is login failing?</li>
              <li>• Find security issues</li>
              <li>• Check for memory leaks</li>
            </ul>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <h3 className="text-2xl font-bold text-[#0969da] mb-4">📝 Code Review</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Review database queries</li>
              <li>• Check performance issues</li>
              <li>• Suggest improvements</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <div className="text-4xl font-bold text-[#0969da] mb-2">100%</div>
            <div className="text-gray-400">TypeScript</div>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <div className="text-4xl font-bold text-[#0969da] mb-2">FREE</div>
            <div className="text-gray-400">LLM Options</div>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <div className="text-4xl font-bold text-[#0969da] mb-2">5min</div>
            <div className="text-gray-400">Setup Time</div>
          </div>
          <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-6">
            <div className="text-4xl font-bold text-[#0969da] mb-2">29</div>
            <div className="text-gray-400">Files Created</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Accelerate Your Development?</h2>
        <button onClick={onEnterChat} className="bg-[#0969da] hover:bg-[#0860ca] text-white text-2xl font-bold px-16 py-5 rounded-lg transition-all transform hover:scale-105 shadow-2xl">
          Start Using AREntity AI →
        </button>
        <p className="text-gray-400 mt-6">No credit card required • Free tier available • Open source</p>
      </div>

      <div className="border-t border-[#2d3748] py-8">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>Built with ❤️ for developers | MIT License | Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
