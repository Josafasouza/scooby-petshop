import React from 'react';
import { 
  Dog, 
  Search, 
  Settings, 
  Sparkles, 
  Store,
  Zap
} from 'lucide-react';

export default function Navbar({ 
  searchTerm, 
  setSearchTerm, 
  isAdmin, 
  setIsAdmin, 
  lowStockCount,
  activeCategory,
  setActiveCategory,
  categories
}) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200/60 shadow-xs">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 text-white text-[10px] sm:text-xs font-semibold py-1 px-3 text-center flex items-center justify-center gap-1.5">
        <Sparkles className="w-3 h-3 flex-shrink-0 animate-spin" />
        <span className="truncate">
          <strong>MERCADO LIVRE:</strong> Envio Full 24h & Compra Protegida
        </span>
        <span className="hidden sm:inline bg-white/20 px-1.5 py-0.5 rounded text-[10px] font-bold">
          CUPOM: SCOOBY10
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setIsAdmin(false); setActiveCategory('Todos'); setSearchTerm(''); }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none flex-shrink-0"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white shadow-md shadow-orange-300/40 group-hover:scale-105 transition-transform duration-200">
              <Dog className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-amber-950 font-brand">SCOOBY</span>
                <span className="text-[9px] sm:text-xs bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full uppercase tracking-wider border border-amber-300">
                  PET
                </span>
              </div>
              <p className="hidden sm:block text-[11px] font-medium text-slate-500 -mt-0.5">
                Produtos para Cães e Gatos
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          {!isAdmin && (
            <div className="hidden md:flex flex-1 max-w-lg relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar rações, Bravecto, tapetes, brinquedos..."
                className="w-full bg-slate-100/90 text-sm text-slate-800 pl-11 pr-4 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all shadow-inner"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-2.5 pointer-events-none" />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3.5 top-2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* View switcher: Store vs Admin */}
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs flex-shrink-0 cursor-pointer ${
                isAdmin 
                  ? 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isAdmin ? (
                <>
                  <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" />
                  <span>Loja</span>
                </>
              ) : (
                <>
                  <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                  <span>Admin</span>
                  {lowStockCount > 0 && (
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-rose-500 text-white text-[10px] sm:text-[11px] flex items-center justify-center font-bold animate-pulse">
                      {lowStockCount}
                    </span>
                  )}
                </>
              )}
            </button>

            {/* Mercado Livre Afiliados badge */}
            <div className="hidden lg:flex items-center gap-1.5 bg-yellow-50 border border-yellow-300/80 px-2.5 py-1 rounded-xl text-xs text-yellow-950 font-medium">
              <Zap className="w-3 h-3 text-yellow-600 fill-yellow-500" />
              <span>Afiliados ML</span>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {!isAdmin && (
          <div className="pb-2 md:hidden">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar rações, Bravecto, tapetes..."
                className="w-full bg-slate-100 text-xs text-slate-800 pl-9 pr-8 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Categories Bar with smooth mobile touch scrolling */}
      {!isAdmin && (
        <div className="bg-amber-50/70 border-t border-amber-100 px-3 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-2 py-1.5 text-xs font-semibold whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs rounded-full transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-white shadow-xs font-bold'
                    : 'bg-white text-slate-600 hover:bg-amber-100 border border-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
