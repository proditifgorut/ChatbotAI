import React, { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';
import { ChatbotConfig } from '../types/chatbot';

interface CodeGeneratorProps {
  config: ChatbotConfig;
}

const CodeGenerator: React.FC<CodeGeneratorProps> = ({ config }) => {
  const [copied, setCopied] = useState(false);

  const generateCode = () => {
    return `<!-- Tambahkan kode ini sebelum tag </body> di situs web Anda -->
<script>
  window.chatbotConfig = ${JSON.stringify(config, null, 2)};
</script>
<script src="https://your-domain.com/chatbot-widget.js" defer></script>`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Gagal menyalin teks: ', err);
      alert('Gagal menyalin kode. Silakan coba lagi.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <Code className="text-blue-600" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">Kode Integrasi</h2>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Tersalin!' : 'Salin Kode'}
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre className="text-green-400 text-sm">
          <code>{generateCode()}</code>
        </pre>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">Cara menggunakan:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
          <li>Salin cuplikan kode di atas.</li>
          <li>Tempelkan tepat sebelum tag penutup &lt;/body&gt; di situs web Anda.</li>
          <li>Widget chatbot akan muncul secara otomatis.</li>
          <li className="font-medium">Catatan: Anda perlu meng-host file <code className="text-xs bg-blue-200 p-1 rounded">chatbot-widget.js</code> dan memperbarui URL-nya.</li>
        </ol>
      </div>
    </div>
  );
};

export default CodeGenerator;
