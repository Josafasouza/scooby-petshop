import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle, 
  Minus, 
  Package
} from 'lucide-react';

export default function InventoryTable({ 
  products, 
  onStockAdjust, 
  onEditProduct, 
  onDeleteProduct, 
  onAddNewProduct 
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      (p.mlbId && p.mlbId.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
      
      {/* Top Header & Actions */}
      <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 font-brand">Controle de Estoque</h3>
          <p className="text-[11px] sm:text-xs text-slate-500">
            Acompanhe a disponibilidade física e de afiliados em tempo real.
          </p>
        </div>

        <button
          onClick={onAddNewProduct}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ Adicionar Produto</span>
        </button>
      </div>

      {/* Filters bar */}
      <div className="p-3 sm:p-4 bg-slate-50/70 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-xs">
        
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome, SKU ou MLB..."
            className="w-full bg-white pl-8 sm:pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 sm:left-3 top-2.5" />
        </div>

        {/* Filter controls row */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
              statusFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Todos ({products.length})
          </button>
          <button
            onClick={() => setStatusFilter('in_stock')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
              statusFilter === 'in_stock' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
            }`}
          >
            Em Estoque
          </button>
          <button
            onClick={() => setStatusFilter('low_stock')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
              statusFilter === 'low_stock' ? 'bg-amber-500 text-white' : 'bg-white text-amber-700 hover:bg-amber-50 border border-amber-200'
            }`}
          >
            Baixo
          </button>
          <button
            onClick={() => setStatusFilter('out_of_stock')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
              statusFilter === 'out_of_stock' ? 'bg-rose-600 text-white' : 'bg-white text-rose-700 hover:bg-rose-50 border border-rose-200'
            }`}
          >
            Esgotados
          </button>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 ml-1"
          >
            <option value="all">Categorias</option>
            {categories.filter(c => c !== 'all').map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

      </div>

      {/* MOBILE VIEW: List of Cards (< 768px) */}
      <div className="block md:hidden divide-y divide-slate-100">
        {filtered.length > 0 ? (
          filtered.map((p) => {
            const isOut = p.status === 'out_of_stock';
            const isLow = p.status === 'low_stock';

            return (
              <div key={p.id} className="p-3.5 space-y-2.5 hover:bg-amber-50/20 transition-colors">
                
                {/* Top Row: Thumbnail + Title + Status */}
                <div className="flex gap-3 items-start">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-14 h-14 rounded-xl object-contain bg-slate-50 border border-slate-100 p-1 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded uppercase">
                        {p.category}
                      </span>
                      {isOut ? (
                        <span className="bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full text-[9px] flex items-center gap-0.5">
                          <AlertTriangle className="w-2.5 h-2.5" /> Esgotado
                        </span>
                      ) : isLow ? (
                        <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[9px] flex items-center gap-0.5 animate-pulse">
                          <AlertTriangle className="w-2.5 h-2.5" /> Baixo
                        </span>
                      ) : (
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[9px] flex items-center gap-0.5">
                          <CheckCircle className="w-2.5 h-2.5" /> OK
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-slate-900 text-xs line-clamp-2 leading-tight">{p.name}</p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                      <span>{p.sku}</span>
                      {p.mlbId && <span className="font-mono text-amber-800">{p.mlbId}</span>}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Price, Stock Stepper, Action Buttons */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100/80 gap-2">
                  <div>
                    <span className="text-sm font-black text-slate-900">
                      R$ {p.price.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-[10px] text-emerald-600 block font-semibold">
                      Com: R$ {p.profitEstimate ? p.profitEstimate.toFixed(2).replace('.', ',') : '0,00'}
                    </span>
                  </div>

                  {/* Mobile Stepper */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-xl gap-2">
                    <button
                      onClick={() => onStockAdjust(p.id, 1, 'decrement')}
                      disabled={p.stock <= 0}
                      className="w-7 h-7 rounded-lg bg-white disabled:opacity-40 text-slate-700 flex items-center justify-center font-bold shadow-xs active:bg-slate-200"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className={`w-8 text-center font-black text-xs ${
                      isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-slate-900'
                    }`}>
                      {p.stock}
                    </span>
                    <button
                      onClick={() => onStockAdjust(p.id, 1, 'increment')}
                      className="w-7 h-7 rounded-lg bg-white text-slate-700 flex items-center justify-center font-bold shadow-xs active:bg-slate-200"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditProduct(p)}
                      className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={p.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-lg bg-yellow-100 text-yellow-800 flex items-center justify-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-slate-400 text-xs">
            Nenhum produto encontrado.
          </div>
        )}
      </div>

      {/* DESKTOP / TABLET VIEW: Full Table (>= 768px) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
              <th className="py-3 px-4">Produto</th>
              <th className="py-3 px-4">Categoria</th>
              <th className="py-3 px-4">Preço</th>
              <th className="py-3 px-4">Comissão ML</th>
              <th className="py-3 px-4 text-center">Qtd. Estoque</th>
              <th className="py-3 px-4">Mínimo</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length > 0 ? (
              filtered.map((p) => {
                const isOut = p.status === 'out_of_stock';
                const isLow = p.status === 'low_stock';

                return (
                  <tr key={p.id} className="hover:bg-amber-50/30 transition-colors">
                    
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-contain bg-slate-50 border border-slate-100 p-1 flex-shrink-0"
                        />
                        <div className="space-y-0.5 max-w-xs">
                          <p className="font-bold text-slate-900 line-clamp-1">{p.name}</p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400">
                            <span>SKU: {p.sku}</span>
                            {p.mlbId && (
                              <span className="text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded font-mono">
                                {p.mlbId}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600">
                      <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-semibold text-slate-700">
                        {p.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-black text-slate-900">
                      R$ {p.price.toFixed(2).replace('.', ',')}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-emerald-700">
                        R$ {p.profitEstimate ? p.profitEstimate.toFixed(2).replace('.', ',') : '0,00'}
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">
                        ({p.mlCommissionRate || 12}%)
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => onStockAdjust(p.id, 1, 'decrement')}
                          disabled={p.stock <= 0}
                          title="Diminuir estoque"
                          className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>

                        <span className={`w-10 text-center font-black text-sm ${
                          isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-slate-900'
                        }`}>
                          {p.stock}
                        </span>

                        <button
                          onClick={() => onStockAdjust(p.id, 1, 'increment')}
                          title="Aumentar estoque"
                          className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 font-medium text-center">
                      {p.minStockAlert} un.
                    </td>

                    <td className="py-3.5 px-4">
                      {isOut ? (
                        <span className="bg-rose-100 text-rose-700 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> Esgotado
                        </span>
                      ) : isLow ? (
                        <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1 animate-pulse">
                          <AlertTriangle className="w-3 h-3" /> Estoque Baixo
                        </span>
                      ) : (
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Normal
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onEditProduct(p)}
                          title="Editar Produto"
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-600 hover:text-amber-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={p.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Testar Link de Afiliado"
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-yellow-100 text-slate-600 hover:text-yellow-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => onDeleteProduct(p.id)}
                          title="Excluir Produto"
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-8 text-slate-400">
                  Nenhum produto encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
