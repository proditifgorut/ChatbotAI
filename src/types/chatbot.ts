export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface ChatResponse {
  id: string;
  trigger: string;
  response: string;
  keywords?: string[];
}

export interface ChatbotConfig {
  name: string;
  welcomeMessage: string;
  placeholder: string;
  themeColor: string;
  responses: ChatResponse[];
  botAvatar?: string;
  position: 'bottom-right' | 'bottom-left';
}

export const defaultConfig: ChatbotConfig = {
  name: 'Asisten Virtual',
  welcomeMessage: 'Halo! Ada yang bisa saya bantu hari ini?',
  placeholder: 'Ketik pesan Anda...',
  themeColor: '#3B82F6',
  position: 'bottom-right',
  responses: [
    {
      id: '1',
      trigger: 'greeting',
      response: 'Halo! Senang bertemu dengan Anda. Ada yang bisa saya bantu?',
      keywords: ['hai', 'halo', 'hei']
    },
    {
      id: '2',
      trigger: 'help',
      response: 'Tentu! Saya di sini untuk membantu. Silakan tanyakan apa saja.',
      keywords: ['bantu', 'bantuan', 'tolong']
    },
    {
      id: '3',
      trigger: 'thanks',
      response: 'Sama-sama! Saya senang bisa membantu.',
      keywords: ['terima kasih', 'makasih']
    }
  ]
};
