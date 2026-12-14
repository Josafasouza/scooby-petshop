import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Zap, 
  Truck, 
  ShieldCheck, 
  ExternalLink, 
  AlertCircle,
  PackageCheck
} from 'lucide-react';

export default function ProductModal({ product, onClose, onAffiliateClick }) {
  const [cep, setCep] = useState('');
  const [cepResult, setCepResult] = useState(null);

  if (!product) return null;

  const handleCalcCep = (e) => {
    e.preventDefault();
    if (cep.length >= 8) {
      setCepResult({
        prazo: 'Chegará AMANHÃ com Mercado Livre Full',
        valor: product.freeShipping ? 'Grátis' : 'R$ 14,90'
      });
    }
  };

  const isOutOfStock = product.status === 'out_of_stock';
  const isLowStock = product.status === 'low_stock';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-200 relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div className="p-4 sm:p-8 grid md:grid-cols-2 gap-4 sm:gap-8 items-start">
          
          {/* Left Column: Image and badges */}
          <div className="space-y-3 sm:space-y-4">
            <div className="relative aspect-4/3 sm:aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 p-3 sm:p-6 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
              {product.isFullDelivery && (
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-yellow-400 text-slate-950 font-black text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded sm:rounded-md flex items-center gap-1 shadow-xs">
                  <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-slate-950" />
                  <span>MERCADO LIVRE FULL</span>
                </div>
              )}
            </div>

            {/* Quick trust guarantee */}
            <div className="bg-amber-50/60 rounded-xl p-2.5 sm:p-3 border border-amber-200/80 flex items-center gap-2.5 sm:gap-3 text-xs text-amber-900">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-[11px] sm:text-xs">Compra Garantida Mercado Pago</p>
                <p className="text-[10px] sm:text-[11px] text-amber-800">Receba o produto que esperava ou devolvemos seu dinheiro.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Info & Action */}
          <div className="space-y-3.5 sm:space-y-5">
            
            {/* Category, Brand & Stock indicator */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 sm:px-2.5 py-0.5 rounded-full truncate max-w-[60%]">
                {product.category} • {product.brand}
              </span>

              {isOutOfStock ? (
                <span className="text-[11px] sm:text-xs font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Esgotado
                </span>
              ) : isLowStock ? (
                <span className="text-[11px] sm:text-xs font-bold text-amber-600 flex items-center gap-1 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" /> Restam {product.stock}!
                </span>
              ) : (
                <span className="text-[11px] sm:text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <PackageCheck className="w-3.5 h-3.5" /> {product.stock} em estoque
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="text-base sm:text-2xl font-black text-slate-900 leading-snug">
              {product.name}
            </h2>

            {/* Ratings */}
            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-600">
              <div className="flex items-center text-amber-400 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 mr-0.5" />
                <span className="text-slate-900">{product.rating}</span>
              </div>
              <span>•</span>
              <span>{product.reviewsCount} avaliações</span>
            </div>

            {/* Pricing Section */}
            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/80 space-y-0.5 sm:space-y-1">
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-rose-600 bg-rose-100 px-1.5 py-0.2 rounded">
                    {product.discountPercent}% OFF
                  </span>
                </div>
              )}
              <div className="text-2xl sm:text-3xl font-black text-slate-950">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </div>
              <p className="text-[11px] sm:text-xs font-medium text-slate-600">
                {product.installments}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
              <h4 className="font-bold text-slate-800">Descrição:</h4>
              <p className="text-[11px] sm:text-xs">{product.description}</p>
            </div>

            {/* Shipping check */}
            <form onSubmit={handleCalcCep} className="pt-2 border-t border-slate-100 space-y-1.5">
              <label className="text-[11px] sm:text-xs font-bold text-slate-700 block">
                Simular Prazo de Entrega:
              </label>
              <div className="flex gap-1.5 sm:gap-2">
                <input
                  type="text"
                  placeholder="Seu CEP (ex: 01310-100)"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  className="flex-1 text-xs px-2.5 py-1.5 sm:py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 cursor-pointer"
                >
                  Calcular
                </button>
              </div>
              {cepResult && (
                <div className="text-[11px] sm:text-xs p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between">
                  <span>{cepResult.prazo}</span>
                  <span className="font-bold">{cepResult.valor}</span>
                </div>
              )}
            </form>

            {/* Direct ML Affiliate CTA */}
            <div className="pt-2">
              <button
                onClick={() => {
                  onAffiliateClick(product);
                  onClose();
                }}
                disabled={isOutOfStock}
                className={`w-full py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-md cursor-pointer ${
                  isOutOfStock
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-yellow-400 hover:bg-yellow-500 text-slate-950 hover:shadow-lg active:scale-98'
                }`}
              >
                <Zap className="w-4 h-4 fill-slate-950 flex-shrink-0" />
                <span>{isOutOfStock ? 'Item Indisponível' : 'Comprar no Mercado Livre com Envio Rápido'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-800 ml-1 flex-shrink-0" />
              </button>
              <p className="text-[10px] sm:text-[11px] text-center text-slate-400 mt-1.5">
                Redirecionamento seguro para a página oficial no Mercado Livre
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
