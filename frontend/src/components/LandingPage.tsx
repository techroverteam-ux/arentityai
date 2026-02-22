'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useEffect, useState } from 'react';
import { Rocket, BarChart3, Target, Search, AlertTriangle, Building2, Package, FileText, Shield, Zap, Briefcase, Users, TestTube, Code, Calendar, Link2, Eye, CheckCircle, Activity, Sun, Moon, Sparkles, Settings, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function LandingPage({ onEnterChat }: { onEnterChat: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={theme === 'dark' ? 'bg-[#0F172A]' : 'bg-white'}>
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? (theme === 'dark' ? 'bg-[#0F172A]/95 backdrop-blur-lg shadow-xl' : 'bg-white/95 backdrop-blur-lg shadow-xl') : ''}`}>
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
              <Shield className="text-white w-8 h-8" />
            </div>
            <div>
              <span className="text-3xl font-black bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                AREntity AI
              </span>
              <div className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>SDLC Governance Platform</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className={`p-2 rounded-lg transition-all ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </button>
            <button onClick={onEnterChat} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all shadow-lg">
              Request Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-indigo-600/10 animate-gradient-slow"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center mb-12 animate-fade-in">
            <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
              <span className="text-blue-500 font-bold flex items-center gap-2 justify-center"><Rocket className="w-5 h-5" /> Next-Gen SDLC Intelligence</span>
            </div>
            <h1 className={`text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <span className="bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">AREntity AI</span>
            </h1>
            <p className={`text-2xl md:text-3xl font-bold mb-4 animate-slide-up animation-delay-200 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
              AI-Powered SDLC Governance & Impact Intelligence
            </p>
            <p className={`text-lg mb-8 leading-relaxed max-w-3xl mx-auto animate-slide-up animation-delay-400 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Transform development oversight with structured role-based intelligence. Manage end-to-end software governance with traceability, impact visibility, and SBOM integration.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-slide-up animation-delay-600">
              <button onClick={onEnterChat} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-black rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-110 transition-all shadow-2xl hover:shadow-blue-500/50 flex items-center gap-3">
                <Rocket className="w-5 h-5" /> Launch Platform
              </button>
              <button onClick={onEnterChat} className={`px-8 py-4 text-lg font-black rounded-xl border-2 transition-all transform hover:scale-105 flex items-center gap-3 ${theme === 'dark' ? 'border-blue-500 text-blue-400 hover:bg-blue-500/10' : 'border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                <BarChart3 className="w-5 h-5" /> View Demo
              </button>
            </div>
          </div>

          {/* Animated Dashboard */}
          <div className={`max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl border transform hover:scale-105 transition-all duration-500 animate-fade-in animation-delay-800 ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className={`px-6 py-4 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse animation-delay-200"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse animation-delay-400"></div>
                </div>
                <span className={`ml-4 text-sm font-mono ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Impact Intelligence Dashboard</span>
              </div>
              <span className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>Real-time code impact analysis</span>
            </div>
            <div className="p-8 grid grid-cols-3 gap-6">
              <div className={`col-span-2 rounded-lg p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Impact Heatmap</h3>
                    <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Shows which code modules are affected by changes</p>
                  </div>
                  <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-bold animate-pulse">HIGH RISK</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    {name: 'Auth', risk: 'high'},
                    {name: 'API', risk: 'low'},
                    {name: 'DB', risk: 'low'},
                    {name: 'UI', risk: 'medium'},
                    {name: 'Auth', risk: 'high'},
                    {name: 'Routes', risk: 'low'},
                    {name: 'Models', risk: 'medium'},
                    {name: 'Utils', risk: 'low'},
                    {name: 'Config', risk: 'medium'},
                    {name: 'Tests', risk: 'low'},
                    {name: 'Hooks', risk: 'high'},
                    {name: 'Store', risk: 'low'},
                    {name: 'Types', risk: 'low'},
                    {name: 'Styles', risk: 'low'},
                    {name: 'Assets', risk: 'medium'},
                    {name: 'Docs', risk: 'low'}
                  ].map((module, i) => (
                    <div 
                      key={i} 
                      className={`h-12 rounded transition-all duration-500 hover:scale-110 cursor-pointer flex items-center justify-center text-xs font-bold shadow-md ${
                        module.risk === 'high' 
                          ? theme === 'dark' ? 'bg-red-500/30 hover:bg-red-500/50 text-red-200' : 'bg-red-500/70 hover:bg-red-500/90 text-white' 
                          : module.risk === 'medium' 
                          ? theme === 'dark' ? 'bg-yellow-500/30 hover:bg-yellow-500/50 text-yellow-200' : 'bg-yellow-500/70 hover:bg-yellow-500/90 text-white'
                          : theme === 'dark' ? 'bg-green-500/30 hover:bg-green-500/50 text-green-200' : 'bg-green-500/70 hover:bg-green-500/90 text-white'
                      }`} 
                      style={{animationDelay: `${i * 50}ms`}}
                      title={`${module.name} - ${module.risk} risk`}
                    >
                      {module.name}
                    </div>
                  ))}
                </div>
                <div className={`mt-3 flex items-center gap-4 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-500/50 rounded"></div>
                    <span>High Impact (3)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-yellow-500/50 rounded"></div>
                    <span>Medium (3)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500/50 rounded"></div>
                    <span>Low (10)</span>
                  </div>
                </div>
              </div>
              <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <h3 className={`font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Risk Grading</h3>
                <p className={`text-xs mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Code quality & compliance scores</p>
                <div className="space-y-3">
                  {[{grade: 'A', count: 12, color: 'green', desc: 'Excellent'}, {grade: 'B', count: 8, color: 'blue', desc: 'Good'}, {grade: 'C', count: 5, color: 'yellow', desc: 'Fair'}, {grade: 'D', count: 3, color: 'red', desc: 'Needs Review'}].map((item, i) => (
                    <div key={i} className="animate-slide-right" style={{animationDelay: `${i * 100}ms`}}>
                      <div className="flex justify-between items-center mb-1">
                        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>Grade {item.grade}</span>
                        <span className={`px-2 py-1 bg-${item.color}-500 text-white rounded text-xs font-bold`}>{item.count}</span>
                      </div>
                      <div className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={`px-6 py-3 border-t ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                💡 <strong>Purpose:</strong> This dashboard analyzes code changes in real-time to show which modules are impacted, helping teams understand risk before deployment and make informed decisions about testing and rollout strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-right {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-gradient { background-size: 200% 200%; animation: gradient 3s ease infinite; }
        .animate-gradient-slow { background-size: 400% 400%; animation: gradient 15s ease infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-slide-up { animation: slide-up 1s ease-out; }
        .animate-slide-right { animation: slide-right 0.8s ease-out; }
        .animate-scale-in { animation: scale-in 0.8s ease-out; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
      `}</style>

      {/* Central Governance */}
      <section id="features" className={`py-16 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className={`text-4xl font-black mb-4 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Target className="w-10 h-10 text-blue-500" /> Central Governance Control
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Unified visibility across all roles
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {name: 'Business', Icon: Briefcase, color: 'from-blue-500 to-cyan-500'},
              {name: 'Managers', Icon: Users, color: 'from-purple-500 to-pink-500'},
              {name: 'QA/QC', Icon: TestTube, color: 'from-green-500 to-emerald-500'},
              {name: 'Developers', Icon: Code, color: 'from-orange-500 to-red-500'},
            ].map((role, idx) => (
              <div key={idx} className={`text-center p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white shadow-lg`}>
                  <role.Icon className="w-8 h-8" />
                </div>
                <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Intelligence */}
      <section id="integrations" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className={`text-4xl font-black text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Role-Based Intelligence
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[
              {
                Icon: Building2,
                title: 'Business Layer',
                gradient: 'from-blue-500 to-cyan-500',
                items: ['Define scope', 'Track requirements', 'Monitor risk', 'Version control'],
              },
              {
                Icon: Users,
                title: 'Manager Oversight',
                gradient: 'from-purple-500 to-pink-500',
                items: ['Impact visibility', 'Risk categorization', 'Cost estimation', 'Feature tracking'],
              },
              {
                Icon: TestTube,
                title: 'QA/QC Validation',
                gradient: 'from-green-500 to-emerald-500',
                items: ['Test case tracking', 'Dependency mapping', 'Compliance grading', 'Quality assurance'],
              },
              {
                Icon: Code,
                title: 'Developer Intelligence',
                gradient: 'from-orange-500 to-red-500',
                items: ['Module visibility', 'Impact analysis', 'Risk awareness', 'Compliance scoring'],
              }
            ].map((role, idx) => (
              <div key={idx} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-lg`}>
                    <role.Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.title}</h3>
                </div>
                <ul className="space-y-2">
                  {role.items.map((item, i) => (
                    <li key={i} className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export & Code Generation */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-orange-900/20 to-red-900/20' : 'bg-gradient-to-br from-orange-50 to-red-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <FileText className="w-12 h-12 text-orange-500 animate-pulse" /> Export & Code Generation Engine
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Generate reports and write code directly to your project files
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Export Reports */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Report Export</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-orange-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-orange-500 font-mono">/api/export-report</code>
                  </div>
                  <p className="text-xs mb-3">Export analysis reports in multiple formats</p>
                  <div className="flex flex-wrap gap-2">
                    {['TXT', 'MD', 'JSON'].map((format, i) => (
                      <span key={i} className="px-3 py-1 bg-orange-500/20 text-orange-500 rounded-full text-xs font-bold">{format}</span>
                    ))}
                  </div>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-green-900/30 border border-green-500/30' : 'bg-green-50 border border-green-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Auto-Download</span>
                  </div>
                  <p className="text-xs">Reports automatically download with timestamp</p>
                </div>
              </div>
            </div>

            {/* Code Generation */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Code Writer</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-red-500 font-mono">/api/write-code</code>
                  </div>
                  <p className="text-xs mb-3">Write AI-generated code directly to files</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <span className="text-xs">Path traversal protection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs">Auto-create directories</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-500" />
                      <span className="text-xs">Append or overwrite modes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Library Templates */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-purple-900/20 to-pink-900/20' : 'bg-gradient-to-br from-purple-50 to-pink-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Package className="w-12 h-12 text-purple-500 animate-pulse" /> Pre-Approved Code Library
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Enterprise-grade code templates for rapid development
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {name: 'REST API Controller', category: 'API', icon: Link2, color: 'blue'},
                {name: 'JWT Authentication', category: 'Security', icon: Shield, color: 'green'},
                {name: 'Exception Handler', category: 'Error Handling', icon: AlertTriangle, color: 'yellow'},
                {name: 'Logging Utility', category: 'Logging', icon: FileText, color: 'purple'},
                {name: 'Database Repository', category: 'Data Access', icon: Package, color: 'indigo'},
                {name: 'Custom Templates', category: 'User-Defined', icon: Code, color: 'pink'}
              ].map((template, i) => (
                <div key={i} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all animate-scale-in`} style={{animationDelay: `${i * 100}ms`}}>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-${template.color}-500 to-${template.color}-600 flex items-center justify-center mb-4 shadow-lg`}>
                    <template.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={`font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{template.name}</h3>
                  <span className={`text-xs px-3 py-1 rounded-full bg-${template.color}-500/20 text-${template.color}-500`}>{template.category}</span>
                </div>
              ))}
            </div>

            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-6 h-6 text-purple-500" />
                <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Template API Endpoints</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-bold">GET</span>
                    <code className="text-purple-500 font-mono text-sm">/api/library/templates</code>
                  </div>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Retrieve all approved templates</p>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-purple-500 font-mono text-sm">/api/library/templates</code>
                  </div>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Add custom templates for approval</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* File Upload & Context Management */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-cyan-900/20 to-blue-900/20' : 'bg-gradient-to-br from-cyan-50 to-blue-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <FileText className="w-12 h-12 text-cyan-500 animate-pulse" /> Intelligent File Upload System
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Upload user stories, manage project context, and track file history
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* User Story Upload */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>User Story Upload</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-cyan-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-cyan-500 font-mono">/api/upload/userstory</code>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs">Supports .docx format</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs">Auto-validation of content</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs">Text extraction with Mammoth</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs">Organization tracking</span>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-blue-900/30 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-blue-500" />
                    <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Smart Validation</span>
                  </div>
                  <p className="text-xs">Checks for user story keywords: requirements, features, acceptance criteria</p>
                </div>
              </div>
            </div>

            {/* Context Management */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Context Manager</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="mb-3 font-semibold">Available Endpoints:</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">POST</span>
                      <code className="text-blue-500 font-mono text-xs">/api/upload</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">POST</span>
                      <code className="text-blue-500 font-mono text-xs">/api/add-path</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-bold">GET</span>
                      <code className="text-blue-500 font-mono text-xs">/api/context/:user</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold">DEL</span>
                      <code className="text-blue-500 font-mono text-xs">/api/context/:user/file</code>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="mb-2 font-semibold">Features:</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-xs">Multi-file upload (10MB limit)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-xs">Project path management</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-xs">Per-user context isolation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-xs">File history tracking</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Model AI Architecture */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-indigo-900/20 to-purple-900/20' : 'bg-gradient-to-br from-indigo-50 to-purple-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Sparkles className="w-12 h-12 text-purple-500 animate-pulse" /> Multi-Model AI Architecture
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Flexible LLM integration supporting multiple AI providers for optimal performance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {/* Groq Provider */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border-2 border-orange-500/30' : 'bg-white border-2 border-orange-200'} shadow-2xl transform hover:scale-105 transition-all hover:shadow-orange-500/50 animate-slide-up`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg animate-pulse">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Groq</h3>
                  <span className="text-xs text-orange-500 font-bold">Ultra-Fast Inference</span>
                </div>
              </div>
              <div className={`space-y-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-500" />
                  <span>Model: <code className="text-orange-500 font-mono">llama-3.1-8b-instant</code></span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-500" />
                  <span>Speed: <span className="font-bold text-green-500">500+ tokens/sec</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                  <span>Best for: Real-time analysis</span>
                </div>
              </div>
            </div>

            {/* OpenRouter Provider */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border-2 border-blue-500/30' : 'bg-white border-2 border-blue-200'} shadow-2xl transform hover:scale-105 transition-all hover:shadow-blue-500/50 animate-slide-up animation-delay-200`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg animate-pulse animation-delay-200">
                  <Link2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>OpenRouter</h3>
                  <span className="text-xs text-blue-500 font-bold">Multi-Model Access</span>
                </div>
              </div>
              <div className={`space-y-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-blue-500" />
                  <span>Access to <span className="font-bold">50+ models</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-500" />
                  <span>GPT-4, Claude, Gemini support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-500" />
                  <span>Best for: Complex reasoning</span>
                </div>
              </div>
            </div>

            {/* Ollama Provider */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border-2 border-green-500/30' : 'bg-white border-2 border-green-200'} shadow-2xl transform hover:scale-105 transition-all hover:shadow-green-500/50 animate-slide-up animation-delay-400`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg animate-pulse animation-delay-400">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Ollama</h3>
                  <span className="text-xs text-green-500 font-bold">On-Premise Security</span>
                </div>
              </div>
              <div className={`space-y-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Model: <code className="text-green-500 font-mono">deepseek-coder</code></span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span>100% data privacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-500" />
                  <span>Best for: Secure environments</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Processing Pipeline */}
          <div className={`max-w-5xl mx-auto p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
            <h3 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Settings className="w-6 h-6 text-purple-500" /> AI Processing Pipeline
            </h3>
            <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
              {[
                {step: '1', name: 'User Query', icon: Users, color: 'blue'},
                {step: '2', name: 'RAG Context', icon: Search, color: 'purple'},
                {step: '3', name: 'SBOM Scan', icon: Package, color: 'indigo'},
                {step: '4', name: 'Security Check', icon: Shield, color: 'red'},
                {step: '5', name: 'LLM Processing', icon: Sparkles, color: 'yellow'},
                {step: '6', name: 'Response', icon: CheckCircle, color: 'green'}
              ].map((stage, i) => (
                <div key={i} className="flex items-center gap-4 animate-slide-right" style={{animationDelay: `${i * 150}ms`}}>
                  <div className="text-center">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${stage.color}-500 to-${stage.color}-600 flex items-center justify-center shadow-lg mb-2 animate-bounce`} style={{animationDelay: `${i * 200}ms`}}>
                      <stage.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{stage.step}</div>
                    <div className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{stage.name}</div>
                  </div>
                  {i < 5 && <div className="text-2xl text-blue-500 animate-pulse">→</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Backend Activity Monitor */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Activity className="w-12 h-12 text-green-500 animate-pulse" /> Live Backend Intelligence
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Real-time code analysis and impact intelligence happening in our backend
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* RAG Service Activity */}
            <div className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>RAG Service</h3>
                  <span className="text-xs text-green-500 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Active</span>
                </div>
              </div>
              <div className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-start gap-2">
                  <Code className="w-4 h-4 text-blue-500 mt-0.5" />
                  <span>Analyzing: <code className="text-blue-500">ProjectLoader.ts</code></span>
                </div>
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-purple-500 mt-0.5" />
                  <span>Context retrieved: 5 relevant files</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span>Impact score: <span className="font-bold text-green-500">92%</span></span>
                </div>
              </div>
            </div>

            {/* SBOM Service Activity */}
            <div className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>SBOM Tracker</h3>
                  <span className="text-xs text-green-500 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Scanning</span>
                </div>
              </div>
              <div className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-start gap-2">
                  <Package className="w-4 h-4 text-indigo-500 mt-0.5" />
                  <span>Dependencies found: <span className="font-bold">156</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5" />
                  <span>Vulnerabilities: <span className="font-bold text-yellow-500">3 medium</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-green-500 mt-0.5" />
                  <span>Compliance: <span className="font-bold text-green-500">Passed</span></span>
                </div>
              </div>
            </div>

            {/* Security Service Activity */}
            <div className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Security Scanner</h3>
                  <span className="text-xs text-green-500 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Monitoring</span>
                </div>
              </div>
              <div className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-start gap-2">
                  <Eye className="w-4 h-4 text-red-500 mt-0.5" />
                  <span>Files scanned: <span className="font-bold">42</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span>Security score: <span className="font-bold text-green-500">A+</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <Settings className="w-4 h-4 text-blue-500 mt-0.5" />
                  <span>Policy checks: <span className="font-bold text-blue-500">All passed</span></span>
                </div>
              </div>
            </div>

            {/* Project Loader Activity */}
            <div className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Project Loader</h3>
                  <span className="text-xs text-green-500 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Loading</span>
                </div>
              </div>
              <div className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-purple-500 mt-0.5" />
                  <span>Code files: <span className="font-bold">28 TypeScript</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-pink-500 mt-0.5" />
                  <span>Modules mapped: <span className="font-bold">12</span></span>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-yellow-500 mt-0.5" />
                  <span>Load time: <span className="font-bold text-yellow-500">1.2s</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Code Example */}
          <div className={`mt-12 max-w-4xl mx-auto p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-6 h-6 text-blue-500" />
              <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Live Code Analysis Example</h3>
            </div>
            <div className={`p-4 rounded-lg font-mono text-sm ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                <span className="text-purple-500">// Backend Service:</span> RAGService.ts<br/>
                <span className="text-blue-500">async</span> <span className="text-yellow-500">retrieveContext</span>(<span className="text-orange-500">query</span>: <span className="text-green-500">string</span>) {'{'}<br/>
                &nbsp;&nbsp;<span className="text-gray-500">// Analyzing project structure...</span><br/>
                &nbsp;&nbsp;<span className="text-blue-500">const</span> relevantFiles = <span className="text-blue-500">await</span> <span className="text-yellow-500">this</span>.projectLoader.<span className="text-yellow-500">loadFiles</span>();<br/>
                &nbsp;&nbsp;<span className="text-blue-500">const</span> impactScore = <span className="text-yellow-500">this</span>.<span className="text-yellow-500">calculateImpact</span>(relevantFiles);<br/>
                &nbsp;&nbsp;<span className="text-blue-500">return</span> {'{'} files: relevantFiles, score: impactScore {'}'};<br/>
                {'}'}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Processing in real-time</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Response time: 0.8s</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Chat Processing */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-blue-900/20 to-cyan-900/20' : 'bg-gradient-to-br from-blue-50 to-cyan-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Activity className="w-12 h-12 text-cyan-500 animate-pulse" /> Real-Time Chat Processing Engine
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Streaming responses with role-based intelligence and context-aware analysis
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Chat Routes */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Chat Routes</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-cyan-500 font-mono">/api/chat</code>
                  </div>
                  <p className="text-xs">Main chat endpoint with streaming SSE responses</p>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-cyan-500 font-mono">/api/reload-project</code>
                  </div>
                  <p className="text-xs">Reload project files and refresh context</p>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-purple-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-cyan-500 font-mono">/api/sbom-scan</code>
                  </div>
                  <p className="text-xs">Trigger SBOM analysis with real-time progress</p>
                </div>
              </div>
            </div>

            {/* Role-Based Prompts */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>System Prompts</h3>
              </div>
              <div className="space-y-3">
                {[
                  {role: 'Developer', color: 'orange', features: ['Code comparison', 'Impact analysis', 'Security scan']},
                  {role: 'QA/QC', color: 'green', features: ['Test cases (XML)', 'Coverage analysis', 'Regression tests']},
                  {role: 'Manager', color: 'purple', features: ['Risk scores', 'Effort estimation', 'Resource planning']},
                  {role: 'Business', color: 'blue', features: ['User stories', 'Acceptance criteria', 'Feature tracking']}
                ].map((role, i) => (
                  <div key={i} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} animate-slide-right`} style={{animationDelay: `${i * 100}ms`}}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-3 h-3 rounded-full bg-${role.color}-500 animate-pulse`}></div>
                      <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.role}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {role.features.map((feature, j) => (
                        <span key={j} className={`text-xs px-2 py-1 rounded bg-${role.color}-500/20 text-${role.color}-500`}>{feature}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Streaming Response Demo */}
          <div className={`mt-12 max-w-4xl mx-auto p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-green-500 animate-pulse" />
              <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Server-Sent Events (SSE) Streaming</h3>
            </div>
            <div className={`p-6 rounded-lg font-mono text-sm ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} space-y-2`}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}>event: progress</span>
              </div>
              <div className={`ml-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>data: {'{"message": "AREntity AI analyzing..."}'}</div>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse animation-delay-200"></div>
                <span className={theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}>event: progress</span>
              </div>
              <div className={`ml-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>data: {'{"message": "Running SBOM analysis..."}'}</div>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse animation-delay-400"></div>
                <span className={theme === 'dark' ? 'text-green-400' : 'text-green-600'}>event: complete</span>
              </div>
              <div className={`ml-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>data: {'{"response": "Analysis complete", "followUpSuggestions": []}'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Audit Trail */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-green-900/20 to-emerald-900/20' : 'bg-gradient-to-br from-green-50 to-emerald-50'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Shield className="w-12 h-12 text-green-500 animate-pulse" /> Compliance & Audit Trail System
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Enterprise-grade tracking and compliance monitoring built into every interaction
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Compliance Routes */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Compliance API</h3>
              </div>
              <div className={`space-y-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-bold">GET</span>
                    <code className="text-green-500 font-mono">/api/compliance/metrics/:user</code>
                  </div>
                  <p className="text-xs">Retrieve compliance scores and audit trail</p>
                </div>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">POST</span>
                    <code className="text-green-500 font-mono">/api/compliance/track</code>
                  </div>
                  <p className="text-xs">Log user actions for audit trail</p>
                </div>
              </div>
              <div className={`mt-6 p-4 rounded-lg ${theme === 'dark' ? 'bg-green-900/30 border border-green-500/30' : 'bg-green-50 border border-green-200'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Real-time Tracking</span>
                </div>
                <p className="text-xs">Every action logged with timestamp, user, and context</p>
              </div>
            </div>

            {/* Audit Trail Example */}
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Audit Trail</h3>
              </div>
              <div className="space-y-3">
                {[
                  {action: 'Code analysis completed', time: 'Just now', user: 'dev@company.com', status: 'success'},
                  {action: 'User story uploaded', time: '1 hour ago', user: 'manager@company.com', status: 'success'},
                  {action: 'Security scan passed', time: '2 hours ago', user: 'qa@company.com', status: 'success'},
                  {action: 'SBOM analysis triggered', time: '3 hours ago', user: 'dev@company.com', status: 'success'}
                ].map((log, i) => (
                  <div key={i} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} animate-slide-right`} style={{animationDelay: `${i * 100}ms`}}>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse" style={{animationDelay: `${i * 200}ms`}}></div>
                      <div className="flex-1">
                        <div className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{log.action}</div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{log.user} • {log.time}</div>
                      </div>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compliance Metrics */}
          <div className={`mt-12 max-w-4xl mx-auto p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-2xl`}>
            <h3 className={`text-2xl font-bold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Live Compliance Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {label: 'Compliance Score', value: '85%', icon: Target, color: 'blue'},
                {label: 'Security Issues', value: '3', icon: AlertTriangle, color: 'yellow'},
                {label: 'Code Quality', value: '92%', icon: CheckCircle, color: 'green'},
                {label: 'SBOM Vulnerabilities', value: '2', icon: Package, color: 'red'}
              ].map((metric, i) => (
                <div key={i} className={`text-center p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} animate-scale-in`} style={{animationDelay: `${i * 100}ms`}}>
                  <metric.icon className={`w-8 h-8 mx-auto mb-3 text-${metric.color}-500`} />
                  <div className={`text-3xl font-black mb-1 text-${metric.color}-500`}>{metric.value}</div>
                  <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SBOM Integration */}
      <section id="sbom" className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-6 animate-fade-in">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg animate-pulse">
                📦
              </div>
              <h2 className={`text-5xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Integrated SBOM Intelligence
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="animate-slide-right">
                <ul className="space-y-4">
                  {[
                    {text: 'Weekly SBOM tracking', Icon: Calendar},
                    {text: 'Dependency graph monitoring', Icon: Link2},
                    {text: 'Third-party package visibility', Icon: Eye},
                    {text: 'Security risk identification', Icon: Shield},
                    {text: 'Regulatory compliance alignment', Icon: CheckCircle}
                  ].map((item, i) => (
                    <li key={i} className={`flex items-start gap-3 text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} animate-slide-right`} style={{animationDelay: `${i * 100}ms`}}>
                      <item.Icon className="w-7 h-7 text-blue-500 flex-shrink-0" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-2xl border-2 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'} animate-fade-in animation-delay-400`}>
                <h3 className={`font-bold mb-4 text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🔍 Dependency Graph</h3>
                <div className="space-y-3">
                  {[
                    { name: 'express@4.18.2', status: 'safe', deps: 12 },
                    { name: 'typescript@5.0.4', status: 'safe', deps: 8 },
                    { name: 'axios@1.4.0', status: 'vulnerable', deps: 5 },
                    { name: 'react@18.2.0', status: 'safe', deps: 15 },
                    { name: 'next@14.0.4', status: 'safe', deps: 22 }
                  ].map((pkg, i) => (
                    <div key={i} className="animate-slide-right" style={{animationDelay: `${i * 100}ms`}}>
                      <div className="flex items-center gap-3 mb-1">
                        <div className={`w-4 h-4 rounded-full ${pkg.status === 'vulnerable' ? 'bg-red-500 animate-pulse' : 'bg-green-500'} shadow-lg`}></div>
                        <code className={`text-sm font-mono ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>{pkg.name}</code>
                      </div>
                      <div className={`ml-7 flex items-center gap-2 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        <span>{pkg.deps} dependencies</span>
                        <span>•</span>
                        <span className={pkg.status === 'vulnerable' ? 'text-red-500 font-bold' : 'text-green-500'}>{
                          pkg.status === 'vulnerable' ? '⚠️ CVE-2023-1234' : '✓ Secure'
                        }</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Governance */}
      <section id="risk-analysis" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Requirements Governance
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <h3 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                ⚙️ Functional Requirements
              </h3>
              <ul className="space-y-3">
                {['Structured capture', 'Requirement-to-code mapping', 'Direct module linking', 'Audit-ready documentation'].map((item, i) => (
                  <li key={i} className={`flex items-start gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span className="text-blue-500">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl`}>
              <h3 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                🛡️ Non-Functional Control
              </h3>
              <ul className="space-y-3">
                {['Security validation', 'Performance monitoring', 'Scalability compliance', 'Code integrity checks', 'Policy enforcement'].map((item, i) => (
                  <li key={i} className={`flex items-start gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span className="text-blue-500">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Outputs */}
      <section id="compliance" className={`py-20 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            📊 AI-Driven Reporting & Impact Visualization
          </h2>
          <p className={`text-center text-xl mb-12 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Generate comprehensive reports in multiple formats with AI-powered insights</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {[
              {
                title: 'Executive Reports',
                formats: ['PDF', 'PowerPoint'],
                icon: FileText,
                color: 'from-blue-500 to-cyan-500',
                features: ['Risk summaries', 'Compliance status', 'KPI dashboards']
              },
              {
                title: 'Technical Analysis',
                formats: ['Excel', 'CSV'],
                icon: BarChart3,
                color: 'from-green-500 to-emerald-500',
                features: ['Dependency data', 'Impact metrics', 'Code quality scores']
              },
              {
                title: 'Integration Data',
                formats: ['JSON', 'XML'],
                icon: Code,
                color: 'from-purple-500 to-pink-500',
                features: ['API exports', 'SBOM data', 'Audit trails']
              }
            ].map((report, i) => (
              <div key={i} className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all`}>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <report.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{report.title}</h3>
                <div className="flex gap-2 mb-4">
                  {report.formats.map((format, j) => (
                    <span key={j} className="px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-xs font-bold">{format}</span>
                  ))}
                </div>
                <ul className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {report.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`max-w-4xl mx-auto p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-xl`}>
            <h3 className={`text-2xl font-bold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🎨 Interactive Dashboards & Visualizations</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {name: 'Impact Heatmap', icon: Activity, color: 'from-red-500 to-orange-500'},
                {name: 'Risk Matrix', icon: AlertTriangle, color: 'from-yellow-500 to-orange-500'},
                {name: 'Dependency Graph', icon: Link2, color: 'from-blue-500 to-cyan-500'},
                {name: 'Timeline View', icon: Calendar, color: 'from-purple-500 to-pink-500'},
                {name: 'Module Coverage', icon: Target, color: 'from-green-500 to-emerald-500'},
                {name: 'Compliance Score', icon: CheckCircle, color: 'from-indigo-500 to-blue-500'},
                {name: 'Team Activity', icon: Users, color: 'from-pink-500 to-rose-500'},
                {name: 'Performance Metrics', icon: Zap, color: 'from-yellow-500 to-amber-500'}
              ].map((viz, i) => (
                <div key={i} className={`p-4 rounded-xl text-center ${theme === 'dark' ? 'bg-gray-900 hover:bg-gray-850' : 'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200'} hover:scale-105 transition-all cursor-pointer shadow-md hover:shadow-xl group`}>
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br ${viz.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <viz.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-800'}`}>{viz.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="benefits" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className={`text-4xl font-black text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Key Features
          </h2>
          <div className="grid md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              {Icon: Target, text: 'Role-based workflow'},
              {Icon: Search, text: 'Impact visibility'},
              {Icon: AlertTriangle, text: 'Risk grading'},
              {Icon: Building2, text: 'Centralized governance'},
              {Icon: Package, text: 'SBOM tracking'},
              {Icon: FileText, text: 'Compliance docs'},
              {Icon: Shield, text: 'Reduced risk'},
              {Icon: Zap, text: 'Real-time intelligence'}
            ].map((benefit, i) => (
              <div key={i} className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-3`}>
                <benefit.Icon className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <span className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="about" className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            🎯 Who Benefits from AREntity AI?
          </h2>
          <p className={`text-center text-xl mb-16 max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Built for organizations that need enterprise-grade governance and compliance
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Building2,
                title: 'Enterprise Teams',
                desc: 'Managing multiple development teams across projects',
                color: 'from-blue-500 to-cyan-500',
                stats: '500+ teams'
              },
              {
                icon: Shield,
                title: 'FinTech & InsurTech',
                desc: 'Organizations requiring strict compliance and audit trails',
                color: 'from-green-500 to-emerald-500',
                stats: 'SOC 2 Ready'
              },
              {
                icon: FileText,
                title: 'Regulated Industries',
                desc: 'Healthcare, finance, and government sectors',
                color: 'from-purple-500 to-pink-500',
                stats: 'HIPAA/GDPR'
              },
              {
                icon: Users,
                title: 'Leadership & Compliance',
                desc: 'CTOs, Engineering Heads, and Compliance Officers',
                color: 'from-orange-500 to-red-500',
                stats: 'C-Level'
              }
            ].map((audience, i) => (
              <div key={i} className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'} shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all group`}>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${audience.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <audience.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${theme === 'dark' ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                  {audience.stats}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{audience.title}</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{audience.desc}</p>
              </div>
            ))}
          </div>

          <div className={`mt-16 max-w-4xl mx-auto p-8 rounded-2xl ${theme === 'dark' ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/30' : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'}`}>
            <h3 className={`text-2xl font-bold text-center mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              🚀 Perfect For Teams That Need:
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {icon: Target, text: 'Real-time impact analysis'},
                {icon: Shield, text: 'Automated compliance tracking'},
                {icon: Activity, text: 'Risk-based decision making'},
                {icon: Package, text: 'SBOM management'},
                {icon: Users, text: 'Role-based governance'},
                {icon: BarChart3, text: 'Executive reporting'}
              ].map((need, i) => (
                <div key={i} className="flex items-center gap-3">
                  <need.icon className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <span className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{need.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-24 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-6xl font-black text-white mb-8 text-center">
              Bring Governance, Intelligence, and Compliance Into One Platform
            </h2>
            
            {/* 3 Pillars Visualization */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Governance Pillar */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-white/40 transition-all transform hover:scale-105 hover:-translate-y-2">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center shadow-2xl animate-pulse">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 text-center">Governance</h3>
                  <div className="space-y-3 text-blue-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span className="text-sm">Central parent entity control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse animation-delay-200"></div>
                      <span className="text-sm">Role-based access & workflows</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse animation-delay-400"></div>
                      <span className="text-sm">Requirements traceability</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse animation-delay-600"></div>
                      <span className="text-sm">Multi-project oversight</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white/40 to-transparent"></div>
              </div>

              {/* Intelligence Pillar */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-white/40 transition-all transform hover:scale-105 hover:-translate-y-2">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-2xl animate-pulse animation-delay-200">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 text-center">Intelligence</h3>
                  <div className="space-y-3 text-blue-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span className="text-sm">AI-powered impact analysis</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-200"></div>
                      <span className="text-sm">Multi-model LLM support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-400"></div>
                      <span className="text-sm">Real-time code insights</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-600"></div>
                      <span className="text-sm">Risk prediction & scoring</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white/40 to-transparent"></div>
              </div>

              {/* Compliance Pillar */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-white/40 transition-all transform hover:scale-105 hover:-translate-y-2">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center shadow-2xl animate-pulse animation-delay-400">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 text-center">Compliance</h3>
                  <div className="space-y-3 text-blue-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm">Automated audit trails</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-200"></div>
                      <span className="text-sm">SBOM vulnerability tracking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-400"></div>
                      <span className="text-sm">Security scanning & alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-600"></div>
                      <span className="text-sm">Regulatory reporting</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white/40 to-transparent"></div>
              </div>
            </div>

            {/* Unified Platform Badge */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/30 mb-10">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse"></div>
                  <span className="text-white font-bold">Governance</span>
                </div>
                <span className="text-white text-2xl">+</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-purple-400 animate-pulse animation-delay-200"></div>
                  <span className="text-white font-bold">Intelligence</span>
                </div>
                <span className="text-white text-2xl">+</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse animation-delay-400"></div>
                  <span className="text-white font-bold">Compliance</span>
                </div>
                <span className="text-white text-2xl">=</span>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse animation-delay-600" />
                  <span className="text-white font-black text-xl">AREntity AI</span>
                </div>
              </div>
              <p className="text-center text-blue-100 text-lg">
                The only platform that unifies SDLC governance, AI-powered intelligence, and automated compliance in a single solution
              </p>
            </div>

            <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto text-center">
              Modern software development demands transparency, risk intelligence, and dependency awareness.
            </p>
            <div className="text-center">
              <button onClick={onEnterChat} className="px-12 py-6 bg-white text-blue-600 text-2xl font-bold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all shadow-2xl">
                Schedule Enterprise Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-16 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-t border-gray-800' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50 border-t border-gray-200'}`}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-black bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    AREntity AI
                  </span>
                  <div className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>SDLC Governance Platform</div>
                </div>
              </div>
              <p className={`text-sm leading-relaxed mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Transform your software development lifecycle with AI-powered governance, impact intelligence, and role-based insights. Built for enterprises that demand transparency, compliance, and control.
              </p>
              <div className="flex gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900'}`}>
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900'}`}>
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:contact@arentity.ai" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900'}`}>
                  <Mail className="w-5 h-5" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900'}`}>
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Product</h4>
              <ul className="space-y-2">
                {[
                  {name: 'Features', href: '#features'},
                  {name: 'Integrations', href: '#integrations'},
                  {name: 'SBOM Intelligence', href: '#sbom'},
                  {name: 'Risk Analysis', href: '#risk-analysis'},
                  {name: 'Compliance', href: '#compliance'},
                  {name: 'Pricing', href: '#contact'}
                ].map((item, i) => (
                  <li key={i}>
                    <a href={item.href} className={`text-sm hover:text-blue-500 transition-colors ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{item.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Company</h4>
              <ul className="space-y-2">
                {[
                  {name: 'About Us', href: '#about'},
                  {name: 'Careers', href: '#contact'},
                  {name: 'Blog', href: '#benefits'},
                  {name: 'Case Studies', href: '#about'},
                  {name: 'Contact', href: '#contact'},
                  {name: 'Support', href: '#contact'}
                ].map((item, i) => (
                  <li key={i}>
                    <a href={item.href} className={`text-sm hover:text-blue-500 transition-colors ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{item.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={`pt-8 border-t flex flex-wrap justify-between items-center gap-4 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
              © 2026 AREntity AI. All rights reserved. Built with ❤️ for enterprise software governance.
            </div>
            <div className="flex gap-6">
              {[
                {name: 'Privacy Policy', href: '#compliance'},
                {name: 'Terms of Service', href: '#compliance'},
                {name: 'Security', href: '#sbom'}
              ].map((item, i) => (
                <a key={i} href={item.href} className={`text-sm hover:text-blue-500 transition-colors ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{item.name}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
