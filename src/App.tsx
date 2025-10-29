import React, { useState, useEffect } from 'react';
import { Bot, Settings, Eye, Code, ArrowLeft } from 'lucide-react';
import ChatbotBuilder from './components/ChatbotBuilder';
import ChatbotWidget from './components/ChatbotWidget';
import CodeGenerator from './components/CodeGenerator';
import LandingPage from './components/LandingPage';
import { ChatbotConfig, defaultConfig } from './types/chatbot';

type TabType = 'builder' | 'preview' | 'code';

function App() {
  const [config, setConfig] = useState<ChatbotConfig>(defaultConfig);
  const [activeTab, setActiveTab] = useState<TabType>('builder');
  const [showBuilder, setShowBuilder] = useState(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem('chatbotConfig');
    if (savedConfig) {
      try {
        const parsedConfig = JSON.parse(savedConfig);
        if (parsedConfig.name && parsedConfig.responses) {
          setConfig(parsedConfig);
        }
      } catch (error) {
        console.error('Gagal memuat konfigurasi tersimpan:', error);
        localStorage.removeItem('chatbotConfig');
      }
    }
  }, []);

  const tabs = [
    { id: 'builder' as TabType, label: 'Pengaturan', icon: Settings },
    { id: 'preview' as TabType, label: 'Pratinjau', icon: Eye },
    { id: 'code' as TabType, label: 'Kode', icon: Code }
  ];

  if (!showBuilder) {
    return <LandingPage onStartBuilding={() => setShowBuilder(true)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Bot className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Pembuat Chatbot</h1>
                <p className="text-sm text-gray-600">Buat chatbot untuk situs web Anda dengan mudah</p>
              </div>
            </div>
            <button 
              onClick={() => setShowBuilder(false)}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft size={16} />
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-all ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'builder' && (
          <ChatbotBuilder
            config={config}
            onConfigChange={setConfig}
            onPreview={() => setActiveTab('preview')}
          />
        )}

        {activeTab === 'preview' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Pratinjau Chatbot</h2>
              <p className="text-gray-600">
                Lihat bagaimana chatbot Anda akan tampil di situs web.
              </p>
            </div>

            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 min-h-[600px] overflow-hidden">
              <div className="absolute top-4 left-4 right-4">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-2">Contoh Situs Web</h3>
                  <p className="text-gray-600 mb-4">
                    Ini adalah contoh tampilan situs web Anda. Widget chatbot akan muncul di pojok {config.position === 'bottom-right' ? 'kanan' : 'kiri'} bawah.
                  </p>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                  </div>
                </div>
              </div>

              <ChatbotWidget config={config} isPreview={true} />
            </div>
          </div>
        )}

        {activeTab === 'code' && <CodeGenerator config={config} />}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Dibuat dengan ❤️ menggunakan React & TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
