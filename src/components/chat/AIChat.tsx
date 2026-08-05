import React, { useState, useEffect, useRef } from 'react';
import { sendMessageToAI, type ChatMessage } from '@/services/aiService';
import { useSimulationStorage } from '@/hooks/useSimulationStorage';
import { type SimulationRecord } from '@/data/simulation';
import { Send, Bot, User, RefreshCw, AlertCircle } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface AIChatProps {
  simulation: SimulationRecord;
}

export function AIChat({ simulation }: AIChatProps) {
  const { updateSimulation } = useSimulationStorage();
  const [messages, setMessages] = useState<ChatMessage[]>(() => simulation.chatHistory || []);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Rolagem suave para baixo a cada nova mensagem
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue.trim();
    setInputValue('');
    setError(null);
    setIsLoading(true);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    // Persistir no LocalStorage
    updateSimulation(simulation.id, {
      ...simulation,
      chatHistory: updatedMessages,
    });

    try {
      // Remover o histórico do payload principal para não duplicar contexto no aiService
      const { chatHistory, ...simulationContext } = simulation;
      
      const responseText = await sendMessageToAI(
        simulationContext,
        updatedMessages.map(m => ({ sender: m.sender, text: m.text })),
        userText
      );

      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toISOString(),
      };

      const finalMessages = [...updatedMessages, aiMessage];
      setMessages(finalMessages);

      updateSimulation(simulation.id, {
        ...simulation,
        chatHistory: finalMessages,
      });
    } catch (err) {
      setError('Desculpe, ocorreu um erro ao enviar sua mensagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm flex flex-col h-[500px]">
      {/* Header do Chat */}
      <div className="p-4 border-b border-border flex items-center gap-2 bg-muted/20 rounded-t-2xl">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
          ✨
        </div>
        <div>
          <h4 className="text-sm font-bold text-foreground">Educador Financeiro IA</h4>
          <p className="text-xs text-muted-foreground">Tire dúvidas sobre a meta: {simulation.goalName}</p>
        </div>
      </div>

      {/* Conteúdo das mensagens */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xs mx-auto space-y-2">
            <Bot size={32} className="text-primary animate-pulse" />
            <h5 className="text-sm font-semibold text-foreground">Inicie uma conversa</h5>
            <p className="text-xs text-muted-foreground">
              Pergunte coisas como "Onde posso cortar gastos?", "Como conseguir renda extra?" ou "O prazo é realista?".
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted border border-border text-foreground'
              }`}
            >
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div
              className={`p-3 rounded-2xl text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-primary text-primary-foreground rounded-tr-none'
                  : 'bg-muted border border-border text-foreground rounded-tl-none'
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-2.5 mr-auto max-w-[85%]">
            <div className="w-7 h-7 rounded-full bg-muted border border-border text-foreground flex items-center justify-center shrink-0">
              <Bot size={14} className="animate-spin" />
            </div>
            <div className="p-3 bg-muted border border-border text-foreground rounded-2xl rounded-tl-none flex-1 min-w-[200px]">
              <Skeleton count={2} baseColor="var(--color-skeleton-base)" highlightColor="var(--color-skeleton-highlight)" />
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950/20 dark:text-red-400 rounded-xl border border-red-200 dark:border-red-900/30">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Formulário de Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-border flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Tire suas dúvidas financeiras..."
          disabled={isLoading}
          className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="bg-primary hover:bg-primary/95 text-primary-foreground p-2.5 rounded-xl transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
