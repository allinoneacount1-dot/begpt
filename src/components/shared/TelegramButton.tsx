import { APP_CONFIG } from '@/config';
import { Send } from 'lucide-react';

export function TelegramButton() {
  return (
    <a
      href={APP_CONFIG.SOCIALS.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
    >
      <Send size={18} />
      <span className="text-sm font-medium">Telegram</span>
    </a>
  );
}
