
import { create } from 'zustand';
import type { AIConversation, AIMessage } from '@/types';

interface ChatState {
  conversations: AIConversation[];
  activeConversation: AIConversation | null;
  messages: AIMessage[];
  isStreaming: boolean;
  selectedModel: string;
  activeId: string | null;
  addConversation: (conv: AIConversation) => void;
  setActiveConversation: (conv: AIConversation | null) => void;
  setActiveId: (id: string | null) => void;
  setModel: (model: string) => void;
  addMessage: (msg: AIMessage) => void;
  appendToLastMessage: (content: string) => void;
  setIsStreaming: (streaming: boolean) => void;
  setSelectedModel: (model: string) => void;
  clearMessages: () => void;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, title: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  activeConversation: null,
  activeId: null,
  messages: [],
  isStreaming: false,
  selectedModel: 'GPT-4o',

  addConversation: (conv) =>
    set((s) => ({ conversations: [conv, ...s.conversations] })),

  setActiveConversation: (conv) =>
    set({ activeConversation: conv, messages: [] }),

  addMessage: (msg) =>
    set((s) => ({ messages: [...s.messages, msg] })),

  appendToLastMessage: (content) =>
    set((s) => {
      const msgs = [...s.messages];
      if (msgs.length === 0) return s;
      msgs[msgs.length - 1] = {
        ...msgs[msgs.length - 1],
        content: msgs[msgs.length - 1].content + content,
      };
      return { messages: msgs };
    }),

  setIsStreaming: (streaming) => set({ isStreaming: streaming }),
  setSelectedModel: (model) => set({ selectedModel: model }),
  setActiveId: (id) => set({ activeId: id }),
  setModel: (model) => set({ selectedModel: model }),
  clearMessages: () => set({ messages: [] }),

  deleteConversation: (id) =>
    set((s) => ({
      conversations: s.conversations.filter((c) => c.id !== id),
      activeConversation:
        s.activeConversation?.id === id ? null : s.activeConversation,
    })),

  renameConversation: (id, title) =>
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === id ? { ...c, title } : c
      ),
    })),
}));
