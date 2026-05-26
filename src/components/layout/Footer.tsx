import { APP_CONFIG } from '@/config';
import { Send, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0f] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="gradient-text text-xl font-bold">{APP_CONFIG.APP_NAME}</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">{APP_CONFIG.APP_TAGLINE}</p>
            <p className="text-gray-500 text-xs">Launching on {APP_CONFIG.LAUNCH}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Networks</h4>
            <ul className="space-y-2">
              {APP_CONFIG.NETWORKS.map((n) => (
                <li key={n} className="text-gray-400 text-sm">{n}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Community</h4>
            <div className="flex gap-3">
              <a href={APP_CONFIG.SOCIALS.xUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all">
                <span className="text-sm font-bold">𝕏</span>
              </a>
              <a href={APP_CONFIG.SOCIALS.telegramUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all">
                <Send size={18} />
              </a>
              <a href={`mailto:${APP_CONFIG.SOCIALS.email}`} className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-xs">© {new Date().getFullYear()} {APP_CONFIG.APP_NAME}. All rights reserved.</p>
          <p className="text-gray-600 text-xs mt-1">DYOR | NFA</p>
        </div>
      </div>
    </footer>
  );
}
