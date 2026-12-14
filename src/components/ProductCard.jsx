import React from 'react';
import { 
  Star, 
  Zap, 
  ExternalLink, 
  AlertCircle, 
  Eye, 
  Truck,
  PackageCheck
} from 'lucide-react';

export default function ProductCard({ product, onSelect, onAffiliateClick }) {
  const isOutOfStock = product.status === 'out_of_stock';
  const isLowStock = product.status === 'low_stock';

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 hover:border-amber-400 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden relative">
      
      {/* Badges on Top */}
      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="bg-rose-500 text-white font-extrabold text-[9px] sm:text-[11px] px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded sm:rounded-md shadow-xs">
            -{product.discountPercent}%
          </span>
        )}
        {product.isFullDelivery && (
          <span className="bg-yellow-400 text-slate-950 font-black text-[8px] sm:text-[10px] px-1 sm:px-2 py-0.2 sm:py-0.5 rounded sm:rounded-md flex items-center gap-0.5 sm:gap-1 shadow-xs border border-yellow-500/40">
            <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-slate-950" />
            <span>FULL</span>
          </span>
        )}
      </div>

      {/* Stock status badge on Top Right */}
      <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 z-10">
        {isOutOfStock ? (
          <span className="bg-rose-100 text-rose-700 text-[8px] sm:text-[10px] font-bold px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full border border-rose-200 flex items-center gap-0.5">
            <AlertCircle className="w-2.5 h-2.5" />
            <span>Esgotado</span>
          </span>
        ) : isLowStock ? (
          <span className="bg-amber-100 text-amber-800 text-[8px] sm:text-[10px] font-bold px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full border border-amber-300 flex items-center gap-0.5 animate-pulse">
            <AlertCircle className="w-2.5 h-2.5 text-amber-600" />
            <span>Restam {product.stock}</span>
          </span>
        ) : (
          <span className="bg-emerald-50 text-emerald-700 text-[8px] sm:text-[10px] font-bold px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full border border-emerald-200 flex items-center gap-0.5">
            <PackageCheck className="w-2.5 h-2.5 text-emerald-600" />
            <span>{product.stock} un.</span>
          </span>
        )}
      </div>

      {/* Product Image */}
      <div 
        onClick={() => onSelect(product)} 
        className="relative aspect-square overflow-hidden bg-slate-50 cursor-pointer p-2 sm:p-4 flex items-center justify-center"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="bg-white/90 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 backdrop-blur-xs">
            <Eye className="w-3.5 h-3.5 text-amber-600" />
            <span>Ver Detalhes</span>
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
        
        {/* Category & Pet type */}
        <div className="flex items-center justify-between text-[9px] sm:text-[11px] text-slate-500">
          <span className="font-semibold text-amber-700 uppercase tracking-wider truncate max-w-[60%]">{product.category}</span>
          <span className="truncate">{product.petType}</span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onSelect(product)}
          className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 hover:text-amber-600 transition-colors cursor-pointer leading-snug min-h-[32px] sm:min-h-[40px]"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Ratings & Shipping */}
        <div className="flex items-center justify-between text-[10px] sm:text-xs text-slate-500">
          <div className="flex items-center text-amber-500 font-bold">
            <Star className="w-3 h-3 fill-amber-400 mr-0.5 sm:mr-1" />
            <span>{product.rating}</span>
            <span className="text-slate-400 font-normal ml-0.5 hidden xs:inline">({product.reviewsCount})</span>
          </div>
          {product.freeShipping && (
            <span className="text-[9px] sm:text-[11px] font-bold text-emerald-600 flex items-center gap-0.5">
              <Truck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              <span>Grátis</span>
            </span>
          )}
        </div>

        {/* Price & Installments */}
        <div className="pt-1 border-t border-slate-100">
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[10px] sm:text-xs text-slate-400 line-through block">
              R$ {product.originalPrice.toFixed(2).replace('.', ',')}
            </span>
          )}
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-xl font-black text-slate-950">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
          </div>
          <p className="text-[9px] sm:text-[11px] text-slate-500 font-medium truncate">
            {product.installments}
          </p>
        </div>

        {/* Call to action button */}
        <div className="pt-1 flex flex-col gap-1.5">
          <button
            onClick={() => onAffiliateClick(product)}
            disabled={isOutOfStock}
            className={`w-full py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl font-extrabold text-[10px] sm:text-xs flex items-center justify-center gap-1 transition-all shadow-xs cursor-pointer ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-yellow-400 hover:bg-yellow-500 text-slate-950 active:scale-98'
            }`}
          >
            <Zap className="w-3 h-3 fill-slate-950 flex-shrink-0" />
            <span className="hidden xs:inline">Comprar no ML</span>
            <span className="xs:hidden">Comprar</span>
            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-700 ml-0.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
