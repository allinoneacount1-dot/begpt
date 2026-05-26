import { APP_CONFIG } from '@/config';
import { Send, Mail } from 'lucide-react';

export function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      <a
        href={APP_CONFIG.SOCIALS.xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all text-sm"
      >
        <span className="text-sm font-bold">𝕏</span>
        {APP_CONFIG.SOCIALS.x}
      </a>
      <a
        href={APP_CONFIG.SOCIALS.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all text-sm"
      >
        <Send size={16} />
        {APP_CONFIG.SOCIALS.telegram}
      </a>
      <a
        href={`mailto:${APP_CONFIG.SOCIALS.email}`}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all text-sm"
      >
        <Mail size={16} />
        Email
      </a>
    </div>
  );
}
