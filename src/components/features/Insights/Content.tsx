import type { PropsWithChildren } from 'react';

import type { InsightData } from '@/services/aiService';

interface ContentProps {
  insight: InsightData;
}

function Paragraph({ children }: PropsWithChildren) {
  return <p className='text-muted-foreground text-sm leading-relaxed'>{children}</p>;
}

function SectionTitle({ children }: PropsWithChildren) {
  return (
    <h3 className='text-foreground mb-1.5 mt-5 text-sm font-semibold leading-relaxed'>
      {children}
    </h3>
  );
}

function OrderedList({ items }: { items: string[] }) {
  return (
    <ol className='text-muted-foreground ml-6 list-decimal text-sm leading-relaxed'>
      {items.map((item, index) => (
        <li key={index} className='pl-1'>
          {item}
        </li>
      ))}
    </ol>
  );
}

const statusStyles = {
  viable: {
    label: 'Meta viável no prazo',
    className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
  needs_adjustment: {
    label: 'Ajuste necessário',
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  },
  unfeasible: {
    label: 'Meta inviável no prazo',
    className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  },
};

export function Content({ insight }: ContentProps) {
  const status = statusStyles[insight.feasibility.status] ?? null;

  return (
    <div className='lg:scrollbar-thin lg:max-h-93 lg:overflow-y-auto lg:pr-2 lg:[scrollbar-color:var(--border)_transparent]'>
      <section className='flex flex-col gap-2'>
        <div className='flex flex-col items-start gap-2 sm:flex-row'>
          <span className='text-foreground text-sm font-semibold'>🎯 Viabilidade da Meta</span>
          {status && (
            <span
              className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.className}`}
            >
              {status.label}
            </span>
          )}
        </div>
        <Paragraph>{insight.feasibility.content}</Paragraph>
      </section>

      <section>
        <SectionTitle>💰 Diagnóstico Financeiro</SectionTitle>
        <Paragraph>{insight.diagnosis.content}</Paragraph>
      </section>

      <section>
        <SectionTitle>📋 Sugestões Práticas</SectionTitle>
        <OrderedList items={insight.suggestions.items} />
      </section>

      <section>
        <SectionTitle>💡 Como Aumentar sua Renda</SectionTitle>
        <OrderedList items={insight.extraIncome.items} />
      </section>

      <section>
        <SectionTitle>🏦 Sugestões de Investimento</SectionTitle>
        <OrderedList items={insight.investment.items} />
      </section>

      {insight.actionPlan && insight.actionPlan.length > 0 && (
        <section className='bg-primary/5 border-primary/10 mt-5 rounded-xl border p-4'>
          <h3 className='text-primary mb-3 flex items-center gap-1.5 text-sm font-bold'>
            📋 Plano de Ação Recomendado
          </h3>
          <ul className='space-y-2'>
            {insight.actionPlan.map((step, idx) => (
              <li key={idx} className='text-foreground flex items-start gap-2 text-sm'>
                <input
                  type='checkbox'
                  id={`step-${idx}`}
                  className='accent-primary border-border mt-1 h-4 w-4 cursor-pointer rounded'
                />
                <label
                  htmlFor={`step-${idx}`}
                  className='cursor-pointer select-none leading-relaxed'
                >
                  {step}
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <SectionTitle>🚀 Mensagem Final</SectionTitle>
        <Paragraph>{insight.motivation.content}</Paragraph>
      </section>
    </div>
  );
}
