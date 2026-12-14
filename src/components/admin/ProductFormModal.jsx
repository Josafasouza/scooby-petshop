import React, { useState, useEffect } from 'react';
import { X, Save, Zap, Image, DollarSign, Package } from 'lucide-react';

export default function ProductFormModal({ product, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    brand: '',
    category: 'Farmácia',
    petType: 'Cães e Gatos',
    price: '',
    originalPrice: '',
    installments: '',
    stock: 10,
    minStockAlert: 5,
    mlbId: '',
    affiliateUrl: '',
    mlCommissionRate: 12,
    image: '',
    badge: 'Destaque',
    description: '',
    isFullDelivery: true,
    freeShipping: true,
    tags: 'Pet, Mercado Livre'
  });

  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
        tags: Array.isArray(product.tags) ? product.tags.join(', ') : (product.tags || '')
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-2xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-xs z-10">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 font-brand">
              {product ? 'Editar Produto' : 'Cadastrar Novo Produto'}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Configure as informações e o link de afiliado Mercado Livre.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-5 text-xs">
          
          {/* Basic Info */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
              1. Informações Básicas
            </h4>
            
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nome do Produto *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Antipulgas Bravecto Cães 10 a 20 kg"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Marca</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Ex: MSD, Zoetis"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Categoria</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white"
                >
                  <option value="Farmácia">Farmácia</option>
                  <option value="Higiene">Higiene</option>
                  <option value="Rações">Rações</option>
                  <option value="Acessórios">Acessórios</option>
                  <option value="Brinquedos">Brinquedos</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Indicado Para</label>
                <select
                  name="petType"
                  value={formData.petType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white"
                >
                  <option value="Cães">Cães</option>
                  <option value="Gatos">Gatos</option>
                  <option value="Cães e Gatos">Cães e Gatos</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
              2. Preço e Estoque
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Preço (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="184.50"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Antigo (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  placeholder="210.00"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Estoque *</label>
                <input
                  type="number"
                  name="stock"
                  required
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Alerta Mínimo</label>
                <input
                  type="number"
                  name="minStockAlert"
                  value={formData.minStockAlert}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Parcelamento</label>
              <input
                type="text"
                name="installments"
                value={formData.installments}
                onChange={handleChange}
                placeholder="Ex: 4x de R$ 46,12 sem juros"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Mercado Livre Affiliate Integration */}
          <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
              3. Parceria Mercado Livre
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">MLB ID</label>
                <input
                  type="text"
                  name="mlbId"
                  value={formData.mlbId}
                  onChange={handleChange}
                  placeholder="Ex: MLB2938472910"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Comissão (%)</label>
                <input
                  type="number"
                  step="0.5"
                  name="mlCommissionRate"
                  value={formData.mlCommissionRate}
                  onChange={handleChange}
                  placeholder="12.0"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Link de Afiliado</label>
              <input
                type="url"
                name="affiliateUrl"
                value={formData.affiliateUrl}
                onChange={handleChange}
                placeholder="https://mercadolivre.com/sec/..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer font-bold text-slate-700">
                <input
                  type="checkbox"
                  name="isFullDelivery"
                  checked={formData.isFullDelivery}
                  onChange={handleChange}
                  className="rounded text-amber-500 focus:ring-amber-500"
                />
                <span>Envio Full 24h</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer font-bold text-slate-700">
                <input
                  type="checkbox"
                  name="freeShipping"
                  checked={formData.freeShipping}
                  onChange={handleChange}
                  className="rounded text-amber-500 focus:ring-amber-500"
                />
                <span>Frete Grátis</span>
              </label>
            </div>
          </div>

          {/* Details & Image */}
          <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
              4. Mídia e Descrição
            </h4>

            <div>
              <label className="font-bold text-slate-700 block mb-1">URL da Imagem</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Descrição</label>
              <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Detalhes e benefícios..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 font-bold text-slate-700 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Salvar Produto</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
