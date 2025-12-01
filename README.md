# SneakerMarket

Marketplace de tênis inspirado no StockX, com recursos de histórico de preços e alertas por email.

## 🚀 Funcionalidades

- **Catálogo de Produtos**: Navegue por diversos sneakers com fotos, preços e detalhes
- **Autenticação**: Sistema completo de registro, login e recuperação de senha
- **Histórico de Preços**: Visualize gráficos com o histórico de preços dos últimos 30 dias
- **Alertas de Preço**: Configure alertas para ser notificado quando um produto atingir o preço desejado
- **Carrinho de Compras**: Adicione produtos e finalize pedidos
- **Notificações por Email**: Receba confirmações de pedidos (simuladas no console)

## 🛠️ Tecnologias

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Toastify
- Recharts (gráficos)

### Backend
- Node.js
- Express
- JSON Database (armazenamento em arquivo)
- JWT (autenticação)
- bcryptjs (criptografia de senhas)

## 📦 Instalação

O projeto já está configurado e rodando! Caso precise reinstalar as dependências:

### Backend
```bash
cd server
npm install
```

### Frontend  
```bash
cd client
pnpm install
```

## 🎮 Como Rodar

O projeto está configurado para rodar automaticamente através do workflow. Para rodar manualmente:

### Opção 1: Rodar tudo junto (recomendado)
```bash
npm run dev
```

### Opção 2: Rodar separadamente

**Backend (porta 3000):**
```bash
npm run server
```

**Frontend (porta 5000):**
```bash
npm run client
```

## 🌐 Acesso

- **Frontend**: http://localhost:5000
- **API Backend**: http://localhost:3000

## 📱 Páginas Disponíveis

1. **Home** (`/`) - Lista de produtos
2. **Login** (`/login`) - Autenticação de usuário
3. **Cadastro** (`/register`) - Registro de nova conta
4. **Esqueci a Senha** (`/forgot-password`) - Recuperação de senha
5. **Detalhes do Produto** (`/product/:id`) - Informações completas e criação de alertas
6. **Histórico de Preços** (`/price-history/:id`) - Gráfico de preços
7. **Checkout** (`/checkout/:id`) - Finalização de compra
8. **Alertas** (`/alerts`) - Gerenciamento de alertas de preço

## 🔐 API Endpoints

### Autenticação
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Fazer login
- `POST /api/auth/forgot-password` - Recuperar senha

### Produtos
- `GET /api/products` - Listar produtos
- `GET /api/products/:id` - Detalhes do produto
- `GET /api/products/:id/price-history` - Histórico de preços

### Alertas (requer autenticação)
- `GET /api/alerts` - Listar alertas do usuário
- `POST /api/alerts` - Criar novo alerta
- `DELETE /api/alerts/:id` - Remover alerta
- `PATCH /api/alerts/:id/toggle` - Ativar/desativar alerta

### Pedidos (requer autenticação)
- `GET /api/orders` - Listar pedidos do usuário
- `POST /api/orders` - Criar novo pedido
- `GET /api/orders/:id` - Detalhes do pedido

### Emails
- `POST /api/emails/send-alert` - Enviar alerta de preço (console)
- `POST /api/emails/send-order-confirmation` - Confirmar pedido (console)

## 💾 Banco de Dados

O projeto utiliza um banco de dados JSON simples (`server/db.json`) que armazena:

- **users**: Usuários cadastrados
- **products**: Catálogo de produtos (6 sneakers pré-cadastrados)
- **priceHistory**: Histórico de preços (30 dias para cada produto)
- **alerts**: Alertas de preço configurados pelos usuários
- **orders**: Pedidos realizados

## 🎨 Estrutura do Projeto

```
.
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── context/       # Context API (Auth, Cart)
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── App.jsx        # Componente principal
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   └── vite.config.js     # Configuração Vite
│
├── server/                # Backend Node.js
│   ├── routes/           # Rotas da API
│   │   ├── auth.js       # Autenticação
│   │   ├── products.js   # Produtos
│   │   ├── alerts.js     # Alertas
│   │   ├── orders.js     # Pedidos
│   │   └── emails.js     # Emails
│   ├── database.js       # Configuração do banco
│   ├── db.json          # Banco de dados JSON
│   └── index.js         # Servidor Express
│
├── start.js             # Script para rodar ambos
├── package.json         # Dependências do projeto
└── README.md           # Este arquivo
```

## 🔒 Segurança

- Senhas são criptografadas com bcrypt
- Autenticação via JWT (JSON Web Tokens)
- Rotas protegidas requerem token válido
- Validação de dados nas requisições

## 📧 Notificações

As notificações por email são simuladas e aparecem no console do servidor. Em produção, você pode integrar serviços como:
- SendGrid
- Mailgun
- Amazon SES
- Nodemailer com SMTP

## 📝 Notas

- O histórico de preços é gerado automaticamente com dados simulados dos últimos 30 dias
- Os emails de recuperação de senha e confirmação de pedido são mostrados no console do servidor
- O banco de dados é persistido em arquivo JSON para simplicidade

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido como uma aplicação full-stack completa, demonstrando:
- Integração frontend-backend
- Autenticação e autorização
- Gerenciamento de estado com Context API
- Visualização de dados com gráficos
- Sistema de notificações
- CRUD completo
