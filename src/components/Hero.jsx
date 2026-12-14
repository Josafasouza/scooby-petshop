import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Truck, 
  Award, 
  ArrowRight, 
  CheckCircle2,
  Star
} from 'lucide-react';

export default function Hero({ onExploreClick, onHighlightProduct }) {
  return (
    <section className="relative overflow-hidden pt-4 pb-8 sm:pt-6 sm:pb-14 lg:py-16 bg-gradient-to-b from-amber-100/50 via-amber-50/20 to-white">
      {/* Background Glows */}
      <div className="absolute top-0 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-amber-300/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-60 sm:w-80 h-60 sm:h-80 bg-orange-300/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Value Proposition */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 text-center lg:text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-white border border-amber-300 shadow-xs text-[10px] sm:text-xs font-bold text-amber-900">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>CURADORIA CAMPEÃ DE VENDAS • MERCADO LIVRE</span>
            </div>

            {/* Main Headline - Responsive typography */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-amber-950 tracking-tight leading-snug sm:leading-[1.15] font-brand">
              O Paraíso do seu Pet com a Velocidade do{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 underline decoration-yellow-400 decoration-wavy decoration-1 sm:decoration-2">
                Mercado Livre Full
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              A <strong>SCOOBY Produtos para PET</strong> reúne os produtos com maior saída e mais bem avaliados do Brasil. Proteção antipulgas, rações nobres e novidades para seu melhor amigo.
            </p>

            {/* Benefit Bullets */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 pt-1 text-[10px] sm:text-xs font-semibold text-slate-700">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200 shadow-xs text-center sm:text-left">
                <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 flex-shrink-0" />
                <span className="leading-tight">Envio Full 24h</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200 shadow-xs text-center sm:text-left">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 flex-shrink-0" />
                <span className="leading-tight">100% Seguro</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 bg-white/80 p-2 sm:p-2.5 rounded-xl border border-amber-200 shadow-xs text-center sm:text-left">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-600 flex-shrink-0" />
                <span className="leading-tight">Originais</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4 pt-1 sm:pt-2">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-orange-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Ver Produtos em Alta</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Estoque sincronizado e verificado</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Spotlight Card */}
          <div className="lg:col-span-5 relative mt-2 sm:mt-0">
            
            {/* Visual Frame */}
            <div className="relative mx-auto max-w-sm sm:max-w-md bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-xl sm:shadow-2xl shadow-amber-900/10 border-2 border-amber-200/80">
              
              {/* Top Banner inside card */}
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] sm:text-xs font-bold text-slate-800">Destaque do Dia no Mercado Livre</span>
                </div>
                <div className="flex items-center gap-1 bg-yellow-100 text-yellow-900 font-black text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full border border-yellow-300">
                  <Zap className="w-3 h-3 text-yellow-600 fill-yellow-500" />
                  <span>FULL</span>
                </div>
              </div>

              {/* Pet Hero Image */}
              <div className="relative mt-2.5 rounded-xl sm:rounded-2xl overflow-hidden aspect-16/9 sm:aspect-4/3 group">
                <img
                  src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800"
                  alt="Pet feliz SCOOBY"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-rose-600 text-white font-extrabold text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-xs">
                  14% OFF
                </div>
                <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 bg-black/65 backdrop-blur-xs p-2 rounded-lg sm:rounded-xl text-white text-[11px] sm:text-xs flex items-center justify-between">
                  <span className="font-semibold truncate mr-2">Simparic Zoetis 3 Comp.</span>
                  <div className="flex items-center text-amber-400 font-bold flex-shrink-0">
                    <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                    <span>4.9</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="mt-3 space-y-1.5 sm:space-y-2">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] text-slate-400 line-through mr-1.5">R$ 215,00</span>
                    <span className="text-xl sm:text-2xl font-black text-amber-950">R$ 184,50</span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Frete Grátis Full
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  Em até 4x de R$ 46,12 sem juros no Mercado Livre
                </p>
                <button
                  onClick={() => onHighlightProduct('p2')}
                  className="w-full py-2 sm:py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 fill-slate-900" />
                  <span>Ver Oferta com Link de Afiliado</span>
                </button>
              </div>

              {/* Floating review card */}
              <div className="absolute -bottom-4 -left-4 bg-white p-2.5 rounded-xl shadow-lg border border-amber-200 max-w-[190px] hidden sm:block">
                <div className="flex items-center gap-1 mb-0.5">
                  <div className="flex text-amber-400 text-xs">
                    {'★'.repeat(5)}
                  </div>
                  <span className="text-[10px] font-bold text-slate-700">4.9/5</span>
                </div>
                <p className="text-[10px] text-slate-600 leading-tight">
                  "Entrega em menos de 24h e produto 100% original!"
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
