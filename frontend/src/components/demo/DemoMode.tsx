'use client';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Play, X } from 'lucide-react';

interface DemoModeProps {
  onClose: () => void;
  onStartDemo: (role: string) => void;
}

export default function DemoMode({ onClose, onStartDemo }: DemoModeProps) {
  const { theme } = useTheme();
  const [selectedRole, setSelectedRole] = useState('Developer');

  const roles = [
    {
      name: 'Developer',
      description: 'Code analysis, security scanning, SBOM, impact assessment',
      demo: 'Analyze backend project for security vulnerabilities and SBOM'
    },
    {
      name: 'QA',
      description: 'Test case generation, bug analysis, quality checks',
      demo: 'Generate comprehensive test cases for user authentication'
    },
    {
      name: 'Manager',
      description: 'Effort estimation, risk assessment, sprint planning',
      demo: 'Estimate effort and resources for payment integration feature'
    },
    {
      name: 'Business',
      description: 'User story refinement, acceptance criteria, business value',
      demo: 'Refine user story for customer dashboard feature'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`w-full max-w-2xl mx-4 rounded-xl shadow-2xl ${
        theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'
      }`}>
        <div className={`flex items-center justify-between p-6 border-b ${
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h2 className="text-2xl font-semibold">🎬 Demo Mode</h2>
          <button onClick={onClose} className={`p-2 rounded-lg ${
            theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
          }`}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <p className={`mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Select a role to see an automated demo of AREntity AI in action. The demo will simulate real-time analysis with streaming responses.
          </p>

          <div className="space-y-4">
            {roles.map((role) => (
              <div
                key={role.name}
                onClick={() => setSelectedRole(role.name)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedRole === role.name
                    ? theme === 'dark'
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-blue-500 bg-blue-50'
                    : theme === 'dark'
                    ? 'border-gray-700 hover:border-gray-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{role.name}</h3>
                    <p className={`text-sm mb-2 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {role.description}
                    </p>
                    <p className={`text-sm italic ${
                      theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      Demo: {role.demo}
                    </p>
                  </div>
                  {selectedRole === role.name && (
                    <div className="ml-4">
                      <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-white" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onStartDemo(selectedRole)}
            className="w-full mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Play className="w-5 h-5" />
            Start {selectedRole} Demo
          </button>
        </div>
      </div>
    </div>
  );
}
