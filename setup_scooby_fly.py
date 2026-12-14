from __future__ import annotations

import argparse
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_PROJECT_DIR = Path(
    r"C:\Users\LENOVO T14 INTEL\.gemini\antigravity\scratch\scooby-petshop"
)
DEFAULT_APP_NAME = "scooby-petshop"
DEFAULT_REGION = "iad"
DEFAULT_VOLUME_NAME = "scooby_data"

GITIGNORE_CONTENT = """node_modules/
dist/
.env
.env.*
*.log
.DS_Store
Thumbs.db
cloudflared.exe
*.exe
"""

DOCKERIGNORE_CONTENT = """node_modules
dist
.git
.gitignore
.env
.env.*
cloudflared.exe
*.exe
*.bat
*.log
"""

DOCKERFILE_CONTENT = """FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server

EXPOSE 8080
CMD ["npm", "start"]
"""


def build_fly_toml(app_name: str = DEFAULT_APP_NAME, region: str = DEFAULT_REGION, volume_name: str = DEFAULT_VOLUME_NAME) -> str:
    clean_app = app_name.strip() or DEFAULT_APP_NAME
    clean_region = region.strip() or DEFAULT_REGION
    clean_volume = volume_name.strip() or DEFAULT_VOLUME_NAME
    return f"""app = "{clean_app}"
primary_region = "{clean_region}"

[build]

[env]
  NODE_ENV = "production"
  PORT = "8080"
  DB_PATH = "/data/db.json"

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0
  processes = ["app"]

[[mounts]]
  source = "{clean_volume}"
  destination = "/data"

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1
"""


SERVER_JS_CONTENT = r"""import express from 'express';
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
"""


def resolve_executable(cmd: str) -> str:
    clean_cmd = cmd.strip()
    if not clean_cmd:
        raise ValueError("Comando vazio não é permitido.")

    found = shutil.which(clean_cmd)
    if found:
        return found

    if os.name == "nt":
        for ext in (".cmd", ".exe", ".bat"):
            candidate = shutil.which(f"{clean_cmd}{ext}")
            if candidate:
                return candidate

        common_paths = [
            Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "nodejs" / f"{clean_cmd}.cmd",
            Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "nodejs" / f"{clean_cmd}.exe",
            Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "nodejs" / f"{clean_cmd}.cmd",
            Path(os.environ.get("USERPROFILE", "")) / ".fly" / "bin" / f"{clean_cmd}.exe",
        ]
        for candidate_path in common_paths:
            if candidate_path.is_file():
                return str(candidate_path)

    raise FileNotFoundError(
        f"Executável '{clean_cmd}' não encontrado no PATH ou diretórios padrão do Windows."
    )


def run_cmd(
    args: list[str],
    cwd: Path,
    check: bool = True,
    extra_env: dict[str, str] | None = None,
) -> subprocess.CompletedProcess[str]:
    if not args:
        raise ValueError("Lista de argumentos de comando vazia.")

    resolved_exe = resolve_executable(args[0])
    resolved_args = [resolved_exe, *args[1:]]
    env = os.environ.copy()
    if extra_env:
        env.update(extra_env)

    print(f"[CMD] {' '.join(resolved_args)}")
    return subprocess.run(
        resolved_args,
        cwd=str(cwd),
        env=env,
        text=True,
        capture_output=False,
        check=check,
    )


def write_file_safely(target: Path, content: str) -> None:
    if not isinstance(target, Path):
        raise ValueError("Caminho de destino inválido.")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content.lstrip("\n"), encoding="utf-8")
    print(f"[OK] Arquivo escrito: {target}")


def untrack_cloudflared_if_needed(project_dir: Path) -> None:
    git_dir = project_dir / ".git"
    if not git_dir.exists():
        print("[INFO] Repositório .git ainda não inicializado; pulando remoção de índice.")
        return

    git_exe = resolve_executable("git")
    ls_files = subprocess.run(
        [git_exe, "ls-files", "--error-unmatch", "cloudflared.exe"],
        cwd=str(project_dir),
        text=True,
        capture_output=True,
    )
    if ls_files.returncode == 0:
        run_cmd(["git", "rm", "--cached", "--ignore-unmatch", "cloudflared.exe"], project_dir)


def ensure_fly_app_and_volume(
    project_dir: Path,
    app_name: str = DEFAULT_APP_NAME,
    region: str = DEFAULT_REGION,
    volume_name: str = DEFAULT_VOLUME_NAME,
) -> None:
    fly_exe = resolve_executable("fly")

    status_check = subprocess.run(
        [fly_exe, "status", "--app", app_name],
        cwd=str(project_dir),
        text=True,
        capture_output=True,
    )
    if status_check.returncode != 0:
        print(f"[FLY] Provisionando app '{app_name}' na região '{region}'...")
        run_cmd(["fly", "apps", "create", app_name], project_dir)
    else:
        print(f"[FLY] App '{app_name}' já existe.")

    vols_check = subprocess.run(
        [fly_exe, "volumes", "list", "--app", app_name, "--json"],
        cwd=str(project_dir),
        text=True,
        capture_output=True,
    )
    has_volume_in_region = False
    if vols_check.returncode == 0 and vols_check.stdout.strip():
        try:
            vols = json.loads(vols_check.stdout)
            has_volume_in_region = any(
                isinstance(v, dict)
                and v.get("name") == volume_name
                and v.get("region") == region
                for v in vols
            )
        except json.JSONDecodeError:
            has_volume_in_region = False

    if not has_volume_in_region:
        print(f"[FLY] Criando volume '{volume_name}' (1 GB) na região '{region}'...")
        run_cmd(
            [
                "fly",
                "volumes",
                "create",
                volume_name,
                "--region",
                region,
                "--size",
                "1",
                "--app",
                app_name,
                "--yes",
            ],
            project_dir,
        )
    else:
        print(f"[FLY] Volume '{volume_name}' já existe na região '{region}'.")


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        sock.listen(1)
        return int(sock.getsockname()[1])


def http_json_request(
    url: str,
    method: str = "GET",
    payload: dict | None = None,
    timeout: float = 5.0,
) -> tuple[int, dict]:
    data_bytes = None
    headers = {
        "Accept": "application/json",
        "User-Agent": "SCOOBY-SmokeTest/1.0",
    }
    if payload is not None:
        data_bytes = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data_bytes, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw_body = resp.read().decode("utf-8", errors="replace")
        parsed = json.loads(raw_body) if raw_body.strip() else {}
        return int(resp.status), parsed


def wait_for_health(health_url: str, timeout_seconds: float = 15.0) -> bool:
    deadline = time.monotonic() + timeout_seconds
    last_error: Exception | None = None

    while time.monotonic() < deadline:
        try:
            status, body = http_json_request(health_url, method="GET", timeout=3.0)
            if 200 <= status < 300 and body.get("status") == "ok":
                print(f"[HEALTH OK] {health_url} -> HTTP {status} | {json.dumps(body, ensure_ascii=False)}")
                return True
        except (urllib.error.URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
            last_error = exc
        time.sleep(0.4)

    print(f"[HEALTH FALHOU] {health_url} após {timeout_seconds}s: {last_error}", file=sys.stderr)
    return False


def verify_products_and_persistence(base_url: str, db_file_to_check: Path | None = None) -> bool:
    products_url = f"{base_url.rstrip('/')}/api/products"

    status, data = http_json_request(products_url, method="GET", timeout=5.0)
    if status != 200 or not isinstance(data.get("products"), list):
        print(f"[ERRO] GET /api/products falhou (HTTP {status}).", file=sys.stderr)
        return False
    initial_count = len(data["products"])
    print(f"[API OK] GET /api/products -> {initial_count} produto(s) listado(s).")

    status, created = http_json_request(
        products_url,
        method="POST",
        payload={
            "title": "Smoke Test Produto SCOOBY",
            "category": "Testes",
            "price": 49.9,
            "stock": 7,
            "minStock": 3,
        },
        timeout=5.0,
    )
    created_product = created.get("product") if isinstance(created, dict) else None
    created_id = created_product.get("id") if isinstance(created_product, dict) else None
    if status != 201 or not created_id:
        print(f"[ERRO] POST /api/products falhou (HTTP {status}).", file=sys.stderr)
        return False
    print(f"[API OK] POST /api/products -> criado id={created_id}.")

    if db_file_to_check is not None:
        if not db_file_to_check.is_file():
            print(f"[ERRO] Arquivo db.json não encontrado em {db_file_to_check}.", file=sys.stderr)
            return False
        persisted_raw = json.loads(db_file_to_check.read_text(encoding="utf-8"))
        persisted_ids = [item.get("id") for item in persisted_raw.get("products", [])]
        if created_id not in persisted_ids:
            print(f"[ERRO] Item {created_id} não foi gravado em {db_file_to_check}.", file=sys.stderr)
            return False
        print(f"[PERSISTÊNCIA OK] Gravado em disco em {db_file_to_check}.")

    del_status, _ = http_json_request(f"{products_url}/{created_id}", method="DELETE", timeout=5.0)
    if del_status != 200:
        print(f"[ERRO] Falha ao remover item de teste {created_id} (HTTP {del_status}).", file=sys.stderr)
        return False
    print(f"[API OK] DELETE /api/products/{created_id} -> item de teste removido.")
    return True


def run_smoke_suite(project_dir: Path, base_url: str | None = None) -> bool:
    if base_url:
        clean_base = base_url.rstrip("/")
        if clean_base.endswith("/api/health"):
            clean_base = clean_base[: -len("/api/health")]
        health_url = f"{clean_base}/api/health"
        if not wait_for_health(health_url, timeout_seconds=20.0):
            return False
        return verify_products_and_persistence(clean_base, db_file_to_check=None)

    server_entry = project_dir / "server" / "server.js"
    if not server_entry.is_file():
        print(f"[ERRO] Arquivo de servidor não encontrado: {server_entry}", file=sys.stderr)
        return False

    node_exe = resolve_executable("node")
    port = find_free_port()
    local_base_url = f"http://127.0.0.1:{port}"
    health_endpoint = f"{local_base_url}/api/health"

    with tempfile.TemporaryDirectory(prefix="scooby_db_") as tmp_dir:
        temp_db_path = Path(tmp_dir) / "db.json"
        env = os.environ.copy()
        env["PORT"] = str(port)
        env["NODE_ENV"] = "production"
        env["DB_PATH"] = str(temp_db_path)

        print(f"[SMOKE] Subindo servidor temporário em {local_base_url} com DB_PATH={temp_db_path}...")
        proc = subprocess.Popen(
            [node_exe, str(server_entry)],
            cwd=str(project_dir),
            env=env,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )

        try:
            if not wait_for_health(health_endpoint, timeout_seconds=15.0):
                return False
            return verify_products_and_persistence(local_base_url, db_file_to_check=temp_db_path)
        finally:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(timeout=5)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Automatiza Git, Docker, Fly.io (região iad), server.js e testes de /api/health e /api/products."
    )
    parser.add_argument(
        "--project-dir",
        type=Path,
        default=DEFAULT_PROJECT_DIR,
        help="Caminho raiz do projeto scooby-petshop",
    )
    parser.add_argument(
        "--app-name",
        type=str,
        default=DEFAULT_APP_NAME,
        help="Nome do app no Fly.io (padrão: scooby-petshop)",
    )
    parser.add_argument(
        "--region",
        type=str,
        default=DEFAULT_REGION,
        help="Região do Fly.io para o app e volume (padrão: iad)",
    )
    parser.add_argument(
        "--volume-name",
        type=str,
        default=DEFAULT_VOLUME_NAME,
        help="Nome do volume persistente no Fly.io (padrão: scooby_data)",
    )
    parser.add_argument(
        "--skip-build",
        action="store_true",
        help="Não executa npm run build localmente",
    )
    parser.add_argument(
        "--skip-health",
        action="store_true",
        help="Não executa os testes de /api/health, /api/products e persistência",
    )
    parser.add_argument(
        "--health-url",
        type=str,
        default=None,
        help="URL base ou de /api/health para validar (ex: https://scooby-petshop.fly.dev)",
    )
    parser.add_argument(
        "--git-commit",
        action="store_true",
        help="Adiciona alterações ao Git e cria um commit",
    )
    parser.add_argument(
        "--commit-message",
        default="feat: configure Fly.io deployment in iad, DB_PATH, and Guard Clauses in server.js",
        help="Mensagem do commit quando --git-commit for informado",
    )
    parser.add_argument(
        "--provision-fly",
        action="store_true",
        help="Cria o app e o volume persistente na região informada antes do deploy",
    )
    parser.add_argument(
        "--deploy-fly",
        action="store_true",
        help="Executa 'fly deploy --ha=false' ao final",
    )
    args = parser.parse_args()

    project_dir = args.project_dir.resolve()
    if not project_dir.exists():
        print(f"[ERRO] Diretório do projeto não encontrado: {project_dir}", file=sys.stderr)
        return 1

    try:
        write_file_safely(project_dir / ".gitignore", GITIGNORE_CONTENT)
        write_file_safely(project_dir / ".dockerignore", DOCKERIGNORE_CONTENT)
        write_file_safely(project_dir / "Dockerfile", DOCKERFILE_CONTENT)
        write_file_safely(
            project_dir / "fly.toml",
            build_fly_toml(app_name=args.app_name, region=args.region, volume_name=args.volume_name),
        )
        write_file_safely(project_dir / "server" / "server.js", SERVER_JS_CONTENT)

        untrack_cloudflared_if_needed(project_dir)

        if not args.skip_build:
            run_cmd(["npm", "run", "build"], project_dir)

        if args.provision_fly:
            ensure_fly_app_and_volume(
                project_dir=project_dir,
                app_name=args.app_name,
                region=args.region,
                volume_name=args.volume_name,
            )

        if args.git_commit:
            run_cmd(["git", "add", "."], project_dir)
            run_cmd(["git", "commit", "-m", args.commit_message], project_dir, check=False)

        if args.deploy_fly:
            run_cmd(["fly", "deploy", "--ha=false"], project_dir)

        if not args.skip_health:
            target_url = args.health_url
            if not target_url and args.deploy_fly:
                target_url = f"https://{args.app_name}.fly.dev"
            if not run_smoke_suite(project_dir, base_url=target_url):
                return 1

        print("[CONCLUÍDO] Automação e validação do SCOOBY Produtos para PET finalizadas com sucesso.")
        return 0
    except (FileNotFoundError, subprocess.CalledProcessError, ValueError) as exc:
        print(f"[ERRO] Falha na execução: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())