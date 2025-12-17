'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useChatStore, Message } from '@/stores/chat-store';
import { AppInput } from '@/components/ui/AppInput';
import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { Bot, Mic, Send, Image as ImageIcon, Dumbbell } from 'lucide-react';

export const ChatInterface = () => {
  const { messages, addMessage, isThinking, setThinking } = useChatStore();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // 1. User Message
    addMessage({ role: 'user', content: inputValue, type: 'text' });
    const userText = inputValue;
    setInputValue('');
    setThinking(true);

    // 2. Mock AI Agent Loop
    setTimeout(() => {
      // Simple Keyword Logic for Mocking Tools
      if (userText.toLowerCase().includes('rutina')) {
        addMessage({
          role: 'agent',
          content: 'He analizado tu perfil y equipo. Aquí tienes una propuesta de rutina de Hipertrofia para 4 días.',
          type: 'text'
        });
        // Tool Output (Card)
        setTimeout(() => {
            addMessage({
                role: 'agent',
                content: 'Plan Generado: Hipertrofia V1',
                type: 'routine-card',
                metadata: { name: 'Hipertrofia V1', duration: '4 Semanas', focus: 'Ganancia Muscular' }
            });
            setThinking(false);
        }, 500);

      } else if (userText.toLowerCase().includes('dieta') || userText.toLowerCase().includes('comida')) {
        addMessage({
          role: 'agent',
          content: 'Recuerda que tu objetivo es ganar masa. Intenta priorizar proteínas en cada comida. ¿Quieres que analice una foto de tu almuerzo?',
          type: 'text'
        });
        setThinking(false);
      } else {
        // Fallback Conversation
        addMessage({
          role: 'agent',
          content: 'Entendido. ¿Cómo te sientes hoy para entrenar?',
          type: 'text'
        });
        setThinking(false);
      }
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center px-4 bg-slate-950/80 backdrop-blur-md fixed top-0 w-full z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-orange-600 flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-sm">Rabbit Trainer</h1>
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${isThinking ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`} />
              <span className="text-xs text-slate-400">{isThinking ? 'Pensando...' : 'Online'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Message List */}
      <main className="flex-1 overflow-y-auto pt-20 pb-24 px-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isThinking && (
          <div className="flex justify-start">
             <div className="bg-slate-800 rounded-2xl rounded-tl-none px-4 py-3 border border-slate-700">
                <div className="flex gap-1">
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce"></span>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 w-full bg-slate-950 border-t border-slate-800 p-4">
        <div className="max-w-4xl mx-auto flex gap-2 items-center">
          <AppButton variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0 text-slate-400 hover:text-orange-500">
            <ImageIcon className="h-5 w-5" />
          </AppButton>
          <div className="flex-1 relative">
             <input
                className="w-full bg-slate-900 border border-slate-800 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-orange-500 text-slate-100 placeholder:text-slate-500"
                placeholder="Escribe un mensaje..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
             />
          </div>
           {inputValue.trim() ? (
              <AppButton onClick={handleSendMessage} size="sm" className="rounded-full w-10 h-10 p-0">
                <Send className="h-4 w-4" />
              </AppButton>
           ) : (
              <AppButton variant="secondary" size="sm" className="rounded-full w-10 h-10 p-0">
                <Mic className="h-4 w-4" />
              </AppButton>
           )}
        </div>
      </footer>
    </div>
  );
};

const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] lg:max-w-[70%] space-y-2`}>
        {/* Text Bubble */}
        {message.type === 'text' && (
             <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                isUser
                  ? 'bg-orange-600 text-white rounded-tr-none'
                  : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none'
              }`}>
              {message.content}
            </div>
        )}

        {/* Routine Card Bubble (Tool Output) */}
        {message.type === 'routine-card' && (
            <Card className="w-64 border-orange-500/50 bg-slate-900/80">
                <div className="p-4">
                    <div className="flex items-center gap-2 mb-2 text-orange-400">
                        <Dumbbell className="h-4 w-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Nueva Rutina</span>
                    </div>
                    <h3 className="font-bold text-lg text-slate-50 mb-1">{message.metadata.name}</h3>
                    <p className="text-xs text-slate-400 mb-4">{message.metadata.duration} • {message.metadata.focus}</p>
                    <AppButton size="sm" className="w-full">Ver Detalles</AppButton>
                </div>
            </Card>
        )}

        {/* Timestamp */}
        <div className={`text-[10px] text-slate-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};
