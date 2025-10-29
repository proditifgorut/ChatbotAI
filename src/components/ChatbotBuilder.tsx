import React, { useState } from 'react';
import { Plus, Trash2, Save, Eye } from 'lucide-react';
import { ChatbotConfig, ChatResponse } from '../types/chatbot';

interface ChatbotBuilderProps {
  config: ChatbotConfig;
  onConfigChange: (config: ChatbotConfig) => void;
  onPreview: () => void;
}

const ChatbotBuilder: React.FC<ChatbotBuilderProps> = ({ config, onConfigChange, onPreview }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'responses'>('general');

  const handleGeneralChange = (field: keyof ChatbotConfig, value: string) => {
    onConfigChange({ ...config, [field]: value });
  };

  const handleAddResponse = () => {
    const newResponse: ChatResponse = {
      id: Date.now().toString(),
      trigger: '',
      response: '',
      keywords: []
    };
    onConfigChange({
      ...config,
      responses: [...config.responses, newResponse]
    });
  };

  const handleUpdateResponse = (id: string, field: keyof ChatResponse, value: string | string[]) => {
    const updatedResponses = config.responses.map(r =>
      r.id === id ? { ...r, [field]: value } : r
    );
    onConfigChange({ ...config, responses: updatedResponses });
  };

  const handleDeleteResponse = (id: string) => {
    onConfigChange({
      ...config,
      responses: config.responses.filter(r => r.id !== id)
    });
  };

  const handleSave = () => {
    localStorage.setItem('chatbotConfig', JSON.stringify(config));
    alert('Konfigurasi berhasil disimpan!');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Pengaturan Chatbot</h2>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            <Save size={18} />
            Simpan
          </button>
          <button
            onClick={onPreview}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Eye size={18} />
            Pratinjau
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 font-medium transition ${
            activeTab === 'general'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Pengaturan Umum
        </button>
        <button
          onClick={() => setActiveTab('responses')}
          className={`px-4 py-2 font-medium transition ${
            activeTab === 'responses'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Respons Bot ({config.responses.length})
        </button>
      </div>

      {activeTab === 'general' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Chatbot
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => handleGeneralChange('name', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="cth., Asisten Virtual"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pesan Selamat Datang
            </label>
            <textarea
              value={config.welcomeMessage}
              onChange={(e) => handleGeneralChange('welcomeMessage', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Halo! Ada yang bisa saya bantu hari ini?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Placeholder Input
            </label>
            <input
              type="text"
              value={config.placeholder}
              onChange={(e) => handleGeneralChange('placeholder', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ketik pesan Anda..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Warna Tema
            </label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={config.themeColor}
                onChange={(e) => handleGeneralChange('themeColor', e.target.value)}
                className="w-16 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={config.themeColor}
                onChange={(e) => handleGeneralChange('themeColor', e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="#3B82F6"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Posisi Widget
            </label>
            <select
              value={config.position}
              onChange={(e) => handleGeneralChange('position', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="bottom-right">Kanan Bawah</option>
              <option value="bottom-left">Kiri Bawah</option>
            </select>
          </div>
        </div>
      )}

      {activeTab === 'responses' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
              Tambahkan respons otomatis untuk pertanyaan umum.
            </p>
            <button
              onClick={handleAddResponse}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Plus size={18} />
              Tambah Respons
            </button>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto p-1">
            {config.responses.map((response, index) => (
              <div key={response.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium text-gray-800">Respons #{index + 1}</h4>
                  <button
                    onClick={() => handleDeleteResponse(response.id)}
                    className="text-red-600 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Kata Kunci Pemicu (pisahkan dengan koma)
                    </label>
                    <input
                      type="text"
                      value={response.keywords?.join(', ') || ''}
                      onChange={(e) => handleUpdateResponse(
                        response.id,
                        'keywords',
                        e.target.value.split(',').map(k => k.trim()).filter(k => k)
                      )}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="halo, hai, bantuan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Respons Bot
                    </label>
                    <textarea
                      value={response.response}
                      onChange={(e) => handleUpdateResponse(response.id, 'response', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={2}
                      placeholder="Masukkan respons untuk kata kunci ini..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotBuilder;
