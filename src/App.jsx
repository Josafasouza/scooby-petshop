import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import TrustBadges from './components/TrustBadges';
import Footer from './components/Footer';

// Admin components
import AdminDashboard from './components/admin/AdminDashboard';
import InventoryTable from './components/admin/InventoryTable';
import ProductFormModal from './components/admin/ProductFormModal';
import MeliIntegrationPanel from './components/admin/MeliIntegrationPanel';
import ManualView from './components/admin/ManualView';

import { 
  Sparkles, 
  Filter, 
  SlidersHorizontal, 
  ArrowUpDown, 
  LayoutDashboard, 
  Package, 
  Zap,
  CheckCircle,
  AlertCircle,
  BookOpen
} from 'lucide-react';

const CATEGORIES = ['Todos', 'Farmácia', 'Higiene', 'Rações', 'Acessórios', 'Brinquedos'];

export default function App() {
  const [products, setProducts] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  // Navigation & View state
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminTab, setAdminTab] = useState('dashboard'); // 'dashboard', 'inventory', 'meli'

  // Filter & Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activePetFilter, setActivePetFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState('relevance');

  // Modals
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Fetch initial data
  const loadData = async () => {
    try {
      const pRes = await fetch('/api/products');
      const pData = await pRes.json();
      if (pData.success) setProducts(pData.products);

      const mRes = await fetch('/api/metrics');
      const mData = await mRes.json();
      if (mData.success) setMetrics(mData.metrics);

      const sRes = await fetch('/api/settings');
      const sData = await sRes.json();
      if (sData.success) setSettings(sData.settings);
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Quick Stock adjustment
  const handleStockAdjust = async (id, amount, action) => {
    try {
      const res = await fetch(`/api/products/${id}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, action })
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        loadData();
      }
    } catch (err) {
      showToast('Erro ao atualizar estoque', 'error');
    }
  };

  // Save product (create or update)
  const handleSaveProduct = async (formData) => {
    try {
      const isEdit = Boolean(editingProduct?.id);
      const url = isEdit ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        setFormModalOpen(false);
        setEditingProduct(null);
        loadData();
      }
    } catch (err) {
      showToast('Erro ao salvar produto', 'error');
    }
  };

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover este produto do catálogo?')) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        loadData();
      }
    } catch (err) {
      showToast('Erro ao remover produto', 'error');
    }
  };

  // Track affiliate click and open ML page
  const handleAffiliateClick = async (product) => {
    try {
      fetch('/api/affiliate/click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id })
      });
    } catch (e) {
      // non-blocking
    }

    // Open affiliate URL
    const targetUrl = product.affiliateUrl || `https://mercadolivre.com.br/sec/${product.sku}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    showToast(`Redirecionando para o Mercado Livre com frete rápido Full!`, 'info');
  };

  // Save global settings
  const handleSaveSettings = async (newSettings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings);
        showToast(data.message, 'success');
      }
    } catch (err) {
      showToast('Erro ao salvar configurações', 'error');
    }
  };

  // Import product directly from Mercado Libre inspect result
  const handleImportMeliProduct = (meliData) => {
    setEditingProduct({
      name: meliData.title,
      price: meliData.price,
      originalPrice: meliData.original_price || meliData.price * 1.2,
      stock: meliData.available_quantity || 15,
      minStockAlert: 5,
      mlbId: meliData.id,
      affiliateUrl: meliData.permalink ? `${meliData.permalink}?matt_tool=${settings?.affiliateTagId || 'scoobypet'}` : '',
      image: meliData.thumbnail,
      brand: 'Marca Mercado Livre',
      category: 'Farmácia',
      petType: 'Cães e Gatos',
      isFullDelivery: meliData.shipping?.logistic_type === 'fulfillment' || true,
      freeShipping: meliData.shipping?.free_shipping || true,
      description: `Produto ${meliData.title} importado diretamente do anúncio ${meliData.id} no Mercado Livre com garantia de procedência.`,
      tags: ['Mercado Livre', 'Full', 'Pet']
    });
    setFormModalOpen(true);
  };

  // Filter products for store
  let displayedProducts = [...products];

  if (activeCategory !== 'Todos') {
    displayedProducts = displayedProducts.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
  }

  if (activePetFilter !== 'Todos') {
    displayedProducts = displayedProducts.filter(p => p.petType.toLowerCase().includes(activePetFilter.toLowerCase()));
  }

  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    displayedProducts = displayedProducts.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
    );
  }

  // Sort logic
  if (sortBy === 'price_asc') {
    displayedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    displayedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'highest_profit') {
    displayedProducts.sort((a, b) => (b.profitEstimate || 0) - (a.profitEstimate || 0));
  }

  const lowStockCount = products.filter(p => p.status === 'low_stock' || p.status === 'out_of_stock').length;

  return (
    <div className="min-h-screen flex flex-col bg-amber-50/30 text-slate-800">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl shadow-xl border flex items-center gap-2 text-xs font-bold animate-in slide-in-from-bottom duration-200 ${
          toast.type === 'error' 
            ? 'bg-rose-600 text-white border-rose-700' 
            : toast.type === 'info'
            ? 'bg-yellow-400 text-slate-950 border-yellow-500'
            : 'bg-emerald-600 text-white border-emerald-700'
        }`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        lowStockCount={lowStockCount}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={CATEGORIES}
      />

      {/* Content Area */}
      {isAdmin ? (
        /* ---------------------------------
           ADMIN CONTROL PANEL
           --------------------------------- */
        <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 w-full space-y-4 sm:space-y-6">
          
          {/* Admin Navigation Tabs */}
          <div className="bg-white p-1.5 sm:p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1 sm:gap-1.5 w-full sm:w-auto">
              <button
                onClick={() => setAdminTab('dashboard')}
                className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  adminTab === 'dashboard'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
                <span>Métricas</span>
                <span className="hidden sm:inline">& Geral</span>
              </button>

              <button
                onClick={() => setAdminTab('inventory')}
                className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  adminTab === 'inventory'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
                <span>Estoque</span>
                {lowStockCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {lowStockCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setAdminTab('meli')}
                className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  adminTab === 'meli'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                <span>Mercado Livre</span>
              </button>

              <button
                onClick={() => setAdminTab('manual')}
                className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  adminTab === 'manual'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
                <span>Manual & Ajuda</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400 px-3 hidden lg:block">
              Área Administrativa SCOOBY • Modo Seguro
            </div>
          </div>

          {/* Tab Views */}
          {adminTab === 'dashboard' && (
            <AdminDashboard
              metrics={metrics}
              onGoToInventory={() => setAdminTab('inventory')}
              onOpenNewProduct={() => {
                setEditingProduct(null);
                setFormModalOpen(true);
              }}
            />
          )}

          {adminTab === 'inventory' && (
            <InventoryTable
              products={products}
              onStockAdjust={handleStockAdjust}
              onEditProduct={(p) => {
                setEditingProduct(p);
                setFormModalOpen(true);
              }}
              onDeleteProduct={handleDeleteProduct}
              onAddNewProduct={() => {
                setEditingProduct(null);
                setFormModalOpen(true);
              }}
            />
          )}

          {adminTab === 'meli' && (
            <MeliIntegrationPanel
              settings={settings}
              onSaveSettings={handleSaveSettings}
              onImportMeliProduct={handleImportMeliProduct}
            />
          )}

          {adminTab === 'manual' && (
            <ManualView />
          )}

        </main>
      ) : (
        /* ---------------------------------
           PUBLIC PETSHOP STOREFRONT
           --------------------------------- */
        <main className="flex-1">
          
          {/* Landing Page Hero */}
          <Hero
            onExploreClick={() => {
              const el = document.getElementById('catalogo-produtos');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onHighlightProduct={(id) => {
              const p = products.find(x => x.id === id);
              if (p) setSelectedProduct(p);
            }}
          />

          {/* Storefront Products Section */}
          <section id="catalogo-produtos" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-5 sm:space-y-8">
            
            {/* Section Header & Filters */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-amber-200/60">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>Curadoria Especializada SCOOBY</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 font-brand">
                  Produtos Campeões de Venda no Mercado Livre
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5 sm:mt-1">
                  Os itens mais procurados, seguros e com a entrega mais rápida do Brasil.
                </p>
              </div>

              {/* Quick Pet Filters & Sorter */}
              <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto text-xs">
                
                {/* Pet species filter */}
                <div className="flex items-center bg-white p-0.5 sm:p-1 rounded-xl border border-slate-200">
                  {['Todos', 'Cães', 'Gatos'].map(pet => (
                    <button
                      key={pet}
                      onClick={() => setActivePetFilter(pet)}
                      className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg font-bold text-[11px] sm:text-xs transition-colors cursor-pointer ${
                        activePetFilter === pet
                          ? 'bg-amber-500 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {pet}
                    </button>
                  ))}
                </div>

                {/* Sort selector */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="relevance">Mais Relevantes (ML)</option>
                  <option value="highest_profit">Mais Rentáveis</option>
                  <option value="price_asc">Menor Preço</option>
                  <option value="price_desc">Maior Preço</option>
                </select>

              </div>
            </div>

            {/* Products Grid: 2 columns on mobile, 3 on tablet, 4 on desktop */}
            {displayedProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-6">
                {displayedProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    onAffiliateClick={handleAffiliateClick}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-amber-200/60 p-8 space-y-3">
                <Package className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="text-base font-bold text-slate-800">Nenhum produto encontrado</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Não encontramos produtos correspondentes aos filtros selecionados. Tente limpar a busca ou selecionar outra categoria.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('Todos');
                    setActivePetFilter('Todos');
                  }}
                  className="px-4 py-2 bg-amber-500 text-white rounded-xl text-xs font-bold hover:bg-amber-600 transition-colors cursor-pointer"
                >
                  Limpar Todos os Filtros
                </button>
              </div>
            )}

          </section>

          {/* Trust badges and Testimonials */}
          <TrustBadges />

        </main>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAffiliateClick={handleAffiliateClick}
        />
      )}

      {/* Admin Product Form Modal */}
      {formModalOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => {
            setFormModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {/* Footer */}
      <Footer 
        onCategoryClick={(cat) => {
          setIsAdmin(false);
          setActiveCategory(cat);
          const el = document.getElementById('catalogo-produtos');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenManual={() => {
          setIsAdmin(true);
          setAdminTab('manual');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
}
