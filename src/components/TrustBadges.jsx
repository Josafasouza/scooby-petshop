import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Quote, 
  Heart
} from 'lucide-react';

export default function TrustBadges() {
  const testimonials = [
    {
      name: "Mariana Souza",
      pet: "Tutor do Thor (Golden)",
      comment: "Comprei o Bravecto e o pacote de tapete higiênico pela SCOOBY com o link do Mercado Livre Full. Chegou em menos de 24 horas em São Paulo!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Carlos Eduardo",
      pet: "Tutor da Luna & Mel",
      comment: "A fonte de água automática mudou a rotina das minhas gatas. Elas bebem água o dia todo agora. O melhor preço que achei na internet.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Patrícia Albuquerque",
      pet: "Tutora do Pipoca",
      comment: "Excelente curadoria de produtos! A ração Premier e a escova a vapor são sensacionais. Nota 10 pela praticidade.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-16 py-8 sm:py-12">
      
      {/* 4 Pillars of Trust */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
          
          <div className="bg-white p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-amber-200/60 shadow-xs flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
              <Truck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Envio Full 24h</h4>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-tight sm:leading-relaxed">
                Logística oficial Mercado Envios.
              </p>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-amber-200/60 shadow-xs flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Compra Segura</h4>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-tight sm:leading-relaxed">
                Garantia total Mercado Pago.
              </p>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-amber-200/60 shadow-xs flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center flex-shrink-0">
              <RotateCcw className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Devolução 30d</h4>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-tight sm:leading-relaxed">
                Devolução grátis e sem complicação.
              </p>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-amber-200/60 shadow-xs flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0">
              <Heart className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">100% Originais</h4>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-tight sm:leading-relaxed">
                Curadoria com nota máxima.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Customer Testimonials */}
      <div className="bg-gradient-to-b from-white to-amber-50/50 py-8 sm:py-12 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10 space-y-1 sm:space-y-2">
            <h3 className="text-xl sm:text-3xl font-black text-slate-900 font-brand">
              O que dizem os tutores que compram na SCOOBY
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Mais de 10.000 pets atendidos com carinho e rapidez.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-amber-200 shadow-xs flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400 text-xs">
                      {'★'.repeat(t.rating)}
                    </div>
                    <Quote className="w-4 h-4 text-amber-200" />
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-8 h-8 rounded-full object-cover border border-amber-300"
                  />
                  <div>
                    <h5 className="text-[11px] sm:text-xs font-bold text-slate-900">{t.name}</h5>
                    <p className="text-[10px] text-slate-500">{t.pet}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
