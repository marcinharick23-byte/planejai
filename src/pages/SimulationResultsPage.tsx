import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightCardProps';
import { Card } from '@/components/features/SimulationResults/Card';
import { PageHero } from '@/components/shared/PageHero';
import { useSimulationStorage } from '@/hooks/useSimulationStorage';
import { calcMonthlySavings } from '@/utils/simulation';
import { CalendarClock, CreditCardIcon, Goal, Landmark, PiggyBank, Wallet } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { FinancialCharts } from '@/components/charts/FinancialCharts';
import { AIChat } from '@/components/chat/AIChat';

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>();
  const { getFormData } = useSimulationStorage();

  const data = id ? getFormData(id) : null;

  if (!data) {
    return (
      <main className='mx-auto max-w-4xl px-4 py-20 text-center'>
        <h2 className='text-foreground text-xl font-bold'>Simulação não encontrada.</h2>
        <p className='text-muted-foreground mt-2'>
          Os dados solicitados não existem ou foram excluídos.
        </p>
      </main>
    );
  }

  const monthlySavings = calcMonthlySavings(data);

  return (
    <main className='mx-auto max-w-7xl px-4 py-10 sm:py-14'>
      <PageHero
        title='Resultado da sua simulação'
        subtitle='Com base no seu perfil financeiro e objetivos.'
      />

      {/* Cards de Resumo */}
      <div className='mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3'>
        <Card icon={Goal} label='Custo da Meta' value={data.goalAmount} subtitle={data.goalName} />
        <Card
          icon={CalendarClock}
          label='Prazo'
          value={`${data.goalDeadline} meses`}
          subtitle='Prazo para atingir a meta'
        />
        <Card
          variant='primary'
          icon={PiggyBank}
          label='Economia mensal'
          value={`R$ ${monthlySavings.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtitle='Economia mensal necessária'
        />
      </div>

      {/* Seção de Gráficos Recharts */}
      <section className='mb-8'>
        <h2 className='text-foreground mb-4 text-lg font-bold'>Análise Gráfica do Planejamento</h2>
        <FinancialCharts simulation={data} />
      </section>

      {/* Diagnóstico de IA & Orçamento & Chat */}
      <div className='grid gap-6 lg:grid-cols-3'>
        <div className='flex flex-col gap-6 lg:col-span-2'>
          <AIInsightsCard simulationId={data.id} />
          <AIChat simulation={data} />
        </div>

        <div className='flex flex-col gap-6'>
          <Card
            icon={Wallet}
            label='Renda mensal'
            value={data.income}
            subtitle='Renda total bruta por mês'
          />
          <Card
            icon={CreditCardIcon}
            label='Custos Fixos de Vida'
            value={data.expenses}
            subtitle='Gastos essenciais por mês'
          />
          <Card
            icon={Landmark}
            label='Dívidas / Parcelas'
            value={data.debts}
            subtitle='Valor comprometido em parcelas/depósito'
          />
        </div>
      </div>
    </main>
  );
}
