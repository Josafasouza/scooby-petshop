import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const HOST = '0.0.0.0';
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'db.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const SEED_DB_PATH = path.join(__dirname, 'data', 'db.json');

const DEFAULT_AFFILIATE_CONFIG = Object.freeze({
  sellerNickname: process.env.MELI_SELLER_NICKNAME || 'SCOOBYPET',
  mattTool: process.env.MELI_AFFILIATE_TAG || '',
  mattWord: process.env.MELI_AFFILIATE_WORD || '',
  commissionRatePercent: Number(process.env.MELI_COMMISSION_RATE) || 8,
});

let seededCatalog = [];
try {
  const mod = await import('./data/initialProducts.js');
  if (Array.isArray(mod.initialProducts)) {
    seededCatalog = mod.initialProducts;
  } else if (Array.isArray(mod.default)) {
    seededCatalog = mod.default;
  }
} catch {
  seededCatalog = [];
}

// --- Guard Clauses & Domain Helpers ---

function ensureString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidMlbId(mlbId) {
  return /^MLB\d{5,15}$/i.test(ensureString(mlbId));
}

function calculateStockStatus(stock, minStock = 5) {
  const safeStock = Number.isFinite(Number(stock)) ? Math.max(0, Math.floor(Number(stock))) : 0;
  const safeMin = Number.isFinite(Number(minStock)) ? Math.max(1, Math.floor(Number(minStock))) : 5;

  if (safeStock === 0) return 'Esgotado';
  if (safeStock <= safeMin) return 'Estoque Baixo';
  return 'Em Estoque';
}

function buildAffiliateUrl(rawUrl, affiliateConfig) {
  const cleanUrl = ensureString(rawUrl);
  if (!cleanUrl) return '';

  let parsedUrl;
  try {
    parsedUrl = new URL(cleanUrl);
  } catch {
    return cleanUrl;
  }

  const tool = ensureString(affiliateConfig?.mattTool);
  const word = ensureString(affiliateConfig?.mattWord);

  if (tool) parsedUrl.searchParams.set('matt_tool', tool);
  if (word) parsedUrl.searchParams.set('matt_word', word);

  return parsedUrl.toString();
}

function normalizeProduct(rawItem, index = 0, affiliateConfig = DEFAULT_AFFILIATE_CONFIG) {
  if (!rawItem || typeof rawItem !== 'object') return null;

  const id = ensureString(rawItem.id) || `prod-${Date.now()}-${index}`;
  const title = ensureString(rawItem.title);
  if (!title) return null;

  const price = Math.max(0, Number(rawItem.price) || 0);
  const promoPrice =
    rawItem.promoPrice !== undefined && rawItem.promoPrice !== null && rawItem.promoPrice !== ''
      ? Math.max(0, Number(rawItem.promoPrice) || 0)
      : null;

  const stock = Math.max(0, Math.floor(Number(rawItem.stock) || 0));
  const minStock = Math.max(1, Math.floor(Number(rawItem.minStock) || 5));
  const clicks = Math.max(0, Math.floor(Number(rawItem.clicks) || 0));
  const rawLink = ensureString(rawItem.affiliateUrl || rawItem.permalink || rawItem.url);

  return {
    ...rawItem,
    id,
    title,
    mlbId: ensureString(rawItem.mlbId).toUpperCase(),
    category: ensureString(rawItem.category) || 'Geral',
    price,
    promoPrice,
    stock,
    minStock,
    stockStatus: calculateStockStatus(stock, minStock),
    badge: ensureString(rawItem.badge) || 'Campeão de Vendas',
    image: ensureString(rawItem.image) || '',
    affiliateUrl: buildAffiliateUrl(rawLink, affiliateConfig),
    clicks,
  };
}

// --- Persistence Layer (File-backed with Seed) ---

function createDefaultDatabase() {
  const seededProducts = Array.isArray(seededCatalog)
    ? seededCatalog
        .map((item, idx) => normalizeProduct(item, idx, DEFAULT_AFFILIATE_CONFIG))
        .filter(Boolean)
    : [];

  return {
    products: seededProducts,
    affiliateConfig: { ...DEFAULT_AFFILIATE_CONFIG },
    metrics: {
      totalMeliClicks: seededProducts.reduce((acc, item) => acc + item.clicks, 0),
      updatedAt: new Date().toISOString(),
    },
  };
}

function loadDatabase() {
  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  if (!fs.existsSync(DB_PATH) && fs.existsSync(SEED_DB_PATH)) {
    try {
      fs.copyFileSync(SEED_DB_PATH, DB_PATH);
    } catch {
      // Fallback para criação a partir de seededCatalog abaixo
    }
  }

  if (!fs.existsSync(DB_PATH)) {
    const freshDb = createDefaultDatabase();
    saveDatabase(freshDb);
    return freshDb;
  }

  try {
    const rawContent = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(rawContent);
    const config = {
      ...DEFAULT_AFFILIATE_CONFIG,
      ...(parsed?.affiliateConfig && typeof parsed.affiliateConfig === 'object'
        ? parsed.affiliateConfig
        : {}),
    };

    const products = Array.isArray(parsed?.products)
      ? parsed.products.map((item, idx) => normalizeProduct(item, idx, config)).filter(Boolean)
      : createDefaultDatabase().products;

    return {
      products,
      affiliateConfig: config,
      metrics: {
        totalMeliClicks:
          Number(parsed?.metrics?.totalMeliClicks) ||
          products.reduce((acc, item) => acc + item.clicks, 0),
        updatedAt: ensureString(parsed?.metrics?.updatedAt) || new Date().toISOString(),
      },
    };
  } catch {
    const fallbackDb = createDefaultDatabase();
    saveDatabase(fallbackDb);
    return fallbackDb;
  }
}

function saveDatabase(dbState) {
  if (!dbState || typeof dbState !== 'object') {
    throw new Error('Estado inválido para persistência em disco.');
  }

  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const payload = {
    ...dbState,
    metrics: {
      ...(dbState.metrics || {}),
      updatedAt: new Date().toISOString(),
    },
  };

  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), 'utf-8');
  fs.renameSync(tempPath, DB_PATH);
}

// --- Mercado Livre Public API Connector ---

async function fetchMercadoLivreItem(mlbId) {
  const normalizedId = ensureString(mlbId).toUpperCase();
  const response = await fetch(`https://api.mercadolibre.com/items/${encodeURIComponent(normalizedId)}`, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'SCOOBY-Petshop/1.0',
    },
  });

  if (!response.ok) {
    const error = new Error(
      `Falha ao consultar anúncio ${normalizedId} no Mercado Livre (HTTP ${response.status}).`
    );
    error.statusCode = response.status === 404 ? 404 : 502;
    throw error;
  }

  const data = await response.json();
  const picture =
    Array.isArray(data?.pictures) && data.pictures.length > 0
      ? data.pictures[0]?.secure_url || data.pictures[0]?.url
      : data?.thumbnail || '';

  return {
    mlbId: ensureString(data?.id) || normalizedId,
    title: ensureString(data?.title),
    price: Number(data?.price) || 0,
    availableQuantity: Math.max(0, Math.floor(Number(data?.available_quantity) || 0)),
    permalink: ensureString(data?.permalink),
    image: ensureString(picture).replace(/^http:\/\//i, 'https://'),
    listingTypeId: ensureString(data?.listing_type_id),
    isFull: Boolean(data?.shipping?.logistic_type === 'fulfillment'),
  };
}

// --- Express Application ---

const app = express();
app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '1mb' }));

let db = loadDatabase();

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'scooby-petshop',
    dbPath: DB_PATH,
    productCount: db.products.length,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/products', (req, res) => {
  const search = ensureString(req.query.search).toLowerCase();
  const category = ensureString(req.query.category).toLowerCase();
  const status = ensureString(req.query.status).toLowerCase();

  let filtered = [...db.products];

  if (search) {
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.mlbId.toLowerCase().includes(search)
    );
  }

  if (category && category !== 'todas' && category !== 'all') {
    filtered = filtered.filter((item) => item.category.toLowerCase() === category);
  }

  if (status && status !== 'todos' && status !== 'all') {
    filtered = filtered.filter((item) => item.stockStatus.toLowerCase() === status);
  }

  res.status(200).json({
    products: filtered,
    affiliateConfig: db.affiliateConfig,
    metrics: db.metrics,
  });
});

app.post('/api/products', (req, res, next) => {
  try {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Corpo da requisição inválido.' });
    }

    const title = ensureString(body.title);
    if (!title) {
      return res.status(400).json({ error: 'O campo "title" é obrigatório.' });
    }

    const normalized = normalizeProduct(body, db.products.length, db.affiliateConfig);
    if (!normalized) {
      return res.status(400).json({ error: 'Não foi possível validar os dados do produto.' });
    }

    db.products.unshift(normalized);
    saveDatabase(db);

    return res.status(201).json({ product: normalized });
  } catch (err) {
    return next(err);
  }
});

app.put('/api/products/:id', (req, res, next) => {
  try {
    const productId = ensureString(req.params.id);
    if (!productId) {
      return res.status(400).json({ error: 'ID do produto inválido.' });
    }

    const index = db.products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    const current = db.products[index];
    const updated = normalizeProduct(
      { ...current, ...(req.body || {}), id: current.id },
      index,
      db.affiliateConfig
    );

    if (!updated) {
      return res.status(400).json({ error: 'Dados inválidos para atualização do produto.' });
    }

    db.products[index] = updated;
    saveDatabase(db);

    return res.status(200).json({ product: updated });
  } catch (err) {
    return next(err);
  }
});

app.patch('/api/products/:id/stock', (req, res, next) => {
  try {
    const productId = ensureString(req.params.id);
    if (!productId) {
      return res.status(400).json({ error: 'ID do produto inválido.' });
    }

    const index = db.products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    const hasDelta = req.body?.delta !== undefined && req.body?.delta !== null;
    const hasStock = req.body?.stock !== undefined && req.body?.stock !== null;
    if (!hasDelta && !hasStock) {
      return res.status(400).json({ error: 'Informe "delta" ou "stock" para atualizar o estoque.' });
    }

    const current = db.products[index];
    const nextStock = hasDelta
      ? Math.max(0, current.stock + Math.trunc(Number(req.body.delta) || 0))
      : Math.max(0, Math.floor(Number(req.body.stock) || 0));

    const updated = {
      ...current,
      stock: nextStock,
      stockStatus: calculateStockStatus(nextStock, current.minStock),
    };

    db.products[index] = updated;
    saveDatabase(db);

    return res.status(200).json({ product: updated });
  } catch (err) {
    return next(err);
  }
});

app.delete('/api/products/:id', (req, res, next) => {
  try {
    const productId = ensureString(req.params.id);
    if (!productId) {
      return res.status(400).json({ error: 'ID do produto inválido.' });
    }

    const index = db.products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    const [removed] = db.products.splice(index, 1);
    saveDatabase(db);

    return res.status(200).json({ deleted: true, product: removed });
  } catch (err) {
    return next(err);
  }
});

app.post('/api/products/:id/click', (req, res, next) => {
  try {
    const productId = ensureString(req.params.id);
    if (!productId) {
      return res.status(400).json({ error: 'ID do produto inválido.' });
    }

    const index = db.products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    db.products[index].clicks += 1;
    db.metrics.totalMeliClicks += 1;
    saveDatabase(db);

    return res.status(200).json({
      clicks: db.products[index].clicks,
      totalMeliClicks: db.metrics.totalMeliClicks,
      affiliateUrl: buildAffiliateUrl(db.products[index].affiliateUrl, db.affiliateConfig),
    });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/meli/item/:mlbId', async (req, res, next) => {
  try {
    const mlbId = ensureString(req.params.mlbId).toUpperCase();
    if (!isValidMlbId(mlbId)) {
      return res
        .status(400)
        .json({ error: 'Código MLB inválido. Exemplo esperado: MLB2938472910.' });
    }

    const item = await fetchMercadoLivreItem(mlbId);
    return res.status(200).json({
      item: {
        ...item,
        affiliateUrl: buildAffiliateUrl(item.permalink, db.affiliateConfig),
      },
    });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    return next(err);
  }
});

app.post('/api/meli/affiliate-link', (req, res) => {
  const rawUrl = ensureString(req.body?.url);
  if (!rawUrl) {
    return res.status(400).json({ error: 'Informe uma URL válida do Mercado Livre em "url".' });
  }

  const overrideConfig = {
    ...db.affiliateConfig,
    mattTool: ensureString(req.body?.mattTool) || db.affiliateConfig.mattTool,
    mattWord: ensureString(req.body?.mattWord) || db.affiliateConfig.mattWord,
  };

  return res.status(200).json({
    originalUrl: rawUrl,
    affiliateUrl: buildAffiliateUrl(rawUrl, overrideConfig),
    mattTool: overrideConfig.mattTool,
    mattWord: overrideConfig.mattWord,
  });
});

app.put('/api/meli/config', (req, res, next) => {
  try {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Configuração de afiliado inválida.' });
    }

    db.affiliateConfig = {
      sellerNickname:
        body.sellerNickname !== undefined
          ? ensureString(body.sellerNickname)
          : db.affiliateConfig.sellerNickname,
      mattTool:
        body.mattTool !== undefined ? ensureString(body.mattTool) : db.affiliateConfig.mattTool,
      mattWord:
        body.mattWord !== undefined ? ensureString(body.mattWord) : db.affiliateConfig.mattWord,
      commissionRatePercent:
        body.commissionRatePercent !== undefined
          ? Math.max(0, Number(body.commissionRatePercent) || 0)
          : db.affiliateConfig.commissionRatePercent,
    };

    db.products = db.products
      .map((item, idx) => normalizeProduct(item, idx, db.affiliateConfig))
      .filter(Boolean);

    saveDatabase(db);
    return res.status(200).json({ affiliateConfig: db.affiliateConfig, products: db.products });
  } catch (err) {
    return next(err);
  }
});

// --- Frontend Static Serving (dist/) ---

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'Rota da API não encontrada.' });
    }

    const indexFile = path.join(DIST_DIR, 'index.html');
    if (fs.existsSync(indexFile)) {
      return res.sendFile(indexFile);
    }

    return next();
  });
} else {
  app.get('/', (_req, res) => {
    res.status(200).json({
      message: 'API do SCOOBY Produtos para PET ativa. Execute "npm run build" para gerar dist/.',
      health: '/api/health',
    });
  });
}

// --- Centralized Error Handler ---

app.use((err, _req, res, _next) => {
  console.error('[SCOOBY Server Error]:', err);
  res.status(500).json({
    error: 'Erro interno no servidor do SCOOBY Produtos para PET.',
  });
});

app.listen(PORT, HOST, () => {
  console.log(`[SCOOBY Petshop] Servidor rodando em http://${HOST}:${PORT} | DB_PATH=${DB_PATH}`);
});
