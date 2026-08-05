import React, { useState, useMemo } from 'react';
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
  Landmark, 
  PiggyBank, 
  AlertCircle,
  CheckCircle,
  HelpCircle,
  FileText
} from 'lucide-react';

import { useToast } from '@/components/ui/Toast';

export function SimulationHistoryPage() {
  const navigate = useNavigate();
  const { listSimulations, deleteSimulation } = useSimulationStorage();
  const { showToast } = useToast();
  
  const [simulations, setSimulations] = useState(() => listSimulations());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'viable' | 'needs_adjustment' | 'unfeasible'>('all');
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
    <main className="max-w-7xl mx-auto px-4 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <PageHero
            title="Histórico de Simulações"
            subtitle="Gerencie seus objetivos financeiros salvos e acompanhe o progresso."
          />
        </div>
        <Button variant="primary" icon={TrendingUp} onClick={() => navigate('/')}>
          Nova Simulação
        </Button>
      </div>

      {/* DASHBOARD EXECUTIVO */}
      {simulations.length > 0 && (
        <section className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Simulações</span>
              <FileText size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{dashboardStats.totalSimulations}</p>
              <p className="text-xs text-muted-foreground mt-1">Registros totais</p>
            </div>
          </div>

          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Renda Analisada</span>
              <Wallet size={18} className="text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                R$ {dashboardStats.totalIncome.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Volume financeiro</p>
            </div>
          </div>

          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Despesas & Dívidas</span>
              <CreditCard size={18} className="text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                R$ {(dashboardStats.totalExpenses + dashboardStats.totalDebts).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total comprometido</p>
            </div>
          </div>

          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Economia Média</span>
              <PiggyBank size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {dashboardStats.avgSavingsPercent.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground mt-1">Da renda mensal</p>
            </div>
          </div>

          {/* Sub-KPIs de Viabilidade */}
          <div className="col-span-2 md:col-span-4 bg-muted/30 p-4 rounded-xl flex items-center justify-around flex-wrap gap-4 border border-border/55">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-500" />
              <span className="text-sm font-medium text-foreground">Viáveis: <strong className="text-emerald-500">{dashboardStats.viableCount}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <HelpCircle size={16} className="text-amber-500" />
              <span className="text-sm font-medium text-foreground">Ajustáveis: <strong className="text-amber-500">{dashboardStats.needsAdjustmentCount}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-rose-500" />
              <span className="text-sm font-medium text-foreground">Inviáveis: <strong className="text-rose-500">{dashboardStats.unfeasibleCount}</strong></span>
            </div>
          </div>
        </section>
      )}

      {/* FILTROS E PESQUISA */}
      {simulations.length > 0 && (
        <section className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-xl border border-border shadow-sm">
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-muted-foreground" />
            </span>
            <input
              type="text"
              placeholder="Pesquisar meta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
            <span className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1.5 whitespace-nowrap">
              <Filter size={14} /> Filtrar por:
            </span>
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background hover:bg-muted text-muted-foreground border-border'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setStatusFilter('viable')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'viable'
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : 'bg-background hover:bg-emerald-50/10 text-emerald-500 border-emerald-200 dark:border-emerald-900/30'
              }`}
            >
              Viáveis
            </button>
            <button
              onClick={() => setStatusFilter('needs_adjustment')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'needs_adjustment'
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-background hover:bg-amber-50/10 text-amber-500 border-amber-200 dark:border-amber-900/30'
              }`}
            >
              Ajustáveis
            </button>
            <button
              onClick={() => setStatusFilter('unfeasible')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'unfeasible'
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-background hover:bg-rose-50/10 text-rose-500 border-rose-200 dark:border-rose-900/30'
              }`}
            >
              Inviáveis
            </button>
          </div>
        </section>
      )}

      {/* LISTA DE CARDS */}
      {filteredSimulations.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSimulations.map((sim) => {
            const incomeVal = parseCurrency(sim.income);
            const expensesVal = parseCurrency(sim.expenses);
            const debtsVal = parseCurrency(sim.debts);
            const monthlySavings = calcMonthlySavings(sim);
            const goalAmountVal = parseCurrency(sim.goalAmount);
            const deadlineVal = parseInt(sim.goalDeadline) || 1;
            const monthlySavingsNeeded = goalAmountVal / deadlineVal;

            let badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40';
            let badgeText = 'Viável';
            let status = sim.insight?.feasibility?.status;

            if (!status) {
              const deficit = incomeVal - expensesVal - debtsVal - monthlySavingsNeeded;
              if (deficit >= 0) status = 'viable';
              else if (Math.abs(deficit) <= monthlySavingsNeeded * 0.2) status = 'needs_adjustment';
              else status = 'unfeasible';
            }

            if (status === 'needs_adjustment') {
              badgeColor = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40';
              badgeText = 'Ajustável';
            } else if (status === 'unfeasible') {
              badgeColor = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/40';
              badgeText = 'Inviável';
            }

            return (
              <article key={sim.id} className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeColor}`}>
                        {badgeText}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {sim.createdAt ? new Date(sim.createdAt).toLocaleDateString('pt-BR') : 'Sem data'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1">{sim.goalName}</h3>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-muted-foreground">Custo da Meta</p>
                      <p className="text-sm font-semibold text-foreground">
                        R$ {goalAmountVal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Prazo</p>
                      <p className="text-sm font-semibold text-foreground">{sim.goalDeadline} meses</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Economia Mensal</p>
                      <p className="text-sm font-semibold text-primary">
                        R$ {monthlySavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Nec. Mensal</p>
                      <p className="text-sm font-semibold text-foreground">
                        R$ {monthlySavingsNeeded.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 mt-2">
                  <button
                    onClick={() => navigate(`/resultado/${sim.id}`)}
                    className="flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80 transition-opacity cursor-pointer"
                  >
                    <Eye size={16} /> Ver detalhes
                  </button>
                  <button
                    onClick={() => handleDeleteClick(sim.id)}
                    className="flex items-center gap-1.5 text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors cursor-pointer"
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
        <section className="bg-card rounded-2xl border border-border border-dashed p-12 text-center shadow-sm">
          <div className="max-w-sm mx-auto flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Search size={28} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Nenhuma simulação encontrada</h3>
            <p className="text-sm text-muted-foreground mb-6">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tente mudar os filtros de busca ou verifique a ortografia do termo pesquisado.' 
                : 'Você ainda não realizou nenhuma simulação de planejamento financeiro.'}
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Button variant="primary" icon={TrendingUp} onClick={() => navigate('/')}>
                Criar Minha Primeira Meta
              </Button>
            )}
          </div>
        </section>
      )}

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      {simulationToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs transition-opacity">
          <div className="bg-card rounded-2xl max-w-md w-full p-6 border border-border shadow-lg animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-foreground mb-2">Excluir simulação?</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Essa ação não pode ser desfeita. Todos os dados desta simulação, incluindo o histórico de conversas com a IA, serão removidos permanentemente.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSimulationToDelete(null)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-xl transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-medium bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-colors cursor-pointer"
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
