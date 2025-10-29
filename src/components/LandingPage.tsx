import React from 'react';
import { Zap, Palette, Code, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStartBuilding: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartBuilding }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col justify-center py-12">
      <main className="flex-grow flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
                Buat Chatbot AI Anda
                <span className="block text-blue-600">dalam Hitungan Menit</span>
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
                Buat chatbot khusus untuk situs web Anda tanpa perlu coding. Libatkan pengunjung, jawab pertanyaan, dan dapatkan prospek dengan mudah.
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <button
                  onClick={onStartBuilding}
                  className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Mulai Gratis
                  <ArrowRight className="ml-3 -mr-1 h-5 w-5" />
                </button>
              </div>
              <div className="mt-10">
                <div className="flex justify-center lg:justify-start gap-x-8 gap-y-4 flex-wrap">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Zap size={20} className="text-blue-500" />
                    <span className="font-medium">Tanpa Koding</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Palette size={20} className="text-blue-500" />
                    <span className="font-medium">Dapat Disesuaikan</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Code size={20} className="text-blue-500" />
                    <span className="font-medium">Integrasi Mudah</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Element */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Zap className="text-white" size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800">Pengaturan Chatbot</h3>
                    </div>
                    <div className="flex gap-1">
                        <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                        <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                    </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Nama Chatbot</label>
                    <div className="mt-1 h-10 bg-gray-100 rounded-md border border-gray-200 flex items-center px-3">
                        <p className="text-gray-700">Asisten Virtual</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Pesan Selamat Datang</label>
                    <div className="mt-1 h-16 bg-gray-100 rounded-md border border-gray-200 flex items-start p-3">
                        <p className="text-gray-700 text-sm">Halo! Ada yang bisa saya bantu?</p>
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <div className="flex-grow">
                        <label className="text-sm font-medium text-gray-600">Warna Tema</label>
                        <div className="mt-1 h-10 bg-gray-100 rounded-md border border-gray-200 flex items-center px-3 gap-2">
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: '#3B82F6' }}></div>
                            <p className="text-gray-700">#3B82F6</p>
                        </div>
                    </div>
                    <div className="h-10 px-6 bg-blue-600 text-white rounded-md flex items-center justify-center font-semibold text-sm">
                        Simpan
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Diberdayakan oleh Dualite Alpha
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
