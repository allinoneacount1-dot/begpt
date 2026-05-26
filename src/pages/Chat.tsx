import { useState, useRef, useEffect } from 'react';
import { Send, Plus, MessageSquare, ChevronDown, Sparkles, Brain, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useChatStore } from '@/store/chatStore';
import { streamChat } from '@/services/ai';
import { cn } from '@/lib/utils';

const MODELS = [
  { id: 'openrouter/auto', name: 'Auto (Recommended)', provider: 'OpenRouter' },
  { id: 'anthropic/claude-sonnet-4', name: 'Claude Sonnet 4', provider: 'Anthropic' },
  { id: 'openai/gpt-4o', name: 'GPT-4o', provider: 'OpenAI' },
  { id: 'google/gemini-2.0-flash', name: 'Gemini 2.0 Flash', provider: 'Google' },
  { id: 'deepseek/deepseek-chat', name: 'DeepSeek V3', provider: 'DeepSeek' },
];

const QUICK_PROMPTS = [
  'Explain this token chart',
  'Analyze whale movements',
  'Find trending narratives',
  'Check rug pull risk',
];

export function Chat() {
  const [input, setInput] = useState('');
  const [localStreaming, setLocalStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showModelPicker, setShowModelPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY || '';

  const {
    conversations,
    activeId,
    messages,
    selectedModel,
    addConversation,
    setActiveId,
    addMessage,
    appendToLastMessage,
    setModel,
    renameConversation,
  } = useChatStore();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const activeConversation = conversations.find((c) => c.id === activeId);
  const currentModel = MODELS.find((m) => m.id === selectedModel) || MODELS[0];

  const handleNewChat = () => {
    const id = Date.now().toString();
    addConversation({
      id,
      user_id: '',
      title: 'New Chat',
      model: selectedModel,
      message_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    setActiveId(id);
  };

  const handleSend = async (text?: string) => {
    const content = text || input.trim();
    if (!content || localStreaming) return;

    let convId = activeId;
    if (!convId) {
      convId = Date.now().toString();
      addConversation({
        id: convId,
        user_id: '',
        title: content.slice(0, 40) + (content.length > 40 ? '...' : ''),
        model: selectedModel,
        message_count: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      setActiveId(convId);
    }

    const convTitle = conversations.find((c) => c.id === convId)?.title;
    if (convTitle === 'New Chat') {
      renameConversation(convId, content.slice(0, 40) + (content.length > 40 ? '...' : ''));
    }

    const userMsgId = Date.now().toString();
    addMessage({
      id: userMsgId,
      conversation_id: convId,
      role: 'user',
      content,
      model: selectedModel,
      tokens_used: 0,
      created_at: new Date().toISOString(),
    });
    setInput('');
    setLocalStreaming(true);

    const assistantMsgId = (Date.now() + 1).toString();
    addMessage({
      id: assistantMsgId,
      conversation_id: convId,
      role: 'assistant',
      content: '',
      model: selectedModel,
      tokens_used: 0,
      created_at: new Date().toISOString(),
    });

    try {
      let streamedContent = '';
      await streamChat({
        model: currentModel.id,
        messages: messages
          .filter((m) => m.conversation_id === convId)
          .map((m: typeof messages[0]) => ({ role: m.role, content: m.content })),
        apiKey,
        onStream: (chunk: string) => {
          streamedContent += chunk;
          appendToLastMessage(chunk);
        },
      });
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Failed to get response';
      appendToLastMessage(`\n\n⚠️ Error: ${errMsg}`);
    } finally {
      setLocalStreaming(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-200px)] gap-4">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 hidden lg:flex flex-col gap-3">
        <Button onClick={handleNewChat} variant="gradient" className="w-full justify-center gap-2">
          <Plus size={16} /> New Chat
        </Button>
        <div className="flex-1 overflow-y-auto space-y-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveId(conv.id)}
              className={cn(
                'w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors',
                conv.id === activeId
                  ? 'bg-purple-500/20 text-purple-300'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              )}
            >
              <div className="flex items-center gap-2">
                <MessageSquare size={14} className="flex-shrink-0" />
                <span className="truncate">{conv.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Model Picker */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowModelPicker(!showModelPicker)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-sm text-gray-300 hover:bg-white/10"
            >
              <Brain size={14} />
              {currentModel.name}
              <ChevronDown size={12} />
            </button>
            {showModelPicker && (
              <div className="absolute top-full left-0 mt-1 w-64 rounded-xl border border-white/10 bg-gray-900/95 backdrop-blur-xl shadow-2xl z-50 p-1">
                {MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setModel(model.id);
                      setShowModelPicker(false);
                    }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      model.id === selectedModel
                        ? 'bg-purple-500/20 text-purple-300'
                        : 'text-gray-400 hover:bg-white/5'
                    )}
                  >
                    <div className="font-medium">{model.name}</div>
                    <div className="text-xs text-gray-500">{model.provider}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Badge variant="outline">
            <Sparkles size={12} className="mr-1" /> AI Chat
          </Badge>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-2">
          {messages.filter((m) => m.conversation_id === activeId).length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center">
                <Brain size={32} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">How can I help you today?</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Ask about tokens, charts, on-chain analysis, or anything crypto
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 max-w-md">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="px-3 py-2 rounded-xl border border-white/10 bg-white/5 text-sm text-gray-300 hover:bg-white/10 transition-colors text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages
            .filter((msg) => msg.conversation_id === activeId)
            .map((msg) => (
              <div
                key={msg.id}
                className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-3',
                    msg.role === 'user'
                      ? 'bg-purple-600/30 border border-purple-500/20 text-white'
                      : 'bg-white/5 border border-white/10 text-gray-200'
                  )}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-invert prose-sm max-w-none prose-p:my-2 prose-headings:my-3 prose-ul:my-2 prose-li:my-0.5 prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/10 prose-code:text-purple-300">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content || '▊'}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  )}
                  {msg.role === 'assistant' && msg.content && (
                    <button
                      onClick={() => handleCopy(msg.content, msg.id)}
                      className="mt-2 flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300"
                    >
                      {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                      {copiedId === msg.id ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything about crypto, tokens, on-chain data..."
            className="min-h-[52px] max-h-[120px] resize-none"
            rows={1}
          />
          <Button
            onClick={() => handleSend()}
            disabled={localStreaming || !input.trim()}
            variant="gradient"
            className="h-[52px] px-4"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
