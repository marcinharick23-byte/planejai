import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import { parseCurrency } from '@/utils/currency';
import { calcMonthlySavings } from '@/utils/simulation';
import { type SimulationRecord } from '@/data/simulation';

interface FinancialChartsProps {
  simulation: SimulationRecord;
}

export function FinancialCharts({ simulation }: FinancialChartsProps) {
  const income = parseCurrency(simulation.income);
  const expenses = parseCurrency(simulation.expenses);
  const debts = parseCurrency(simulation.debts);
  const goalAmount = parseCurrency(simulation.goalAmount);
  const deadline = parseInt(simulation.goalDeadline) || 1;

  // Renda Restante / Valor Disponível
  const monthlySavings = calcMonthlySavings(simulation);
  const leftOver = Math.max(0, income - expenses - debts);

  // Gráfico 1: Pizza - Distribuição Orçamentária
  const pieData = [
    { name: 'Despesas Fixas', value: expenses, color: '#f43f5e' }, // rose-500
    { name: 'Dívidas & Parcelas', value: debts, color: '#f59e0b' }, // amber-500
    { name: 'Disponível / Sobra', value: leftOver, color: '#10b981' }, // emerald-500
  ].filter((item) => item.value > 0);

  // Gráfico 2: Barras - Comparativo da Meta
  const projectedTotal = monthlySavings * deadline;
  const barData = [
    {
      name: 'Custo da Meta',
      valor: goalAmount,
      fill: 'var(--color-primary, #3b82f6)',
    },
    {
      name: 'Acumulado Projetado',
      valor: projectedTotal,
      fill: projectedTotal >= goalAmount ? '#10b981' : '#f59e0b',
    },
  ];

  // Gráfico 3: Linha - Evolução Temporal
  const lineData = Array.from({ length: deadline }, (_, index) => {
    const month = index + 1;
    return {
      mes: `Mês ${month}`,
      acumulado: monthlySavings * month,
      metaRequerida: (goalAmount / deadline) * month,
    };
  });

  const formatBRL = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className='mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {/* CARD GRÁFICO 1: PIZZA */}
      <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-6 shadow-sm'>
        <div>
          <h3 className='text-foreground mb-1 text-sm font-semibold'>Distribuição Orçamentária</h3>
          <p className='text-muted-foreground mb-4 text-xs'>
            Como sua renda mensal de {formatBRL(income)} está distribuída.
          </p>
        </div>
        <div className='flex h-60 w-full items-center justify-center'>
          {pieData.length > 0 ? (
            <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                  data={pieData}
                  cx='50%'
                  cy='50%'
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey='value'
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [formatBRL(Number(value ?? 0)), 'Valor']}
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    borderColor: 'var(--color-border)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend
                  layout='horizontal'
                  verticalAlign='bottom'
                  align='center'
                  iconType='circle'
                  wrapperStyle={{ fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className='text-muted-foreground text-sm'>Sem dados de distribuição.</p>
          )}
        </div>
      </div>

      {/* CARD GRÁFICO 2: BARRAS */}
      <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-6 shadow-sm'>
        <div>
          <h3 className='text-foreground mb-1 text-sm font-semibold'>Meta vs. Projetado</h3>
          <p className='text-muted-foreground mb-4 text-xs'>
            Comparação entre o custo total da meta e o acumulado previsto em {deadline} meses.
          </p>
        </div>
        <div className='h-60 w-full'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={barData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid
                strokeDasharray='3 3'
                vertical={false}
                stroke='var(--color-border)'
                opacity={0.3}
              />
              <XAxis
                dataKey='name'
                stroke='var(--color-muted-foreground)'
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={(value) => `R$${value / 1000}k`}
                stroke='var(--color-muted-foreground)'
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value) => [formatBRL(Number(value ?? 0)), 'Total']}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  borderColor: 'var(--color-border)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey='valor' radius={[6, 6, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CARD GRÁFICO 3: LINHA */}
      <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-6 shadow-sm md:col-span-2 lg:col-span-1'>
        <div>
          <h3 className='text-foreground mb-1 text-sm font-semibold'>Evolução do Acúmulo</h3>
          <p className='text-muted-foreground mb-4 text-xs'>
            Projeção da evolução de suas economias mês a mês até o prazo final.
          </p>
        </div>
        <div className='h-60 w-full'>
          <ResponsiveContainer width='100%' height='100%'>
            <LineChart data={lineData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='var(--color-border)' opacity={0.3} />
              <XAxis
                dataKey='mes'
                stroke='var(--color-muted-foreground)'
                fontSize={10}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(value) => `R$${value / 1000}k`}
                stroke='var(--color-muted-foreground)'
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value) => [formatBRL(Number(value ?? 0)), 'Acumulado']}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  borderColor: 'var(--color-border)',
                  borderRadius: '8px',
                }}
              />
              <Line
                type='monotone'
                dataKey='acumulado'
                stroke='var(--color-primary, #3b82f6)'
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 1 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type='monotone'
                dataKey='metaRequerida'
                stroke='#6b7280'
                strokeDasharray='5 5'
                strokeWidth={1}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
