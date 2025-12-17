import { create } from 'zustand';

export type MessageType = 'text' | 'routine-card' | 'workout-summary';

export interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  type: MessageType;
  metadata?: any; // Para datos de cards
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isThinking: boolean;

  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  setThinking: (status: boolean) => void;
  clearHistory: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: 'welcome-1',
      role: 'agent',
      content: '¡Hola! Soy Rabbit. Veo que completaste tu perfil. ¿Quieres que prepare tu primera rutina basada en el equipo que escaneamos?',
      type: 'text',
      timestamp: new Date()
    }
  ],
  isThinking: false,

  addMessage: (msg) => set((state) => ({
    messages: [...state.messages, {
      ...msg,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date()
    }]
  })),
  setThinking: (status) => set({ isThinking: status }),
  clearHistory: () => set({ messages: [] }),
}));
