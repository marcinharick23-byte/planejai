import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSimulationStorage } from '@/hooks/useSimulationStorage';
import { PageHero } from '@/components/shared/PageHero';
import { Button } from '@/components/shared/Button';
import { calcMonthlySavings } from '@/utils/simulation';
import { parseCurrency } from '@/utils/currency';
import {
  TrendingUp,
  Trash2,
  Eye,
  Search,
  Filter,
  Wallet,
  CreditCard,
  PiggyBank,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  FileText,
} from 'lucide-react';

import { useToast } from '@/components/ui/Toast';

export function SimulationHistoryPage() {
  const navigate = useNavigate();
  const { listSimulations, deleteSimulation } = useSimulationStorage();
  const { showToast } = useToast();

  const [simulations, setSimulations] = useState(() => listSimulations());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'viable' | 'needs_adjustment' | 'unfeasible'
  >('all');
  const [simulationToDelete, setSimulationToDelete] = useState<string | null>(null);

  // Executivo / KPIs calculados
  const dashboardStats = useMemo(() => {
    if (simulations.length === 0) {
      return {
        totalSimulations: 0,
        totalIncome: 0,
        totalExpenses: 0,
        totalDebts: 0,
        avgSavingsPercent: 0,
        viableCount: 0,
        unfeasibleCount: 0,
        needsAdjustmentCount: 0,
      };
    }

    let sumIncome = 0;
    let sumExpenses = 0;
    let sumDebts = 0;
    let sumSavingsPercent = 0;
    let viable = 0;
    let unfeasible = 0;
    let needsAdjustment = 0;

    simulations.forEach((sim) => {
      const incomeVal = parseCurrency(sim.income);
      const expensesVal = parseCurrency(sim.expenses);
      const debtsVal = parseCurrency(sim.debts);
      const goalAmountVal = parseCurrency(sim.goalAmount);
      const deadlineVal = parseInt(sim.goalDeadline) || 1;

      sumIncome += incomeVal;
      sumExpenses += expensesVal;
      sumDebts += debtsVal;

      // Economia recomendada (ou real planejada)
      const monthlySavingsNeeded = goalAmountVal / deadlineVal;
      const leftOver = incomeVal - expensesVal - debtsVal;

      // Calcular viabilidade local caso ainda não tenha insight salvo
      let status: 'viable' | 'needs_adjustment' | 'unfeasible' = 'viable';
      if (sim.insight?.feasibility?.status) {
        status = sim.insight.feasibility.status;
      } else {
        const deficit = leftOver - monthlySavingsNeeded;
        if (deficit >= 0) {
          status = 'viable';
        } else if (Math.abs(deficit) <= monthlySavingsNeeded * 0.2) {
          status = 'needs_adjustment';
        } else {
          status = 'unfeasible';
        }
      }

      if (status === 'viable') viable++;
      else if (status === 'unfeasible') unfeasible++;
      else if (status === 'needs_adjustment') needsAdjustment++;

      // Quanto % da renda sobra para economia/meta
      if (incomeVal > 0) {
        const savingsRate = ((incomeVal - expensesVal - debtsVal) / incomeVal) * 100;
        sumSavingsPercent += Math.max(0, savingsRate);
      }
    });

    return {
      totalSimulations: simulations.length,
      totalIncome: sumIncome,
      totalExpenses: sumExpenses,
      totalDebts: sumDebts,
      avgSavingsPercent: sumSavingsPercent / simulations.length,
      viableCount: viable,
      unfeasibleCount: unfeasible,
      needsAdjustmentCount: needsAdjustment,
    };
  }, [simulations]);

  // Filtragem das simulações
  const filteredSimulations = useMemo(() => {
    return simulations.filter((sim) => {
      const matchesSearch = sim.goalName.toLowerCase().includes(searchTerm.toLowerCase());

      if (statusFilter === 'all') return matchesSearch;

      // Determinar o status real
      let status = 'viable';
      if (sim.insight?.feasibility?.status) {
        status = sim.insight.feasibility.status;
      } else {
        const incomeVal = parseCurrency(sim.income);
        const expensesVal = parseCurrency(sim.expenses);
        const debtsVal = parseCurrency(sim.debts);
        const goalAmountVal = parseCurrency(sim.goalAmount);
        const deadlineVal = parseInt(sim.goalDeadline) || 1;
        const leftOver = incomeVal - expensesVal - debtsVal;
        const monthlySavingsNeeded = goalAmountVal / deadlineVal;
        const deficit = leftOver - monthlySavingsNeeded;
        if (deficit >= 0) status = 'viable';
        else if (Math.abs(deficit) <= monthlySavingsNeeded * 0.2) status = 'needs_adjustment';
        else status = 'unfeasible';
      }

      return matchesSearch && status === statusFilter;
    });
  }, [simulations, searchTerm, statusFilter]);

  const handleDeleteClick = (id: string) => {
    setSimulationToDelete(id);
  };

  const handleConfirmDelete = () => {
    if (simulationToDelete) {
      deleteSimulation(simulationToDelete);
      setSimulations(listSimulations());
      setSimulationToDelete(null);
      showToast('Simulação excluída com sucesso!', 'success');
    }
  };

  return (
    <main className='mx-auto max-w-7xl px-4 py-10 sm:py-14'>
      <div className='mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <PageHero
            title='Histórico de Simulações'
            subtitle='Gerencie seus objetivos financeiros salvos e acompanhe o progresso.'
          />
        </div>
        <Button variant='primary' icon={TrendingUp} onClick={() => navigate('/')}>
          Nova Simulação
        </Button>
      </div>

      {/* DASHBOARD EXECUTIVO */}
      {simulations.length > 0 && (
        <section className='mb-10 grid grid-cols-2 gap-4 md:grid-cols-4'>
          <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-5 shadow-sm'>
            <div className='text-muted-foreground mb-2 flex items-center justify-between'>
              <span className='text-xs font-semibold uppercase tracking-wider'>Simulações</span>
              <FileText size={18} className='text-primary' />
            </div>
            <div>
              <p className='text-foreground text-2xl font-bold'>
                {dashboardStats.totalSimulations}
              </p>
              <p className='text-muted-foreground mt-1 text-xs'>Registros totais</p>
            </div>
          </div>

          <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-5 shadow-sm'>
            <div className='text-muted-foreground mb-2 flex items-center justify-between'>
              <span className='text-xs font-semibold uppercase tracking-wider'>
                Renda Analisada
              </span>
              <Wallet size={18} className='text-green-500' />
            </div>
            <div>
              <p className='text-foreground text-2xl font-bold'>
                R${' '}
                {dashboardStats.totalIncome.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
              </p>
              <p className='text-muted-foreground mt-1 text-xs'>Volume financeiro</p>
            </div>
          </div>

          <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-5 shadow-sm'>
            <div className='text-muted-foreground mb-2 flex items-center justify-between'>
              <span className='text-xs font-semibold uppercase tracking-wider'>
                Despesas & Dívidas
              </span>
              <CreditCard size={18} className='text-red-500' />
            </div>
            <div>
              <p className='text-foreground text-2xl font-bold'>
                R${' '}
                {(dashboardStats.totalExpenses + dashboardStats.totalDebts).toLocaleString(
                  'pt-BR',
                  { maximumFractionDigits: 0 },
                )}
              </p>
              <p className='text-muted-foreground mt-1 text-xs'>Total comprometido</p>
            </div>
          </div>

          <div className='bg-card border-border flex flex-col justify-between rounded-2xl border p-5 shadow-sm'>
            <div className='text-muted-foreground mb-2 flex items-center justify-between'>
              <span className='text-xs font-semibold uppercase tracking-wider'>Economia Média</span>
              <PiggyBank size={18} className='text-blue-500' />
            </div>
            <div>
              <p className='text-foreground text-2xl font-bold'>
                {dashboardStats.avgSavingsPercent.toFixed(1)}%
              </p>
              <p className='text-muted-foreground mt-1 text-xs'>Da renda mensal</p>
            </div>
          </div>

          {/* Sub-KPIs de Viabilidade */}
          <div className='bg-muted/30 border-border/55 col-span-2 flex flex-wrap items-center justify-around gap-4 rounded-xl border p-4 md:col-span-4'>
            <div className='flex items-center gap-2'>
              <CheckCircle size={16} className='text-emerald-500' />
              <span className='text-foreground text-sm font-medium'>
                Viáveis: <strong className='text-emerald-500'>{dashboardStats.viableCount}</strong>
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <HelpCircle size={16} className='text-amber-500' />
              <span className='text-foreground text-sm font-medium'>
                Ajustáveis:{' '}
                <strong className='text-amber-500'>{dashboardStats.needsAdjustmentCount}</strong>
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <AlertCircle size={16} className='text-rose-500' />
              <span className='text-foreground text-sm font-medium'>
                Inviáveis:{' '}
                <strong className='text-rose-500'>{dashboardStats.unfeasibleCount}</strong>
              </span>
            </div>
          </div>
        </section>
      )}

      {/* FILTROS E PESQUISA */}
      {simulations.length > 0 && (
        <section className='bg-card border-border mb-6 flex flex-col items-center justify-between gap-4 rounded-xl border p-4 shadow-sm md:flex-row'>
          <div className='relative w-full md:w-96'>
            <span className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
              <Search size={18} className='text-muted-foreground' />
            </span>
            <input
              type='text'
              placeholder='Pesquisar meta...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='border-border bg-background text-foreground focus:ring-primary/40 focus:border-primary w-full rounded-lg border py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2'
            />
          </div>

          <div className='flex w-full items-center gap-2 overflow-x-auto md:w-auto'>
            <span className='text-muted-foreground flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase'>
              <Filter size={14} /> Filtrar por:
            </span>
            <button
              onClick={() => setStatusFilter('all')}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background hover:bg-muted text-muted-foreground border-border'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setStatusFilter('viable')}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === 'viable'
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'bg-background border-emerald-200 text-emerald-500 hover:bg-emerald-50/10 dark:border-emerald-900/30'
              }`}
            >
              Viáveis
            </button>
            <button
              onClick={() => setStatusFilter('needs_adjustment')}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === 'needs_adjustment'
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'bg-background border-amber-200 text-amber-500 hover:bg-amber-50/10 dark:border-amber-900/30'
              }`}
            >
              Ajustáveis
            </button>
            <button
              onClick={() => setStatusFilter('unfeasible')}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === 'unfeasible'
                  ? 'border-rose-500 bg-rose-500 text-white'
                  : 'bg-background border-rose-200 text-rose-500 hover:bg-rose-50/10 dark:border-rose-900/30'
              }`}
            >
              Inviáveis
            </button>
          </div>
        </section>
      )}

      {/* LISTA DE CARDS */}
      {filteredSimulations.length > 0 ? (
        <section className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {filteredSimulations.map((sim) => {
            const incomeVal = parseCurrency(sim.income);
            const expensesVal = parseCurrency(sim.expenses);
            const debtsVal = parseCurrency(sim.debts);
            const monthlySavings = calcMonthlySavings(sim);
            const goalAmountVal = parseCurrency(sim.goalAmount);
            const deadlineVal = parseInt(sim.goalDeadline) || 1;
            const monthlySavingsNeeded = goalAmountVal / deadlineVal;

            let badgeColor =
              'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40';
            let badgeText = 'Viável';
            let status = sim.insight?.feasibility?.status;

            if (!status) {
              const deficit = incomeVal - expensesVal - debtsVal - monthlySavingsNeeded;
              if (deficit >= 0) status = 'viable';
              else if (Math.abs(deficit) <= monthlySavingsNeeded * 0.2) status = 'needs_adjustment';
              else status = 'unfeasible';
            }

            if (status === 'needs_adjustment') {
              badgeColor =
                'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40';
              badgeText = 'Ajustável';
            } else if (status === 'unfeasible') {
              badgeColor =
                'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/40';
              badgeText = 'Inviável';
            }

            return (
              <article
                key={sim.id}
                className='bg-card border-border flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md'
              >
                <div>
                  <div className='mb-4 flex items-start justify-between'>
                    <div>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${badgeColor}`}
                      >
                        {badgeText}
                      </span>
                    </div>
                    <span className='text-muted-foreground text-xs'>
                      {sim.createdAt
                        ? new Date(sim.createdAt).toLocaleDateString('pt-BR')
                        : 'Sem data'}
                    </span>
                  </div>

                  <h3 className='text-foreground mb-2 line-clamp-1 text-lg font-bold'>
                    {sim.goalName}
                  </h3>

                  <div className='mb-6 grid grid-cols-2 gap-4'>
                    <div>
                      <p className='text-muted-foreground text-xs'>Custo da Meta</p>
                      <p className='text-foreground text-sm font-semibold'>
                        R$ {goalAmountVal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className='text-muted-foreground text-xs'>Prazo</p>
                      <p className='text-foreground text-sm font-semibold'>
                        {sim.goalDeadline} meses
                      </p>
                    </div>
                    <div>
                      <p className='text-muted-foreground text-xs'>Economia Mensal</p>
                      <p className='text-primary text-sm font-semibold'>
                        R$ {monthlySavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className='text-muted-foreground text-xs'>Nec. Mensal</p>
                      <p className='text-foreground text-sm font-semibold'>
                        R${' '}
                        {monthlySavingsNeeded.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className='border-border mt-2 flex items-center justify-between border-t pt-4'>
                  <button
                    onClick={() => navigate(`/resultado/${sim.id}`)}
                    className='text-primary flex cursor-pointer items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-80'
                  >
                    <Eye size={16} /> Ver detalhes
                  </button>
                  <button
                    onClick={() => handleDeleteClick(sim.id)}
                    className='flex cursor-pointer items-center gap-1.5 text-sm font-medium text-rose-500 transition-colors hover:text-rose-600'
                  >
                    <Trash2 size={16} /> Excluir
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        /* EMPTY STATE / BUSCA FRUSTRADA */
        <section className='bg-card border-border rounded-2xl border border-dashed p-12 text-center shadow-sm'>
          <div className='mx-auto flex max-w-sm flex-col items-center'>
            <div className='bg-primary/10 mb-4 flex h-16 w-16 items-center justify-center rounded-full'>
              <Search size={28} className='text-primary' />
            </div>
            <h3 className='text-foreground mb-1 text-lg font-bold'>Nenhuma simulação encontrada</h3>
            <p className='text-muted-foreground mb-6 text-sm'>
              {searchTerm || statusFilter !== 'all'
                ? 'Tente mudar os filtros de busca ou verifique a ortografia do termo pesquisado.'
                : 'Você ainda não realizou nenhuma simulação de planejamento financeiro.'}
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Button variant='primary' icon={TrendingUp} onClick={() => navigate('/')}>
                Criar Minha Primeira Meta
              </Button>
            )}
          </div>
        </section>
      )}

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      {simulationToDelete && (
        <div className='backdrop-blur-xs fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity'>
          <div className='bg-card border-border animate-in fade-in zoom-in w-full max-w-md rounded-2xl border p-6 shadow-lg duration-200'>
            <h3 className='text-foreground mb-2 text-lg font-bold'>Excluir simulação?</h3>
            <p className='text-muted-foreground mb-6 text-sm'>
              Essa ação não pode ser desfeita. Todos os dados desta simulação, incluindo o histórico
              de conversas com a IA, serão removidos permanentemente.
            </p>
            <div className='flex justify-end gap-3'>
              <button
                onClick={() => setSimulationToDelete(null)}
                className='text-muted-foreground hover:bg-muted cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors'
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className='cursor-pointer rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-600'
              >
                Excluir permanentemente
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
