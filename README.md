# Frontend - Loja Online

## Descrição

Interface React para o sistema de compras online. Implementa catálogo de produtos, carrinho de compras, sistema de login e finalização de compras.

## Tecnologias

- **React 18**: Biblioteca para interfaces
- **Vite**: Build tool e servidor de desenvolvimento
- **Tailwind CSS**: Framework de estilos utilitários
- **shadcn/ui**: Componentes de interface pré-construídos
- **Lucide React**: Biblioteca de ícones
- **pnpm**: Gerenciador de pacotes

## Estrutura

```
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   ├── Header.jsx       # Cabeçalho da aplicação
│   ├── ProductCard.jsx  # Card de produto
│   ├── Cart.jsx         # Carrinho de compras
│   └── LoginModal.jsx   # Modal de login
├── App.jsx              # Componente principal
├── App.css              # Estilos globais
└── main.jsx             # Ponto de entrada
```

## Componentes

### App.jsx
Componente principal que gerencia:
- Estado dos produtos e carrinho
- Comunicação com a API
- Filtros e busca
- Modais de login e carrinho

### Header.jsx
Cabeçalho com:
- Logo da loja
- Botão de login
- Carrinho com contador de itens

### ProductCard.jsx
Card de produto exibindo:
- Imagem do produto
- Título e descrição
- Categoria (badge)
- Preço formatado em R$
- Botão "Adicionar ao Carrinho"

### Cart.jsx
Carrinho lateral com:
- Lista de produtos adicionados
- Controles de quantidade (+/-)
- Remoção de itens
- Cálculo de total
- Botão "Finalizar Compra"

### LoginModal.jsx
Modal de autenticação com:
- Formulário de login
- Alternância para registro
- Validação de campos
- Integração com API

## Funcionalidades

### Catálogo de Produtos
- Exibição em grid responsivo
- Filtro por categoria
- Busca por título/descrição
- Carregamento dinâmico da API

### Carrinho de Compras
- Adição de produtos
- Atualização de quantidades
- Remoção de itens
- Cálculo automático de totais
- Persistência durante a sessão

### Sistema de Login
- Formulário de login/registro
- Validação de campos obrigatórios
- Integração com API de usuários
- Estado de autenticação

### Finalização de Compras
- Verificação de login
- Envio para API de compras
- Limpeza do carrinho
- Feedback visual

## Configuração

### Instalação

```bash
npm install --legacy-peer-deps
```

### Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Integração com API

### Configuração
```javascript
const API_BASE_URL = 'http://localhost:5000/api'
```

### Endpoints Utilizados

#### Produtos
```javascript
// Buscar produtos
fetch(`${API_BASE_URL}/produtos`)

// Buscar categorias
fetch(`${API_BASE_URL}/categorias`)
```

#### Usuários
```javascript
// Criar/Login usuário
fetch(`${API_BASE_URL}/users`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, email })
})
```

#### Compras
```javascript
// Finalizar compra
fetch(`${API_BASE_URL}/compras`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ user_id, produto_id, quantidade })
})
```

## Estilos

### Tailwind CSS
Configurado com tema personalizado:
- Paleta de cores consistente
- Responsividade mobile-first
- Componentes utilitários

### shadcn/ui
Componentes pré-estilizados:
- Button
- Card
- Input
- Label
- Badge
- Select

## Estados da Aplicação

### Estado Principal (App.jsx)
```javascript
const [produtos, setProdutos] = useState([])
const [filteredProdutos, setFilteredProdutos] = useState([])
const [categorias, setCategorias] = useState([])
const [cartItems, setCartItems] = useState([])
const [currentUser, setCurrentUser] = useState(null)
const [loading, setLoading] = useState(true)
```

### Filtros
```javascript
const [selectedCategoria, setSelectedCategoria] = useState('all')
const [searchTerm, setSearchTerm] = useState('')
```

### Modais
```javascript
const [isCartVisible, setIsCartVisible] = useState(false)
const [isLoginVisible, setIsLoginVisible] = useState(false)
```

## Responsividade

O layout é totalmente responsivo com breakpoints:
- **Mobile**: 1 coluna
- **Tablet**: 2 colunas
- **Desktop**: 3-4 colunas

## Tratamento de Erros

### Loading States
- Indicador de carregamento inicial
- Estados de loading para operações

### Error Handling
- Try/catch em todas as requisições
- Fallback para erros de rede
- Mensagens de erro amigáveis

## Docker

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install
COPY . .
RUN pnpm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build e Execução
```bash
docker build -t compras-frontend .
docker run -p 80:80 compras-frontend
```

## Performance

### Otimizações Implementadas
- Lazy loading de componentes
- Memoização de cálculos
- Debounce na busca
- Imagens otimizadas

### Bundle Size
- Vite para build otimizado
- Tree shaking automático
- Compressão de assets

## Acessibilidade

### Implementações
- Labels semânticos
- Navegação por teclado
- Contraste adequado
- ARIA attributes

## Testes

### Funcionalidades Testadas
- ✅ Carregamento de produtos
- ✅ Filtros e busca
- ✅ Adição ao carrinho
- ✅ Login de usuário
- ✅ Finalização de compra
- ✅ Responsividade

## Scripts Disponíveis

```json
{
  "dev": "vite --host",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint ."
}
```

## Dependências Principais

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "lucide-react": "^0.468.0",
  "@radix-ui/react-*": "^1.1.2",
  "tailwindcss": "^3.4.17"
}
```

