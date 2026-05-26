import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dropdown, DropdownItem } from '@/components/ui/dropdown-menu';
import { useChatStore } from '@/store/chatStore';
import { APP_CONFIG } from '@/config';
import { Send, Plus, MessageSquare, Trash2, Settings, ChevronDown, Sparkles, Brain } from 'lucide-react';

export function Chat() {
  const [input, setInput] = useState('');
  const { conversations, activeConversation, messages, isStreaming, selectedModel, setSelectedModel, addMessage, appendToLastMessage, setActiveConversation, addConversation, deleteConversation, clearMessages, setIsStreaming } = useChatStore();

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;

    const userMsg = {
      id: Date.now().toString(),
      conversation_id: activeConversation?.id || 'new',
      role: 'user' as const,
      content: input,
      model: selectedModel,
      tokens_used: 0,
      created_at: new Date().toISOString(),
    };
    addMessage(userMsg);

    const aiMsg = {
      id: (Date.now() + 1).toString(),
      conversation_id: activeConversation?.id || 'new',
      role: 'assistant' as const,
      content: '',
      model: selectedModel,
      tokens_used: 0,
      created_at: new Date().toISOString(),
    };
    addMessage(aiMsg);
    setInput('');
    setIsStreaming(true);

    // Simulate streaming
    const response = "I'm BEGPT, your AI intelligence for the onchain civilization. How can I help you today? I can assist with token analysis, market insights, and trading strategies.";
    let i = 0;
    const interval = setInterval(() => {
      if (i < response.length) {
        appendToLastMessage(response[i]);
        i++;
      } else {
        clearInterval(interval);
        setIsStreaming(false);
      }
    }, 20);
  };

  const startNewChat = () => {
    const conv = {
      id: Date.now().toString(),
      user_id: 'current-user',
      title: 'New Chat',
      model: selectedModel,
      message_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    addConversation(conv);
    setActiveConversation(conv);
    clearMessages();
  };

  const quickPrompts = [
    'Scan a token for me',
    'What are the trending narratives?',
    'Is this token safe to buy?',
    'Explain liquidity pools',
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Sidebar */}
      <div className="w-72 shrink-0 flex flex-col gap-4">
        <Button onClick={startNewChat} className="justify-start gap-2">
          <Plus size={16} />
          New Chat
        </Button>

        <div className="flex-1 overflow-y-auto space-y-1">
          {conversations.length === 0 && (
            <p className="text-gray-500 text-sm text-center py-8">No conversations yet</p>
          )}
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveConversation(c)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                activeConversation?.id === c.id
                  ? 'bg-purple-500/20 text-purple-300'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <MessageSquare size={14} className="shrink-0" />
              <span className="flex-1 truncate">{c.title}</span>
              <button
                onClick={(e) => { e.stopPropagation(); deleteConversation(c.id); }}
                className="opacity-0 group-hover:opacity-100 hover:text-red-400"
              >
                <Trash2 size={12} />
              </button>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {!activeConversation ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <Brain size={48} className="text-purple-500/30 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">Start a conversation</h2>
            <p className="text-gray-400 text-sm mb-8">Chat with AI about crypto, tokens, and more</p>
            <div className="grid grid-cols-2 gap-3 max-w-lg">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => { startNewChat(); setInput(p); }}
                  className="text-left px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-gray-300 text-sm hover:bg-white/10 hover:border-purple-500/30 transition-all"
                >
                  <Sparkles size={14} className="inline mr-2 text-purple-400" />
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-purple-600/30 text-white border border-purple-500/20'
                        : 'glass text-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    {msg.role === 'assistant' && isStreaming && msg.id === messages[messages.length - 1]?.id && (
                      <span className="inline-block w-1.5 h-4 bg-purple-400 animate-pulse ml-1" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="shrink-0 border-t border-white/5 pt-4">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  placeholder="Ask anything about crypto..."
                  className="min-h-[44px] max-h-[120px]"
                  rows={1}
                />
                <Button onClick={handleSend} disabled={!input.trim() || isStreaming} size="icon" className="shrink-0 h-11 w-11">
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </>
        )}

        {/* Model Selector */}
        <div className="shrink-0 flex items-center justify-between pt-2">
          <Dropdown
            trigger={
              <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5">
                <Settings size={14} />
                {selectedModel}
                <ChevronDown size={14} />
              </button>
            }
          >
            {APP_CONFIG.AI_MODELS.map((m) => (
              <DropdownItem key={m} onClick={() => setSelectedModel(m)}>
                {m}
              </DropdownItem>
            ))}
          </Dropdown>
        </div>
      </div>
    </div>
  );
}
