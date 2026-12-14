# 🐾 SCOOBY Produtos para PET

Plataforma completa de e-commerce e vitrine de alta conversão para petshop com **Landing Page**, **Hero Section**, catálogo dos **produtos mais rentáveis e procurados do Mercado Livre**, controle de estoque em tempo real na **Área Administrativa (Admin)** e integração inteligente com o **Programa de Afiliados do Mercado Livre**.

---

## 🚀 Como Iniciar a Aplicação

O projeto está localizado em:
`C:\Users\LENOVO T14 INTEL\.gemini\antigravity\scratch\scooby-petshop`

### 1. Iniciar o Servidor Completo (Produção / Demonstração):
```bash
npm start
```
Acesse a loja no navegador:
👉 **http://localhost:5000**

### 2. Acesso Externo via Nuvem Cloudflare (Túnel HTTPS):
```bash
npm run tunnel
```
Ou dê dois cliques no arquivo `iniciar-tunel.bat`. Um endereço público HTTPS seguro (ex: `https://xxxx.trycloudflare.com`) será gerado para que qualquer pessoa na internet ou no celular possa acessar sua loja!

### 3. Modo Desenvolvimento (Hot Reload no Frontend):
```bash
npm run dev
```
Abre o Vite em `http://localhost:5173` com proxy automático para a API em `http://localhost:5000`.

---

## 🏆 Produtos Mais Rentáveis e de Maior Saída do Mercado Livre

O catálogo inicial da SCOOBY já vem pré-configurado com os campeões absolutos de vendas no nicho pet brasileiro:

1. **Bravecto Cães 10 a 20 kg (MSD)**: Proteção antipulgas de 12 semanas. Altíssima recorrência de compra e tíquete médio de ~R$ 239,90.
2. **Simparic 20mg 3 Comprimidos (Zoetis)**: Proteção completa de 3 meses. Top 1 em buscas de farmácia pet.
3. **Tapetes Higiênicos Super Secão 80x60cm (Petix)**: Compra mensal obrigatória para donos de cães em apartamentos. Mais de 50 mil vendidos no Mercado Livre.
4. **Ração PremieR Formula Cães Adultos 12kg**: Ração Super Premium com alto índice de fidelidade e recompra contínua.
5. **Fonte de Água Elétrica Automática com Carvão Ativado 2L**: Acessório para gatos com alta margem de lucro (16% a 22%) e apelo preventivo para saúde renal felina.
6. **Torre Arranhador com Casinha 1.10m**: Margem de lucro de 18% a 30%, produto com apelo visual de enriquecimento ambiental.
7. **Escova Vaporizadora 3 em 1 Autolimpante**: Produto viral com alta taxa de conversão impulsiva.
8. **Comedouro Lento Labirinto Antietufamento**: Previne torção gástrica em cães ansiosos.

---

## 🛠️ Recursos do Painel Administrativo (`/admin`)

- **Visão Geral e Métricas**: Total de produtos cadastrados, contagem de estoque total, produtos em estoque baixo/crítico, cliques direcionados para o Mercado Livre e projeção de comissões.
- **Controle de Estoque em Tempo Real**:
  - Tabela com filtros por status (`Em Estoque`, `Estoque Baixo`, `Esgotado`) e categorias.
  - Stepper de estoque rápido com botões `+` e `-` que atualizam a disponibilidade imediatamente na loja.
  - Alerta visual automático caso o estoque atinja o valor mínimo configurado.
- **Gestão de Produtos (CRUD)**: Adicionar, editar ou remover itens com fotos, preços promocionais, tags e badges (`Campeão de Vendas`, `Super Premium`, `Mercado Livre Full`).
- **Central de Integração Mercado Livre**:
  - **Consulta de Anúncio via API pública do Mercado Livre**: Digite qualquer código MLB (ex: `MLB2938472910`) para inspecionar em tempo real o preço, estoque disponível do vendedor e importar com 1 clique para a loja SCOOBY.
  - **Gerador de Links de Afiliado com Tracking**: Converte links normais do Mercado Livre inserindo a sua tag de parceiro (`matt_tool` e `matt_word`), garantindo o comissionamento.
  - **Configuração Global**: Edição do apelido e código de afiliado padrão.

---

## 📦 Estrutura de Pastas

```
scooby-petshop/
├── package.json
├── vite.config.js
├── index.html
├── dist/                      # Frontend compilado para produção
├── server/
│   ├── server.js              # API Express com persistência e conector Mercado Livre
│   └── data/
│       ├── initialProducts.js # Catálogo de alta rentabilidade curado
│       └── db.json            # Base persistida em disco com estoque e métricas
└── src/
    ├── main.jsx
    ├── App.jsx                # Alternador Loja / Painel Admin
    ├── index.css
    └── components/
        ├── Navbar.jsx         # Busca instantânea, badges ML e alternador Admin
        ├── Hero.jsx           # Landing page hero focado em conversão
        ├── ProductCard.jsx    # Card com selo Mercado Livre Full e botão afiliado
        ├── ProductModal.jsx   # Modal de detalhes com simulador de frete
        ├── TrustBadges.jsx    # Selos de garantia, Full e depoimentos
        ├── Footer.jsx         # Informações legais e transparência de afiliação
        └── admin/
            ├── AdminDashboard.jsx       # KPIs, métricas e playbook
            ├── InventoryTable.jsx       # Controle de estoque com steppers
            ├── ProductFormModal.jsx     # Cadastro e edição de produtos
            └── MeliIntegrationPanel.jsx # Conector Mercado Livre e gerador de links
```
