import { type SimulationRecord } from '@/data/simulation';

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[];
    };
  }[];
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY);
const MODEL_NAME = 'gemini-flash-latest';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

const callGeminiAPI = async (prompt: string) => {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }

  return (await response.json()) as GeminiResponse;
};

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible';
    content: string;
  };
  diagnosis: { content: string };
  suggestions: { items: string[] };
  extraIncome: { items: string[] };
  investment: { items: string[] };
  motivation: { content: string };
  actionPlan?: string[];
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt);
  const json = response.candidates[0].content.parts[0].text;
  // Remove markdown wrap if Gemini decides to put it
  const cleanJson = json.replace(/```json\n?|```/g, '').trim();
  return JSON.parse(cleanJson) as InsightData;
};

export const sendMessageToAI = async (
  simulation: Omit<SimulationRecord, 'chatHistory'>,
  history: { sender: 'user' | 'assistant'; text: string }[],
  newMessage: string
): Promise<string> => {
  const chatContext = history
    .map((msg) => `${msg.sender === 'user' ? 'Usuário' : 'IA'}: ${msg.text}`)
    .join('\n');

  const prompt = `Você é o educador financeiro inteligente do app Planej.ai.
Responda de forma direta, acolhedora, objetiva e prática. Fale em segunda pessoa ("você").

Contexto da Simulação Financeira do Usuário:
- Meta: ${simulation.goalName}
- Custo da meta: R$ ${simulation.goalAmount}
- Prazo: ${simulation.goalDeadline} meses
- Renda Mensal: R$ ${simulation.income}
- Custos Fixos: R$ ${simulation.expenses}
- Dívidas/Parcelas: R$ ${simulation.debts}

Histórico da Conversa:
${chatContext}

Usuário diz: "${newMessage}"

Por favor, responda à pergunta do usuário de forma útil e direta com base nesse contexto financeiro.`;

  const response = await callGeminiAPI(prompt);
  return response.candidates[0].content.parts[0].text.trim();
};

