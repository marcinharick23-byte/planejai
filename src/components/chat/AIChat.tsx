import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Bot, Send, User } from 'lucide-react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import type { ChatMessage, SimulationRecord } from '@/data/simulation';
import { useSimulationStorage } from '@/hooks/useSimulationStorage';
import { sendMessageToAI } from '@/services/aiService';

interface AIChatProps {
  simulation: SimulationRecord;
}

export function AIChat({ simulation }: AIChatProps) {
  const { updateSimulation } = useSimulationStorage();

  const [messages, setMessages] = useState<ChatMessage[]>(
    () => simulation.chatHistory ?? [],
  );
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: messages.length > 0 ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const persistMessages = (updatedMessages: ChatMessage[]) => {
    updateSimulation(simulation.id, {
      ...simulation,
      chatHistory: updatedMessages,
    });
  };

  const handleSendMessage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userText = inputValue.trim();

    if (!userText || isLoading) {
      return;
    }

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
    persistMessages(updatedMessages);

    try {
      // O histórico é enviado separadamente para evitar duplicação
      // no contexto principal da simulação.
      const { chatHistory: _chatHistory, ...simulationContext } = simulation;

      const responseText = await sendMessageToAI(
        simulationContext,
        updatedMessages.map(({ sender, text }) => ({
          sender,
          text,
        })),
        userText,
      );

      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toISOString(),
      };

      const finalMessages = [...updatedMessages, aiMessage];

      setMessages(finalMessages);
      persistMessages(finalMessages);
    } catch (error) {
      console.error('Erro ao enviar mensagem para a IA:', error);
      setError('Desculpe, ocorreu um erro ao enviar sua mensagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='bg-card border-border flex h-[500px] flex-col rounded-2xl border shadow-sm'>
      {/* Header do Chat */}
      <div className='border-border bg-muted/20 flex items-center gap-2 rounded-t-2xl border-b p-4'>
        <div className='bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-full font-bold'>
          ✨
        </div>

        <div>
          <h4 className='text-foreground text-sm font-bold'>
            Educador Financeiro IA
          </h4>

          <p className='text-muted-foreground text-xs'>
            Tire dúvidas sobre a meta: {simulation.goalName}
          </p>
        </div>
      </div>

      {/* Conteúdo das mensagens */}
      <div className='flex-1 space-y-4 overflow-y-auto p-4'>
        {messages.length === 0 && (
          <div className='mx-auto flex h-full max-w-xs flex-col items-center justify-center space-y-2 text-center'>
            <Bot size={32} className='text-primary animate-pulse' />

            <h5 className='text-foreground text-sm font-semibold'>
              Inicie uma conversa
            </h5>

            <p className='text-muted-foreground text-xs'>
              Pergunte coisas como "Onde posso cortar gastos?", "Como conseguir
              renda extra?" ou "O prazo é realista?".
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex max-w-[85%] items-start gap-2.5 ${
              message.sender === 'user'
                ? 'ml-auto flex-row-reverse'
                : 'mr-auto'
            }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                message.sender === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted border-border text-foreground border'
              }`}
            >
              {message.sender === 'user' ? (
                <User size={14} />
              ) : (
                <Bot size={14} />
              )}
            </div>

            <div
              className={`rounded-2xl p-3 text-sm leading-relaxed ${
                message.sender === 'user'
                  ? 'bg-primary text-primary-foreground rounded-tr-none'
                  : 'bg-muted border-border text-foreground rounded-tl-none border'
              }`}
            >
              <p className='whitespace-pre-line'>{message.text}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className='mr-auto flex max-w-[85%] items-start gap-2.5'>
            <div className='bg-muted border-border text-foreground flex h-7 w-7 shrink-0 items-center justify-center rounded-full border'>
              <Bot size={14} className='animate-spin' />
            </div>

            <div className='bg-muted border-border text-foreground min-w-[200px] flex-1 rounded-2xl rounded-tl-none border p-3'>
              <Skeleton
                count={2}
                baseColor='var(--color-skeleton-base)'
                highlightColor='var(--color-skeleton-highlight)'
              />
            </div>
          </div>
        )}

        {error && (
          <div className='flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400'>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Formulário de Input */}
      <form
        onSubmit={handleSendMessage}
        className='border-border flex gap-2 border-t p-4'
      >
        <input
          type='text'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder='Tire suas dúvidas financeiras...'
          disabled={isLoading}
          className='bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-primary/40 focus:border-primary flex-1 rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 disabled:opacity-60'
        />

        <button
          type='submit'
          disabled={!inputValue.trim() || isLoading}
          aria-label='Enviar mensagem'
          className='bg-primary hover:bg-primary/95 text-primary-foreground flex cursor-pointer items-center justify-center rounded-xl p-2.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50'
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}