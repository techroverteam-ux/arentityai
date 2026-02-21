'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useEffect, useState } from 'react';

export default function LandingPage({ onEnterChat }: { onEnterChat: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27] overflow-x-hidden' : 'min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-x-hidden'}>
      <div className="fixed top-4 right-4 z-50">
        <button onClick={toggleTheme} className={theme === 'dark' ? 'p-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-2xl shadow-2xl transform hover:scale-110 transition-all' : 'p-3 rounded-full bg-white hover:bg-gray-50 text-gray-800 text-2xl shadow-2xl transform hover:scale-110 transition-all'}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className={theme === 'dark' ? 'absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl animate-float' : 'absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-float'}></div>
          <div className={theme === 'dark' ? 'absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-float delay-500' : 'absolute bottom-20 right-20 w-96 h-96 bg-indigo-400 rounded-full blur-3xl animate-float delay-500'}></div>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className={`text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="flex justify-center mb-8 animate-scaleIn">
              <img src={theme === 'dark' ? '/logo.jpeg' : '/logo-light.png'} alt="AREntity Logo" className="h-32 w-auto rounded-2xl shadow-2xl transform hover:scale-110 transition-all" />
            </div>
            
            <div className="inline-block mb-6 animate-scaleIn delay-200">
              <div className={theme === 'dark' ? 'text-8xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent' : 'text-8xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent'}>
                AREntity AI
              </div>
            </div>
            
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isVisible ? 'animate-fadeInUp delay-200' : 'opacity-0'} ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              🚀 AI-Powered SDLC Governance
            </h1>
            
            <p className={`text-3xl md:text-4xl font-semibold mb-4 ${isVisible ? 'animate-fadeInUp delay-300' : 'opacity-0'} ${theme === 'dark' ? 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent' : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'}`}>
              Impact Intelligence Platform
            </p>
            
            <p className={`text-xl md:text-2xl max-w-4xl mx-auto mb-12 ${isVisible ? 'animate-fadeInUp delay-400' : 'opacity-0'} ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Transform Development Oversight with Structured Role-Based Intelligence
            </p>

            <button 
              onClick={onEnterChat}
              className={`${isVisible ? 'animate-scaleIn delay-500' : 'opacity-0'} group relative px-12 py-6 text-2xl font-bold text-white rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-2xl ${theme === 'dark' ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'}`}
            >
              <span className="relative z-10 flex items-center gap-3">
                Launch Platform
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Core Features Grid */}
      <div className="container mx-auto px-6 py-20">
        <h2 className={`text-5xl font-bold text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Platform Capabilities
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: '🎯', title: 'Central Parent Entity Control', desc: 'Governing layer enabling visibility across Business, Managers, QA/QC, Developers & SBOM tracking', delay: '100' },
            { icon: '💼', title: 'Business Layer', desc: 'Define scope, track requirements, monitor risk categorization with version history & approvals', delay: '200' },
            { icon: '📊', title: 'Manager Oversight', desc: 'Intelligent visibility into impacted areas, graphical changes, risk categorization & cost estimation', delay: '300' },
            { icon: '✅', title: 'QA/QC Validation', desc: 'Track impacted test cases, identify dependencies, validate areas & monitor compliance grading', delay: '400' },
            { icon: '⚡', title: 'Developer Intelligence', desc: 'View impacted modules, analyze code areas, understand risk & track compliance scoring', delay: '500' },
            { icon: '🔐', title: 'SBOM Integration', desc: 'Weekly tracking, dependency graphs, third-party visibility, security risks & compliance', delay: '600' }
          ].map((feature, idx) => (
            <div
              key={idx}
              className={`${isVisible ? `animate-fadeInUp delay-${feature.delay}` : 'opacity-0'} group ${theme === 'dark' ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-purple-500/30 hover:border-purple-500' : 'bg-white border-2 border-blue-200 hover:border-blue-500'} rounded-2xl p-8 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 shadow-xl hover:shadow-2xl`}
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all">{feature.icon}</div>
              <h3 className={`text-2xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Requirements Management */}
      <div className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-r from-purple-900/20 to-blue-900/20' : 'bg-gradient-to-r from-blue-50 to-indigo-50'}`}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
              <h2 className={`text-4xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                ⚙ Functional Requirements
              </h2>
              <ul className={`space-y-4 text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Capture structured functional requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Link changes with impacted modules</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Track requirement-to-code mapping</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Maintain audit-ready documentation</span>
                </li>
              </ul>
            </div>

            <div className={`${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
              <h2 className={`text-4xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                🛡 Non-Functional Control
              </h2>
              <ul className={`space-y-4 text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Security validation & performance monitoring</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Scalability compliance checks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Code integrity verification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Policy enforcement automation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Outputs & Reporting */}
      <div className="container mx-auto px-6 py-20">
        <h2 className={`text-5xl font-bold text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          📊 Intelligent Outputs
        </h2>
        
        <div className="grid md:grid-cols-5 gap-6">
          {['PDF', 'Excel', 'XML', 'Dashboards', 'Heatmaps'].map((format, idx) => (
            <div
              key={idx}
              className={`${isVisible ? `animate-scaleIn delay-${idx * 100}` : 'opacity-0'} ${theme === 'dark' ? 'bg-gradient-to-br from-purple-600 to-blue-600' : 'bg-gradient-to-br from-blue-500 to-indigo-500'} rounded-xl p-6 text-center text-white font-bold text-xl transform hover:scale-110 transition-all shadow-lg hover:shadow-2xl cursor-pointer`}
            >
              {format}
            </div>
          ))}
        </div>
      </div>

      {/* Key Benefits */}
      <div className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20' : 'bg-gradient-to-r from-indigo-50 to-purple-50'}`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-5xl font-bold text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            🔍 Key Benefits
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Role-based workflow',
              'End-to-end visibility',
              'Risk grading',
              'Centralized governance',
              'Automated SBOM',
              'Compliance-ready docs',
              'Reduced risk',
              'Impact intelligence'
            ].map((benefit, idx) => (
              <div
                key={idx}
                className={`${isVisible ? `animate-fadeInUp delay-${idx * 100}` : 'opacity-0'} ${theme === 'dark' ? 'bg-gray-800 border-l-4 border-purple-500' : 'bg-white border-l-4 border-blue-500'} rounded-lg p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-2xl ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>✔</span>
                  <span className={`font-semibold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Target Audience */}
      <div className="container mx-auto px-6 py-20">
        <h2 className={`text-5xl font-bold text-center mb-16 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          🎯 Who Is It For?
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            'Enterprises managing multiple teams',
            'FinTech / InsurTech organizations',
            'Regulated industries',
            'CTOs & Engineering Heads'
          ].map((audience, idx) => (
            <div
              key={idx}
              className={`${isVisible ? `animate-slideInLeft delay-${idx * 100}` : 'opacity-0'} ${theme === 'dark' ? 'bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-gradient-to-r from-blue-600 to-indigo-600'} rounded-2xl p-8 text-white text-center text-xl font-semibold shadow-2xl transform hover:scale-105 transition-all`}
            >
              {audience}
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose */}
      <div className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-br from-purple-900/30 to-blue-900/30' : 'bg-gradient-to-br from-blue-100 to-indigo-100'}`}>
        <div className="container mx-auto px-6 text-center">
          <h2 className={`text-5xl font-bold mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            💡 Why Choose This Platform?
          </h2>
          
          <p className={`text-2xl mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            Modern software development requires:
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {['Governance', 'Transparency', 'Risk Intelligence', 'Dependency Awareness', 'Continuous Compliance'].map((req, idx) => (
              <div
                key={idx}
                className={`${isVisible ? `animate-scaleIn delay-${idx * 100}` : 'opacity-0'} ${theme === 'dark' ? 'bg-gray-800 text-purple-400' : 'bg-white text-blue-600'} px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all`}
              >
                {req}
              </div>
            ))}
          </div>
          
          <p className={`text-3xl font-bold ${theme === 'dark' ? 'bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent' : 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'}`}>
            We bring all of that into one structured AI-driven system.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-24 text-center">
        <h2 className={`text-6xl font-bold mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'} ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Ready to Transform Your SDLC?
        </h2>
        
        <button 
          onClick={onEnterChat}
          className={`${isVisible ? 'animate-scaleIn delay-300' : 'opacity-0'} group relative px-16 py-8 text-3xl font-bold text-white rounded-2xl overflow-hidden transform hover:scale-110 transition-all duration-300 shadow-2xl ${theme === 'dark' ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700' : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700'}`}
        >
          <span className="relative z-10 flex items-center gap-4">
            Start Now
            <span className="text-4xl group-hover:translate-x-3 transition-transform">🚀</span>
          </span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        </button>
        
        <p className={`mt-8 text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          No credit card required • Enterprise-ready • AI-Powered
        </p>
      </div>

      {/* Footer */}
      <div className={`border-t py-8 ${theme === 'dark' ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className={`container mx-auto px-6 text-center ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
          <p className="text-lg">Built with ❤️ for Enterprise Development | Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
