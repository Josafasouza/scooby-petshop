import React from 'react';
import { 
  Package, 
  Layers, 
  AlertTriangle, 
  MousePointerClick, 
  DollarSign, 
  TrendingUp, 
  Zap, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function AdminDashboard({ metrics, onGoToInventory, onOpenNewProduct }) {
  if (!metrics) {
    return (
      <div className="p-8 text-center text-slate-500 text-xs">
        Carregando métricas do painel...
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-2 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] sm:text-xs font-bold backdrop-blur-xs">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>CENTRAL DE OPERAÇÕES • SCOOBY PETSHOP</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black font-brand leading-snug">
            Controle de Estoque & Afiliados Mercado Livre
          </h2>
          <p className="text-xs sm:text-sm text-amber-100 leading-relaxed font-normal">
            Gerencie produtos de alta rentabilidade, monitore estoque em tempo real e acompanhe cliques gerados para suas tags de afiliado.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={onOpenNewProduct}
              className="w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl bg-white text-amber-900 font-extrabold text-xs shadow-xs hover:bg-amber-50 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>+ Cadastrar Novo Produto</span>
            </button>
            <button
              onClick={onGoToInventory}
              className="w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl bg-amber-950/40 hover:bg-amber-950/60 text-white font-bold text-xs border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Gerenciar Estoque</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid: 2 columns on mobile, 4 on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
        
        {/* Total Products */}
        <div className="bg-white p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Produtos</p>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{metrics.totalProducts}</h3>
            <p className="text-[9px] sm:text-[11px] text-emerald-600 font-semibold mt-0.5 flex items-center gap-0.5">
              <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
              <span>Ativos</span>
            </p>
          </div>
          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <Package className="w-4 h-4 sm:w-6 sm:h-6" />
          </div>
        </div>

        {/* Total Stock Units */}
        <div className="bg-white p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Unidades</p>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{metrics.totalStockUnits}</h3>
            <p className="text-[9px] sm:text-[11px] text-slate-500 font-medium mt-0.5 truncate">
              Físico + ML
            </p>
          </div>
          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0">
            <Layers className="w-4 h-4 sm:w-6 sm:h-6" />
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border shadow-xs flex items-center justify-between gap-2 transition-all ${
          metrics.lowStockCount > 0 
            ? 'bg-rose-50/70 border-rose-300' 
            : 'bg-white border-slate-200/80'
        }`}>
          <div>
            <p className="text-[10px] sm:text-xs font-bold text-rose-700 uppercase tracking-wider">Alerta Estoque</p>
            <h3 className="text-xl sm:text-2xl font-black text-rose-900 mt-0.5">{metrics.lowStockCount + metrics.outOfStockCount}</h3>
            <p className="text-[9px] sm:text-[11px] text-rose-600 font-medium mt-0.5">
              {metrics.lowStockCount} baixo(s)
            </p>
          </div>
          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4 sm:w-6 sm:h-6 animate-bounce" />
          </div>
        </div>

        {/* Affiliate Clicks */}
        <div className="bg-white p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">Cliques ML</p>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{metrics.totalClicks}</h3>
            <p className="text-[9px] sm:text-[11px] text-amber-600 font-semibold mt-0.5">
              Rastreados
            </p>
          </div>
          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-yellow-100 text-yellow-800 flex items-center justify-center flex-shrink-0">
            <MousePointerClick className="w-4 h-4 sm:w-6 sm:h-6" />
          </div>
        </div>

      </div>

      {/* Financial Estimates Grid */}
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        
        {/* Estimated Revenue & Commissions */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900">Potencial Financeiro</h4>
              <p className="text-[11px] sm:text-xs text-slate-500">Estimativas com base nas taxas de comissão</p>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
            <div className="bg-slate-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-100">
              <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Valor do Catálogo</span>
              <p className="text-base sm:text-xl font-black text-slate-900 mt-0.5">
                R$ {Number(metrics.totalCatalogValue).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>

            <div className="bg-emerald-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-emerald-100">
              <span className="text-[10px] sm:text-xs text-emerald-800 font-bold">Comissões Estimadas</span>
              <p className="text-base sm:text-xl font-black text-emerald-700 mt-0.5">
                R$ {Number(metrics.totalPotentialCommission).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          <div className="text-[11px] sm:text-xs text-slate-500 bg-amber-50/60 p-2.5 sm:p-3 rounded-xl border border-amber-200 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>
              Produtos <strong>Full</strong> convertem em média <strong>3,4x mais</strong> no checkout.
            </span>
          </div>
        </div>

        {/* Top Clicked Affiliate Products */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900">Produtos Mais Clicados</h4>
              <p className="text-[11px] sm:text-xs text-slate-500">Maior interesse do público na loja</p>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-yellow-100 text-yellow-800 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3 pt-1">
            {metrics.topClickedProducts && metrics.topClickedProducts.length > 0 ? (
              metrics.topClickedProducts.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5 max-w-[65%]">
                    <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate">{p.name}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500">
                      R$ {p.price.toFixed(2).replace('.', ',')} • Com: R$ {p.commission.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] sm:text-xs font-black text-amber-600 bg-amber-100 px-2 sm:px-2.5 py-0.5 rounded-full">
                      {p.clicks} {p.clicks === 1 ? 'clique' : 'cliques'}
                    </span>
                    <p className="text-[9px] sm:text-[10px] text-emerald-600 font-semibold mt-0.5">
                      Est. R$ {p.estimatedEarnings}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 text-center py-4">
                Nenhum clique de afiliado registrado ainda.
              </p>
            )}
          </div>
        </div>

      </div>

      {/* Strategic Playbook */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-amber-200/80 p-4 sm:p-6 shadow-xs space-y-3">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
          <span>🎯 Regras de Ouro no Mercado Livre Afiliados Pet</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 text-[11px] sm:text-xs text-slate-600 leading-relaxed">
          <div className="bg-amber-50/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-amber-200/60">
            <span className="font-bold text-amber-900 block mb-0.5">1. Antipulgas e Tapetes</span>
            <p>Itens de recompra mensal garantem faturamento recorrente do mesmo tutor.</p>
          </div>
          <div className="bg-amber-50/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-amber-200/60">
            <span className="font-bold text-amber-900 block mb-0.5">2. Vendedores Platinum Full</span>
            <p>Anúncios Full convertem mais de 12% dos cliques em vendas diretas.</p>
          </div>
          <div className="bg-amber-50/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-amber-200/60">
            <span className="font-bold text-amber-900 block mb-0.5">3. Gadgets Virais</span>
            <p>Fontes de água e brinquedos interativos possuem comissões de até 22%.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
