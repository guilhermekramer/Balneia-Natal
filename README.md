# 🏖️ Beach Monitor - Sistema de Balneabilidade IDEMA RN

Sistema interativo de monitoramento da qualidade da água das praias do Rio Grande do Norte, desenvolvido com React, TypeScript e Leaflet.

## 🚀 Funcionalidades

### ✨ Principais Features

- **Mapa Interativo**: Visualização geográfica de todas as praias monitoradas em Natal e região
- **Marcadores Coloridos**:
  - 🟢 Verde: Própria para banho
  - 🔴 Vermelho: Imprópria para banho
  - 🟡 Amarelo: Sem dados recentes
- **Círculos de Distância**: Visualização de zonas de proximidade do totem (5km, 10km, 15km)
- **Linhas de Rota**: Conexões visuais entre o totem e cada praia
- **Visualização Completa**: Todos os marcadores visíveis simultaneamente
- **Detalhes Completos**: Painel lateral com informações detalhadas de cada praia
- **Histórico de Análises**: Timeline com todas as análises do período
- **Modo Quiosque**: Auto-refresh e reset por inatividade para uso em totems públicos

### 🎯 Diferenciais

- **Cache Inteligente**: Dados salvos localmente com validade de 1 hora
- **Fallback de CORS**: Múltiplos proxies para garantir acesso à API
- **Responsivo**: Interface adaptada para desktop, tablet e mobile
- **Acessível**: Otimizado para touch screens e leitores de tela
- **Performance**: Lazy loading e otimizações para dispositivos antigos

## 🛠️ Tecnologias

### Core
- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultra-rápido

### Mapa & Visualização
- **Leaflet** - Biblioteca de mapas interativos
- **React Leaflet** - Componentes React para Leaflet
- **OpenStreetMap** - Tiles de mapa

### Estilo & UI
- **Styled Components** - CSS-in-JS
- **Custom Theme** - Sistema de design IDEMA

### Utilitários
- **date-fns** - Manipulação de datas

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Passos

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── layout/         # Header, Container
│   ├── map/            # MapView, BeachMarker, TotemMarker
│   ├── beach/          # BeachDetail, BeachCard, StatusCard, BeachHistory
│   └── common/         # LoadingSpinner, ErrorScreen
├── services/           # API e serviços externos
│   └── beachApi.ts    # Integração com API IDEMA
├── hooks/              # Custom React hooks
│   ├── useBeachData.ts
│   └── useInactivityReset.ts
├── types/              # TypeScript interfaces
│   ├── beach.ts
│   └── constants.ts
├── utils/              # Funções utilitárias
│   ├── distance.ts    # Cálculo Haversine
│   ├── date.ts        # Formatação de datas
│   └── cache.ts       # Cache localStorage
├── styles/             # Estilos globais
│   ├── theme.ts       # Sistema de design
│   └── GlobalStyles.ts
├── App.tsx             # Componente principal
└── main.tsx            # Entry point
```

## 🗺️ Como Funciona

### 1. Busca de Dados
- Consulta API do IDEMA com range de 1 mês
- Filtra municípios: Natal, Parnamirim, Extremoz, Ceará-Mirim
- Valida dados (coordenadas, análises, código IBGE)

### 2. Processamento
- Calcula distâncias usando fórmula de Haversine
- Ordena praias por proximidade do totem
- Cacheia dados por 1 hora

### 3. Visualização
- Renderiza mapa centralizado em Natal (-5.63518, -35.4202)
- Cria marcadores coloridos baseados na última análise
- Exibe todos os marcadores simultaneamente
- Desenha círculos de distância e linhas de rota

### 4. Interação
- Clique em marcador: abre popup com preview
- Clique no popup: abre painel de detalhes
- Ver histórico: timeline com todas análises
- Auto-refresh a cada 2 horas
- Reset após 5 minutos de inatividade

## 🎨 Design System

### Cores
- **Primary**: `#2980b9` - Azul IDEMA
- **Success**: `#28a745` - Verde (própria)
- **Danger**: `#dc3545` - Vermelho (imprópria)
- **Warning**: `#ffc107` - Amarelo (sem dados)

### Tipografia
- **Font**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Sizes**: 0.9rem a 2.2rem (responsivo)

### Componentes
- Cards com shadow e border-radius
- Botões com hover e active states
- Panels deslizantes para detalhes
- Badges e status indicators
- Timeline para histórico

## 🔧 Configuração

### Constantes (src/types/constants.ts)

```typescript
// Localização do totem
export const TOTEM_LAT = -5.63518;
export const TOTEM_LON = -35.4202;

// API IDEMA
export const API_BASE_URL = 'https://app.idema.rn.gov.br/balneabilidade';

// Municípios monitorados
export const ALLOWED_MUNICIPALITIES = [
  'Natal',
  'Parnamirim',
  'Extremoz',
  'Ceará-Mirim'
];

// Cache (1 hora)
export const CACHE_VALIDITY_MS = 60 * 60 * 1000;

// Kiosk mode
export const AUTO_REFRESH_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2h
export const INACTIVITY_TIMEOUT_MS = 5 * 60 * 1000; // 5min
```

## 📊 API

### Endpoint
```
GET https://app.idema.rn.gov.br/balneabilidade/{dataInicial}/{dataFinal}
```

### Formato de Resposta
```typescript
{
  balneario: string;
  localizacao: string;
  municipio: string;
  municipio_cod_ibge: string;
  ponto_nome: string;
  latitude: string;
  longitude: string;
  analises: [
    {
      data: string; // YYYY-MM-DD
      condicao: 'PRÓPRIA' | 'IMPRÓPRIA';
      coliformes_fecais?: string;
      escherichia_coli?: string;
    }
  ]
}
```

## 🚀 Deployment

### Build para Produção
```bash
npm run build
```
Gera pasta `dist/` com assets otimizados.

### Variáveis de Ambiente
Criar `.env` se necessário:
```env
VITE_API_BASE_URL=https://app.idema.rn.gov.br/balneabilidade
```

### Hospedagem Recomendada
- **Vercel**: Deploy automático via Git
- **Netlify**: CI/CD integrado
- **GitHub Pages**: Hosting estático gratuito

## 🧪 Desenvolvimento

### Estrutura de Branch
- `main`: Produção estável
- `develop`: Desenvolvimento ativo
- `feature/*`: Novas funcionalidades

### Convenções de Código
- **Componentes**: PascalCase (BeachDetail.tsx)
- **Hooks**: camelCase com prefixo "use" (useBeachData.ts)
- **Utilitários**: camelCase (calculateDistance)
- **Constantes**: UPPER_SNAKE_CASE

### Boas Práticas
- Componentes pequenos e focados
- Hooks customizados para lógica reutilizável
- TypeScript strict mode
- Styled-components para isolamento de estilos
- Comentários em funções complexas

## 📝 Licença

Projeto desenvolvido para IDEMA - Instituto de Desenvolvimento Sustentável e Meio Ambiente do Rio Grande do Norte.

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

IDEMA RN - Instituto de Desenvolvimento Sustentável e Meio Ambiente
- Website: https://www.idema.rn.gov.br
- API: https://app.idema.rn.gov.br/balneabilidade

---

**Desenvolvido com ❤️ para as praias do Rio Grande do Norte**
# Balneia-Natal
