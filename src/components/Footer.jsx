import React from 'react';
import { Dog, Heart, ShieldCheck, Mail, Phone, ExternalLink, BookOpen } from 'lucide-react';

export default function Footer({ onCategoryClick, onOpenManual }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white shadow-md">
                <Dog className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white font-brand">SCOOBY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sua vitrine de confiança com os produtos pet mais vendidos, rentáveis e bem avaliados do Brasil. Proteção, carinho e rapidez com entrega Full.
            </p>
            {onOpenManual && (
              <button
                onClick={onOpenManual}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Manual do Usuário & Guia</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Ambiente Seguro & Conexão Criptografada</span>
            </div>
          </div>

          {/* Quick categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Categorias em Alta</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onCategoryClick('Farmácia')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Antipulgas & Remédios (Bravecto, Simparic)
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('Higiene')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Tapetes Higiênicos & Cuidados
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('Rações')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Rações Super Premium & Medicamentosas
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('Acessórios')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Fontes Elétricas & Comedouros Inteligentes
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('Brinquedos')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Arranhadores & Brinquedos Interativos
                </button>
              </li>
            </ul>
          </div>

          {/* Mercado Livre Partnership Disclosure */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>Parceria Mercado Livre</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Participamos do <strong>Programa de Afiliados do Mercado Livre</strong>. Nossos links direcionam para vendedores verificados com reputação máxima (MercadoLíder Platinum e Envio Full).
            </p>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-[11px] text-slate-300">
              ✓ Pagamento via Mercado Pago<br/>
              ✓ Logística Mercado Envios Full<br/>
              ✓ Garantia oficial de devolução
            </div>
          </div>

          {/* Contact / Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Atendimento ao Tutor</h4>
            <p className="text-xs text-slate-400">
              Dúvidas sobre produtos ou recomendações para a raça do seu pet?
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>contato@scoobypet.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>(11) 99999-8888 (WhatsApp)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} SCOOBY Produtos para PET. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1">
            <span>Desenvolvido com carinho para pets e tutores</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
