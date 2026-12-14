import React, { useState } from 'react';
import { 
  Zap, 
  Search, 
  Check, 
  Copy, 
  Download, 
  ShieldCheck, 
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export default function MeliIntegrationPanel({ settings, onSaveSettings, onImportMeliProduct }) {
  const [mlbInput, setMlbInput] = useState('MLB2938472910');
  const [inspectLoading, setInspectLoading] = useState(false);
  const [inspectResult, setInspectResult] = useState(null);
  const [inspectError, setInspectError] = useState(null);

  // Link generator state
  const [rawUrl, setRawUrl] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  // Settings state
  const [affiliateTag, setAffiliateTag] = useState(settings?.affiliateTagId || 'scoobypet');
  const [mattTool, setMattTool] = useState(settings?.affiliateMattTool || '2849102');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Handle live inspect of an item
  const handleInspect = async (e) => {
    e.preventDefault();
    if (!mlbInput.trim()) return;

    setInspectLoading(true);
    setInspectError(null);
    setInspectResult(null);

    let cleanId = mlbInput.trim();
    const match = cleanId.match(/MLB-?(\d+)/i);
    if (match) {
      cleanId = `MLB${match[1]}`;
    }

    try {
      const res = await fetch(`/api/meli/inspect/${cleanId}`);
      const data = await res.json();
      if (data.success && data.data) {
        setInspectResult(data.data);
      } else {
        setInspectError('Não foi possível obter dados para este anúncio.');
      }
    } catch (err) {
      setInspectError('Erro ao consultar API do Mercado Livre: ' + err.message);
    } finally {
      setInspectLoading(false);
    }
  };

  // Generate affiliate link
  const handleGenerateLink = (e) => {
    e.preventDefault();
    if (!rawUrl.trim()) return;

    let url = rawUrl.trim();
    const separator = url.includes('?') ? '&' : '?';
    const finalUrl = `${url}${separator}matt_tool=${mattTool}&matt_word=${affiliateTag}&tracking_id=scooby_petshop`;
    setGeneratedLink(finalUrl);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveConfig = (e) => {
    e.preventDefault();
    onSaveSettings({
      affiliateTagId: affiliateTag,
      affiliateMattTool: mattTool
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-4 sm:space-y-8">
      
      {/* Top Banner */}
      <div className="bg-yellow-400 rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-slate-950 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1.5 sm:space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950 text-white text-[10px] sm:text-xs font-bold">
            <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-yellow-400 text-yellow-400" />
            <span>MERCADO LIVRE AFILIADOS OFICIAL</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-brand">
            Integração e Sincronização Mercado Livre
          </h3>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
            Monitore a disponibilidade dos anúncios no Mercado Livre, gere links com comissão e importe produtos instantaneamente com o ID do anúncio.
          </p>
        </div>
        
        <div className="bg-white/90 backdrop-blur-xs p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-yellow-500/30 text-xs font-medium space-y-1 w-full md:w-auto min-w-[200px]">
          <span className="font-bold text-slate-900 block text-[11px] sm:text-xs">Status da Conexão:</span>
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>API Mercado Livre Online</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Consultas públicas ativas
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
        
        {/* Tool 1: Live MLB Item Inspector & Importer */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-5">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
              <Search className="w-4 h-4 text-amber-500" />
              <span>Consultar e Importar Anúncio</span>
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              Digite o código MLB para checar preço, estoque e importar.
            </p>
          </div>

          <form onSubmit={handleInspect} className="flex gap-2 text-xs">
            <input
              type="text"
              value={mlbInput}
              onChange={(e) => setMlbInput(e.target.value)}
              placeholder="Digite o MLB ou link..."
              className="flex-1 px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
            />
            <button
              type="submit"
              disabled={inspectLoading}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center gap-1 cursor-pointer disabled:opacity-50 transition-colors"
            >
              {inspectLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>...</span>
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Buscar</span>
                </>
              )}
            </button>
          </form>

          {inspectError && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{inspectError}</span>
            </div>
          )}

          {inspectResult && (
            <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-200 space-y-3 text-xs animate-in fade-in duration-200">
              <div className="flex gap-3">
                <img
                  src={inspectResult.thumbnail}
                  alt={inspectResult.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-contain bg-white border border-slate-200 p-1 flex-shrink-0"
                />
                <div className="space-y-0.5 min-w-0">
                  <span className="font-mono text-[9px] text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded">
                    {inspectResult.id}
                  </span>
                  <p className="font-bold text-slate-900 text-xs line-clamp-2 leading-tight">{inspectResult.title}</p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="text-sm sm:text-base font-black text-slate-900">
                      R$ {Number(inspectResult.price).toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Ativo no ML
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] sm:text-[11px] bg-white p-2.5 rounded-xl border border-slate-200/60">
                <div>
                  <span className="text-slate-400 block">Estoque no ML:</span>
                  <p className="font-bold text-slate-800">{inspectResult.available_quantity} unidades</p>
                </div>
                <div>
                  <span className="text-slate-400 block">Total Vendido:</span>
                  <p className="font-bold text-slate-800">+{inspectResult.sold_quantity} un.</p>
                </div>
              </div>

              <button
                onClick={() => onImportMeliProduct(inspectResult)}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Importar Este Produto para a Loja SCOOBY</span>
              </button>
            </div>
          )}
        </div>

        {/* Tool 2: Affiliate Link Generator */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-5">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>Gerador de Links de Afiliado</span>
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              Insira o link comum para injetar sua tag de afiliado automaticamente.
            </p>
          </div>

          <form onSubmit={handleGenerateLink} className="space-y-2.5 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">URL do Anúncio</label>
              <input
                type="url"
                value={rawUrl}
                onChange={(e) => setRawUrl(e.target.value)}
                placeholder="https://produto.mercadolivre.com.br/MLB-..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-xs"
            >
              <span>Gerar Link Rastreado</span>
            </button>
          </form>

          {generatedLink && (
            <div className="p-3 bg-yellow-50/70 border border-yellow-200 rounded-xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-yellow-950 text-[11px]">Link Pronto:</span>
                <button
                  onClick={() => copyToClipboard(generatedLink)}
                  className="px-2 py-0.5 bg-white hover:bg-yellow-100 text-slate-800 rounded-lg border border-yellow-300 font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>
              <p className="font-mono text-[10px] text-slate-700 break-all bg-white p-2 rounded-lg border border-yellow-200/80">
                {generatedLink}
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Affiliate Account Settings */}
      <div className="bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            <span>Configurações Globais da Conta de Afiliados</span>
          </h4>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Parâmetros injetados automaticamente em novos produtos.
          </p>
        </div>

        <form onSubmit={handleSaveConfig} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Apelido de Afiliado (Word)</label>
            <input
              type="text"
              value={affiliateTag}
              onChange={(e) => setAffiliateTag(e.target.value)}
              placeholder="Ex: scoobypet"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Código de Ferramenta (Matt Tool)</label>
            <input
              type="text"
              value={mattTool}
              onChange={(e) => setMattTool(e.target.value)}
              placeholder="Ex: 2849102"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1">
            {savedSuccess ? (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <Check className="w-4 h-4" /> Configurações salvas!
              </span>
            ) : <span />}

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer text-xs"
            >
              Salvar Parâmetros
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}
