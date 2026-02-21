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
          <div className="max-w-5xl mx-auto text-center mb-16 animate-fade-in">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
              <span className="text-blue-500 font-bold flex items-center gap-2 justify-center"><Rocket className="w-5 h-5" /> Next-Gen SDLC Intelligence</span>
            </div>
            <h1 className={`text-6xl md:text-8xl font-black mb-8 leading-tight animate-slide-up ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <span className="bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">AREntity AI</span>
            </h1>
            <p className={`text-3xl md:font-bold mb-6 animate-slide-up animation-delay-200 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
              AI-Powered SDLC Governance & Impact Intelligence
            </p>
            <p className={`text-xl mb-10 leading-relaxed max-w-4xl mx-auto animate-slide-up animation-delay-400 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Transform development oversight with structured role-based intelligence. Manage end-to-end software governance across all roles with traceability, impact visibility, and SBOM integration.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-slide-up animation-delay-600">
              <button onClick={onEnterChat} className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-black rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-110 transition-all shadow-2xl hover:shadow-blue-500/50 flex items-center gap-3 mx-auto">
                <Rocket className="w-6 h-6" /> Launch Platform
              </button>
              <button className={`px-10 py-5 text-xl font-black rounded-xl border-2 transition-all transform hover:scale-105 flex items-center gap-3 mx-auto ${theme === 'dark' ? 'border-blue-500 text-blue-400 hover:bg-blue-500/10' : 'border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                <BarChart3 className="w-6 h-6" /> View Demo
              </button>
            </div>
          </div>

          {/* Animated Dashboard */}
          <div className={`max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl border transform hover:scale-105 transition-all duration-500 animate-fade-in animation-delay-800 ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className={`px-6 py-4 border-b flex items-center gap-2 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse animation-delay-200"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse animation-delay-400"></div>
              </div>
              <span className={`ml-4 text-sm font-mono ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Impact Intelligence Dashboard</span>
            </div>
            <div className="p-8 grid grid-cols-3 gap-6">
              <div className={`col-span-2 rounded-lg p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Impact Heatmap</h3>
                  <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-bold animate-pulse">HIGH RISK</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className={`h-12 rounded transition-all duration-500 hover:scale-110 ${i % 5 === 0 ? 'bg-red-500/30 hover:bg-red-500/50' : i % 3 === 0 ? 'bg-yellow-500/30 hover:bg-yellow-500/50' : 'bg-green-500/30 hover:bg-green-500/50'}`} style={{animationDelay: `${i * 50}ms`}}></div>
                  ))}
                </div>
              </div>
              <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Risk Grading</h3>
                <div className="space-y-3">
                  {[{grade: 'A', count: 12, color: 'green'}, {grade: 'B', count: 8, color: 'blue'}, {grade: 'C', count: 5, color: 'yellow'}, {grade: 'D', count: 3, color: 'red'}].map((item, i) => (
                    <div key={i} className="flex justify-between items-center animate-slide-right" style={{animationDelay: `${i * 100}ms`}}>
                      <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>Grade {item.grade}</span>
                      <span className={`px-2 py-1 bg-${item.color}-500 text-white rounded text-xs font-bold`}>{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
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
        .animate-gradient { background-size: 200% 200%; animation: gradient 3s ease infinite; }
        .animate-gradient-slow { background-size: 400% 400%; animation: gradient 15s ease infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-slide-up { animation: slide-up 1s ease-out; }
        .animate-slide-right { animation: slide-right 0.8s ease-out; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
      `}</style>

      {/* Central Governance */}
      <section id="features" className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className={`text-5xl font-black mb-6 flex items-center gap-4 justify-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Target className="w-12 h-12 text-blue-500" /> Central Parent Entity Control
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              The Parent Entity acts as the governing layer, enabling visibility and control across:
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {name: 'Business', Icon: Briefcase, color: 'from-blue-500 to-cyan-500'},
              {name: 'Managers', Icon: Users, color: 'from-purple-500 to-pink-500'},
              {name: 'QA/QC', Icon: TestTube, color: 'from-green-500 to-emerald-500'},
              {name: 'Developers', Icon: Code, color: 'from-orange-500 to-red-500'},
            ].map((role, idx) => (
              <div key={idx} className={`text-center p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'} shadow-lg hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} animate-slide-up`} style={{animationDelay: `${idx * 100}ms`}}>
                <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white shadow-lg transform hover:rotate-12 transition-transform`}>
                  <role.Icon className="w-10 h-10" />
                </div>
                <h3 className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.name}</h3>
              </div>
            ))}
          </div>
          <p className={`text-center text-2xl font-bold mt-12 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse`}>
            Structured ownership. Accountability. Centralized monitoring.
          </p>
        </div>
      </section>

      {/* Role-Based Intelligence */}
      <section id="integrations" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 animate-fade-in ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ✨ Role-Based Intelligence
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                Icon: Building2,
                title: 'Business Layer',
                gradient: 'from-blue-500 to-cyan-500',
                items: ['Define project scope', 'Initiate requirement updates', 'Track requirement lifecycle', 'Monitor risk categorization', 'Maintain version history & approvals'],
                footer: 'All changes documented with grading and impact tagging.'
              },
              {
                Icon: Users,
                title: 'Manager Oversight',
                gradient: 'from-purple-500 to-pink-500',
                items: ['Impacted development visibility', 'Graphical change representation', 'Risk-based module categorization', 'Cost estimation input', 'Feature-level tracking'],
                footer: 'Informed decision-making before deployment.'
              },
              {
                Icon: TestTube,
                title: 'QA / QC Validation',
                gradient: 'from-green-500 to-emerald-500',
                items: ['Track impacted test cases', 'Identify dependent modules', 'Validate impacted areas', 'Compliance grading (A/B/C/D)'],
                footer: 'Quality assurance aligned with governance.'
              },
              {
                Icon: Code,
                title: 'Developer Impact Intelligence',
                gradient: 'from-orange-500 to-red-500',
                items: ['Instant impacted module visibility', 'Code impact analysis', 'Risk category awareness', 'Compliance scoring', 'Structured Developer Mode'],
                footer: 'Reduces rework and improves accuracy.'
              }
            ].map((role, idx) => (
              <div key={idx} className={`group p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border-2 border-gray-800 hover:border-transparent' : 'bg-white border-2 border-gray-200 hover:border-transparent'} shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all animate-slide-up`} style={{animationDelay: `${idx * 150}ms`}}>
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${role.gradient} mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                  <role.Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.title}</h3>
                <ul className="space-y-2 mb-4">
                  {role.items.map((item, i) => (
                    <li key={i} className={`flex items-start gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      <span className="text-green-500 mt-1 text-xl">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className={`text-sm italic font-semibold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>{role.footer}</p>
              </div>
            ))}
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
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 animate-slide-right" style={{animationDelay: `${i * 100}ms`}}>
                      <div className={`w-4 h-4 rounded-full ${i === 2 ? 'bg-red-500 animate-pulse' : 'bg-green-500'} shadow-lg`}></div>
                      <div className={`flex-1 h-10 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} transform hover:scale-105 transition-transform`}></div>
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
          <p className={`text-center text-xl mb-12 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Export formats:</p>
          <div className="flex flex-wrap justify-center gap-6">
            {['PDF', 'Excel', 'XML', 'Graphical Dashboards', 'Impact Heatmaps'].map((format, i) => (
              <div key={i} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                {format}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section id="benefits" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 animate-fade-in ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            🌟 Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {Icon: Target, text: 'Role-based structured workflow', color: 'from-blue-500 to-cyan-500'},
              {Icon: Search, text: 'End-to-end impact visibility', color: 'from-purple-500 to-pink-500'},
              {Icon: AlertTriangle, text: 'Risk grading & categorization', color: 'from-orange-500 to-red-500'},
              {Icon: Building2, text: 'Centralized governance', color: 'from-green-500 to-emerald-500'},
              {Icon: Package, text: 'Automated SBOM tracking', color: 'from-indigo-500 to-blue-500'},
              {Icon: FileText, text: 'Compliance-ready documentation', color: 'from-yellow-500 to-orange-500'},
              {Icon: Shield, text: 'Reduced development risk', color: 'from-red-500 to-pink-500'},
              {Icon: Zap, text: 'Real-time intelligence', color: 'from-cyan-500 to-blue-500'}
            ].map((benefit, i) => (
              <div key={i} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all animate-slide-up`} style={{animationDelay: `${i * 100}ms`}}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <benefit.Icon className="w-7 h-7 text-white" />
                </div>
                <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="about" className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Who Is It For?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'Enterprises managing multiple dev teams',
              'FinTech / InsurTech organizations',
              'Regulated industries',
              'CTOs, Engineering Heads, Compliance Officers'
            ].map((audience, i) => (
              <div key={i} className="p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-center text-xl font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-24 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-6xl font-black text-white mb-6">
            Bring Governance, Intelligence, and Compliance Into One Platform
          </h2>
          <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Modern software development demands transparency, risk intelligence, and dependency awareness.
          </p>
          <button onClick={onEnterChat} className="px-12 py-6 bg-white text-blue-600 text-2xl font-bold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all shadow-2xl">
            Schedule Enterprise Demo
          </button>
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
                  <span className="text-white font-black text-xl">AR</span>
                </div>
                <div>
                  <span className="text-2xl font-black bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    AREntity AI
                  </span>
                  <div className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>SDLC Governance Platform</div>
                </div>
              </div>
              <p className={`text-sm leading-relaxed mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Transform your software development lifecycle with AI-powered governance, impact intelligence, and role-based insights. Built for enterprises that demand transparency, compliance, and control.
              </p>
              <div className="flex gap-3">
                {['🔗', '💼', '📧', '🐦'].map((icon, i) => (
                  <button key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all transform hover:scale-110 ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                    {icon}
                  </button>
                ))}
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
