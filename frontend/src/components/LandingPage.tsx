'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useEffect, useState } from 'react';

export default function LandingPage({ onEnterChat }: { onEnterChat: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = document.querySelectorAll('.animate-on-scroll');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setVisibleSections(prev => new Set(prev).add(index));
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={theme === 'dark' ? 'bg-[#0F172A]' : 'bg-white'}>
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? (theme === 'dark' ? 'bg-[#0F172A]/95 backdrop-blur-lg shadow-xl' : 'bg-white/95 backdrop-blur-lg shadow-xl') : ''}`}>
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={theme === 'dark' ? '/logo.jpeg' : '/logo-light.png'} alt="AREntity" className="h-10 w-auto rounded-lg" />
            <span className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AREntity AI</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button onClick={onEnterChat} className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
              Request Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-indigo-600/10 animate-pulse"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fadeInUp">
            <h1 className={`text-6xl md:text-7xl font-black mb-6 leading-tight animate-slideInLeft ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              AI-Powered SDLC Governance & Impact Intelligence Platform
            </h1>
            <p className={`text-2xl md:text-3xl font-semibold mb-6 animate-slideInRight ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
              Transform Development Oversight with Structured Role-Based Intelligence
            </p>
            <p className={`text-xl mb-10 leading-relaxed animate-fadeIn ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Our platform enables organizations to manage end-to-end software development governance across all roles — from Business to Developers — while ensuring traceability, impact visibility, compliance, and SBOM integration.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-scaleIn">
              <button onClick={onEnterChat} className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold rounded-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-110 hover:rotate-1 transition-all shadow-xl hover:shadow-2xl">
                <span className="inline-block group-hover:translate-x-1 transition-transform">Request Demo →</span>
              </button>
              <button onClick={onEnterChat} className={`px-8 py-4 text-lg font-bold rounded-lg border-2 transition-all transform hover:scale-105 hover:-rotate-1 ${theme === 'dark' ? 'border-blue-500 text-blue-400 hover:bg-blue-500/10' : 'border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                View Platform Overview
              </button>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className={`max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl border animate-scaleIn hover:scale-105 transition-all duration-500 ${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className={`px-6 py-4 border-b flex items-center gap-2 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
              <span className={`ml-4 text-sm font-mono ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Impact Intelligence Dashboard</span>
            </div>
            <div className="p-8 grid grid-cols-3 gap-6">
              <div className={`col-span-2 rounded-lg p-6 transform hover:scale-105 transition-all ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Impact Heatmap</h3>
                  <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-bold animate-bounce">HIGH RISK</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className={`h-12 rounded transform hover:scale-110 hover:rotate-3 transition-all cursor-pointer ${i % 5 === 0 ? 'bg-red-500/30 hover:bg-red-500/50' : i % 3 === 0 ? 'bg-yellow-500/30 hover:bg-yellow-500/50' : 'bg-green-500/30 hover:bg-green-500/50'}`}></div>
                  ))}
                </div>
              </div>
              <div className={`rounded-lg p-6 transform hover:scale-105 transition-all ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Impact Areas</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center group cursor-pointer">
                    <span className={`group-hover:translate-x-2 transition-transform ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>High</span>
                    <span className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold group-hover:scale-125 transition-transform">3</span>
                  </div>
                  <div className="flex justify-between items-center group cursor-pointer">
                    <span className={`group-hover:translate-x-2 transition-transform ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Medium</span>
                    <span className="px-2 py-1 bg-yellow-500 text-white rounded text-xs font-bold group-hover:scale-125 transition-transform">5</span>
                  </div>
                  <div className="flex justify-between items-center group cursor-pointer">
                    <span className={`group-hover:translate-x-2 transition-transform ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Low</span>
                    <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold group-hover:scale-125 transition-transform">8</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Central Governance */}
      <section className={`py-20 animate-on-scroll ${visibleSections.has(0) ? 'animate-fadeInUp' : 'opacity-0'} ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-6 animate-slideInLeft ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              🎯 Central Parent Entity Control
            </h2>
            <p className={`text-xl max-w-3xl mx-auto animate-slideInRight ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              The Parent Entity acts as the governing layer, enabling visibility and control across:
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {['Business', 'Managers', 'QA/QC', 'Developers', 'SBOM'].map((role, idx) => (
              <div key={idx} className={`text-center p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'} shadow-lg hover:shadow-2xl transform hover:-translate-y-4 hover:rotate-2 transition-all duration-300 border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} animate-scaleIn cursor-pointer`} style={{animationDelay: `${idx * 0.1}s`}}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold transform hover:scale-125 hover:rotate-12 transition-all">
                  {role[0]}
                </div>
                <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role}</h3>
              </div>
            ))}
          </div>
          <p className={`text-center text-xl font-semibold mt-12 animate-fadeIn ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
            Structured ownership. Accountability. Centralized monitoring.
          </p>
        </div>
      </section>

      {/* Role-Based Intelligence */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Role-Based Intelligence
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: '🏢',
                title: 'Business Layer',
                items: ['Define project scope', 'Initiate requirement updates', 'Track requirement lifecycle', 'Monitor risk categorization', 'Maintain version history & approvals'],
                footer: 'All changes documented with grading and impact tagging.'
              },
              {
                icon: '👨💼',
                title: 'Manager Oversight',
                items: ['Impacted development visibility', 'Graphical change representation', 'Risk-based module categorization', 'Cost estimation input', 'Feature-level tracking'],
                footer: 'Informed decision-making before deployment.'
              },
              {
                icon: '🧪',
                title: 'QA / QC Validation',
                items: ['Track impacted test cases', 'Identify dependent modules', 'Validate impacted areas', 'Compliance grading (A/B/C/D)'],
                footer: 'Quality assurance aligned with governance.'
              },
              {
                icon: '👨💻',
                title: 'Developer Impact Intelligence',
                items: ['Instant impacted module visibility', 'Code impact analysis', 'Risk category awareness', 'Compliance scoring', 'Structured Developer Mode'],
                footer: 'Reduces rework and improves accuracy.'
              }
            ].map((role, idx) => (
              <div key={idx} className={`group p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900 border-2 border-gray-800 hover:border-blue-500' : 'bg-white border-2 border-gray-200 hover:border-blue-500'} shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all`}>
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">{role.icon}</div>
                <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{role.title}</h3>
                <ul className="space-y-2 mb-4">
                  {role.items.map((item, i) => (
                    <li key={i} className={`flex items-start gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      <span className="text-blue-500 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className={`text-sm italic ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>{role.footer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SBOM Integration */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className={`text-5xl font-black mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              📦 Integrated SBOM Intelligence
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <ul className="space-y-4">
                  {['Weekly SBOM tracking', 'Dependency graph monitoring', 'Third-party package visibility', 'Security risk identification', 'Regulatory compliance alignment'].map((item, i) => (
                    <li key={i} className={`flex items-start gap-3 text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="text-2xl text-green-500">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-xl`}>
                <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Dependency Graph</h3>
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${i === 2 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                      <div className={`flex-1 h-8 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Governance */}
      <section className="py-20">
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
      <section className={`py-20 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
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
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-black text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              'Role-based structured workflow',
              'End-to-end impact visibility',
              'Risk grading & categorization',
              'Centralized governance',
              'Automated SBOM tracking',
              'Compliance-ready documentation',
              'Reduced development risk'
            ].map((benefit, i) => (
              <div key={i} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900 border-l-4 border-green-500' : 'bg-white border-l-4 border-green-500'} shadow-lg`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl text-green-500">✔</span>
                  <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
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
      <section className="py-24 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] relative overflow-hidden">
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
      <footer className={`py-12 ${theme === 'dark' ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <img src={theme === 'dark' ? '/logo.jpeg' : '/logo-light.png'} alt="AREntity" className="h-8 w-auto rounded" />
              <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AREntity AI</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className={`hover:text-blue-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Privacy Policy</a>
              <a href="#" className={`hover:text-blue-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Compliance</a>
              <a href="#" className={`hover:text-blue-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Contact</a>
              <a href="#" className={`hover:text-blue-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>LinkedIn</a>
            </div>
          </div>
          <div className={`text-center mt-8 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            © 2026 AREntity AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
