import React, { useState, useEffect } from 'react';
import { Code, Copy, Check, Plus, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface CodeLibraryProps {
  onTemplateSelect?: (template: any) => void;
}

export default function CodeLibrary({ onTemplateSelect }: CodeLibraryProps) {
  const { theme } = useTheme();
  const [templates, setTemplates] = useState<any[]>([]);
  const [copied, setCopied] = useState('');
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [targetLanguage, setTargetLanguage] = useState('');

  const languages = ['Java', 'Python', 'JavaScript', 'TypeScript', 'C#', 'Go', 'Ruby', 'PHP', 'Kotlin', 'Swift'];

  useEffect(() => {
    fetch('http://localhost:3001/api/library/templates')
      .then(res => res.json())
      .then(data => setTemplates(data.templates || []))
      .catch(err => console.error(err));
  }, []);

  const handleCopy = async (id: string, code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleAddToChat = (template: any) => {
    setSelectedTemplate(template);
    setTargetLanguage('');
    setShowLanguageModal(true);
  };

  const handleConfirmLanguage = () => {
    if (onTemplateSelect && selectedTemplate) {
      const templateWithLanguage = {
        ...selectedTemplate,
        targetLanguage
      };
      onTemplateSelect(templateWithLanguage);
      setShowLanguageModal(false);
      setSelectedTemplate(null);
      setTargetLanguage('');
    }
  };

  return (
    <>
      <div className="space-y-3">
        <h3 className={`text-sm font-semibold ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>Code Library</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {templates.map(t => (
            <div key={t.id} className={`rounded p-2 border cursor-pointer hover:border-blue-500 transition-colors ${
              theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748]' : 'bg-gray-50 border-gray-200'
            }`} onClick={() => handleAddToChat(t)}>
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-medium ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>{t.name}</span>
                <div className="flex gap-1">
                  <button onClick={(e) => { e.stopPropagation(); handleAddToChat(t); }} className="p-1" title="Add to chat">
                    <Plus size={12} className="text-blue-400" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleCopy(t.id, t.code); }} className="p-1" title="Copy code">
                    {copied === t.id ? <Check size={12} className="text-green-400" /> : <Copy size={12} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} />}
                  </button>
                </div>
              </div>
              <div className={`text-[10px] ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
              }`}>{t.language} • {t.category}</div>
            </div>
          ))}
        </div>
      </div>

      {showLanguageModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className={`rounded-lg p-6 w-96 ${
            theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'
          }`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>Select Target Language</h3>
              <button onClick={() => setShowLanguageModal(false)} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                <X size={20} />
              </button>
            </div>
            <p className={`text-sm mb-4 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>Which language would you like the code snippet in?</p>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className={`w-full p-2 rounded border mb-4 ${
                theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748] text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="">Select language...</option>
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <button
                onClick={() => setShowLanguageModal(false)}
                className={`flex-1 px-4 py-2 rounded ${
                  theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLanguage}
                disabled={!targetLanguage}
                className="flex-1 px-4 py-2 rounded bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
