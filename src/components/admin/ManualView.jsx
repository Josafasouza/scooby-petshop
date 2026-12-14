import React, { useState } from 'react';
import { 
  BookOpen, 
  Zap, 
  Package, 
  DollarSign, 
  Globe, 
  Smartphone, 
  CheckCircle2, 
  HelpCircle,
  Terminal,
  ExternalLink,
  ShieldCheck,
  Tag
} from 'lucide-react';

export default function ManualView() {
  const [activeSection, setActiveSection] = useState('geral');

  const sections = [
    { id: 'geral', label: '1. Visão Geral', icon: BookOpen },
    { id: 'afiliados', label: '2. Afiliados ML', icon: Zap },
    { id: 'estoque', label: '3. Controle de Estoque', icon: Package },
    { id: 'produtos', label: '4. Cadastro & MLB', icon: Tag },
    { id: 'comandos', label: '5. Comandos & Nuvem', icon: Terminal }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-bold border border-amber-500/30">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CENTRAL DE AJUDA & DOCUMENTAÇÃO SCOOBY</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black font-brand">
            Manual de Uso & Operação da Plataforma
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Aprenda a operar sua loja, configurar o comissionamento do Mercado Livre, controlar estoques e acessar externamente via Cloudflare.
          </p>
        </div>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeSection === sec.id
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-8 shadow-xs space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
        
        {/* Section 1: Visão Geral */}
        {activeSection === 'geral' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-500" />
              <span>1. Como Funciona a Loja Virtual SCOOBY</span>
            </h3>

            <p>
              A <strong>SCOOBY Produtos para PET</strong> opera em um <strong>Modelo Híbrido de Alta Conversão (Drop-Affiliate)</strong>. Isso significa que você reúne em sua própria vitrine os produtos de maior giro e reputação do Brasil, lucrando com as comissões do Mercado Livre sem a obrigação de manter um galpão lotado de mercadorias no início.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-950 block text-xs sm:text-sm">Vitrine de Confiança</span>
                <p className="text-[11px] sm:text-xs text-slate-600">
                  O cliente navega pela sua loja com comodidade, busca rações e antipulgas, simula frete e encontra os melhores preços curados por você.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                <span className="font-bold text-emerald-950 block text-xs sm:text-sm">Checkout Seguro Mercado Livre</span>
                <p className="text-[11px] sm:text-xs text-slate-600">
                  Ao clicar em "Comprar no Mercado Livre", o cliente é redirecionado com sua tag de afiliado, finaliza o pagamento via Mercado Pago e recebe com a velocidade do Envio Full (24h).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Afiliados */}
        {activeSection === 'afiliados' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span>2. Como Ganhar Comissões com o Mercado Livre Afiliados</span>
            </h3>

            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Passo 1: Criar sua Conta de Afiliado</span>
                <p className="text-xs text-slate-600">
                  Acesse o portal oficial do programa em <strong>mercadolivre.com.br/afiliados</strong> e faça seu cadastro gratuito.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Passo 2: Configurar seu ID no Painel SCOOBY</span>
                <p className="text-xs text-slate-600">
                  No painel da loja, vá na aba <strong>Mercado Livre</strong> e insira seu apelido/tag de afiliado (ex: <code className="bg-amber-100 px-1 py-0.5 rounded text-amber-900">scoobypet</code>) e o código numérico da ferramenta (<code className="bg-amber-100 px-1 py-0.5 rounded text-amber-900">matt_tool</code>). Todos os links criados já receberão seus parâmetros automaticamente.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Passo 3: Como a Comissão é Paga</span>
                <p className="text-xs text-slate-600">
                  Quando o cliente clica no link pela sua loja, o cookie de afiliado fica ativo por 24 horas. Se ele comprar qualquer produto dentro desse período, a comissão (de 10% a 22% no nicho pet) é depositada diretamente na sua conta do Mercado Pago!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Controle de Estoque */}
        {activeSection === 'estoque' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-500" />
              <span>3. Como Controlar o Estoque em Tempo Real</span>
            </h3>

            <p>
              O controle de estoque da SCOOBY atualiza instantaneamente a loja pública e protege contra compras de itens esgotados:
            </p>

            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Status Verde (Normal):</strong> Quantidade acima da cota mínima de alerta. O produto exibe a badge "X em estoque" na loja.
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-amber-50 p-3 rounded-xl border border-amber-300 text-xs text-amber-900">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mt-1 flex-shrink-0 animate-ping" />
                <div>
                  <strong>Status Amarelo (Estoque Baixo):</strong> Quantidade igual ou abaixo do alerta mínimo configurado. Exibe o aviso de urgência <em>"Restam apenas X unidades!"</em> para acelerar a conversão.
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-rose-50 p-3 rounded-xl border border-rose-200 text-xs text-rose-900">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Status Vermelho (Esgotado):</strong> Estoque zerado. O botão de compra na loja é desativado automaticamente e exibe a mensagem <em>"Esgotado"</em>.
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-600">
              💡 <strong>Ajuste Rápido:</strong> Na aba <strong>Estoque</strong>, basta clicar nos botões <strong>+</strong> ou <strong>-</strong> para alterar as unidades com 1 toque.
            </div>
          </div>
        )}

        {/* Section 4: Cadastro e MLB */}
        {activeSection === 'produtos' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Tag className="w-5 h-5 text-amber-500" />
              <span>4. Como Cadastrar e Importar Produtos via MLB</span>
            </h3>

            <p>
              Você não precisa preencher dezenas de campos manualmente para adicionar um novo produto pet:
            </p>

            <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-600">
              <li>Acesse o Mercado Livre e abra qualquer anúncio pet de alta saída (ex: um suplemento, ração ou brinquedo).</li>
              <li>Copie o código que começa com <strong>MLB</strong> (ex: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">MLB2938472910</code>) ou copie o link inteiro.</li>
              <li>No painel da SCOOBY, vá na aba <strong>Mercado Livre</strong> e cole o código na caixa de busca.</li>
              <li>Clique em <strong>Consultar</strong>: O sistema consulta a API oficial do Mercado Livre e puxa o título, preço, fotos e estoque do vendedor.</li>
              <li>Clique em <strong>"Importar Este Produto"</strong>: Ele preenche o formulário e você só clica em Salvar!</li>
            </ol>
          </div>
        )}

        {/* Section 5: Comandos & Nuvem */}
        {activeSection === 'comandos' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-amber-500" />
              <span>5. Comandos e Acesso Remoto via Cloudflare</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-900 text-slate-200 space-y-1.5 font-mono text-xs">
                <span className="text-amber-400 font-bold block font-sans">Como iniciar a loja localmente:</span>
                <p>npm start</p>
                <span className="text-slate-400 block font-sans text-[11px] mt-1">Acessível em: http://localhost:5000</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 text-slate-200 space-y-1.5 font-mono text-xs">
                <span className="text-amber-400 font-bold block font-sans">Como iniciar o Túnel Cloudflare para acesso externo:</span>
                <p>npm run tunnel</p>
                <span className="text-slate-400 block font-sans text-[11px] mt-1">Ou dê dois cliques no arquivo <strong>iniciar-tunel.bat</strong> na pasta do projeto.</span>
              </div>

              <div className="bg-yellow-50 p-3.5 rounded-xl border border-yellow-200 text-xs text-yellow-950">
                🔒 <strong>Segurança do Túnel:</strong> O túnel da Cloudflare cria uma conexão criptografada HTTPS direta entre a rede mundial da Cloudflare e o seu computador, permitindo que você compartilhe o link ou acesse do seu smartphone sem riscos.
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
