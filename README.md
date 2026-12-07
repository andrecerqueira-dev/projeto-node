# Projeto Node.js — API de Cadastro de Usuários

API REST desenvolvida para gerenciamento de usuários, utilizando Node.js, Express, Prisma ORM e MongoDB.

O projeto permite realizar operações de cadastro, consulta, atualização e exclusão de usuários (CRUD).

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- Prisma ORM
- MongoDB
- JavaScript
- Git e GitHub

## ⚙️ Funcionalidades

- Cadastro de usuários.
- Listagem de usuários.
- Atualização de informações.
- Exclusão de usuários.
- Integração com banco de dados MongoDB.

## 📂 Estrutura do projeto

```text
Projeto-Node/
├── prisma/
│   └── schema.prisma
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## 🔗 Rotas da API

| Método | Rota | Funcionalidade |
|---|---|---|
| GET | `/usuarios` | Listar usuários |
| POST | `/usuarios` | Cadastrar usuário |
| PUT | `/usuarios/:id` | Atualizar usuário |
| DELETE | `/usuarios/:id` | Excluir usuário |

## 💻 Como executar o projeto

**1. Clone o repositório**

```bash
git clone https://github.com/andrecerqueira-dev/projeto-node.git
```

**2. Entre na pasta**

```bash
cd projeto-node
```

**3. Instale as dependências**

```bash
npm install
```

**4. Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto e configure a conexão com seu MongoDB:

```env
DATABASE_URL="SUA_STRING_DE_CONEXAO_MONGODB"
```

**5. Gere o Prisma Client**

```bash
npx prisma generate
```

**6. Inicie o servidor**

```bash
npm run dev
```

O servidor será iniciado na porta 3000.

## 🗄️ Banco de dados

O projeto utiliza MongoDB como banco de dados e Prisma ORM para facilitar a comunicação e manipulação dos dados.

## 👨‍💻 Desenvolvedor

**André Cerqueira**

Desenvolvedor Front-End em formação, aprofundando conhecimentos em desenvolvimento Back-End e integração de aplicações.

[GitHub](https://github.com/andrecerqueira-dev)
