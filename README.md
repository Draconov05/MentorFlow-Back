# 🚀 Mentor Flow

Bem-vindo ao **Mentor Flow**! Uma aplicação backend robusta desenvolvida para gerenciar fluxos de mentoria, facilitando o cadastro, o acompanhamento e a categorização de usuários (como mentores e mentorados).

## 💡 A Ideia

O objetivo principal do **Mentor Flow** é fornecer uma API sólida para o gerenciamento de usuários dentro de um ecossistema de mentorias. A plataforma permite:
- Cadastro detalhado de usuários com informações sensíveis (CPF, Telefone, Email).
- Autenticação e segurança (gerenciamento de `passwordHash`).
- Categorização de usuários através de `tags` (ex: "Desenvolvimento de Carreira", "Programação", "Marketing"), permitindo filtros eficientes para encontrar o mentor ou mentorado ideal.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando as ferramentas mais modernas do ecossistema JavaScript/TypeScript:

- **Node.js**: Ambiente de execução.
- **NestJS**: Framework Node.js progressivo para construção de aplicações backend eficientes, confiáveis e escaláveis.
- **TypeScript**: Tipagem estática e segurança no desenvolvimento.
- **MongoDB**: Banco de dados NoSQL focado em documentos.
- **Mongoose**: Modelagem de objetos do MongoDB para Node.js (utilizado através do `@nestjs/mongoose`).

## 📂 Estrutura do Projeto

O projeto segue a arquitetura modular padrão do **NestJS**. Um exemplo prático dessa estrutura pode ser visto no módulo de Usuários (`Users`):

```text
src/
 ├── users/                   # Módulo responsável pelos usuários
 │    ├── entities/           # Classes/Schemas que mapeiam as coleções do banco de dados
 │    │    ├── user.entity.ts # Definição da estrutura do Usuário (Nome, CPF, Tags, etc)
 │    │    └── index.ts       # Exportações unificadas das entidades
 │    ├── dto/                # Objetos de Transferência de Dados (Validação de entrada)
 │    ├── users.controller.ts # Controladores (Endpoints das rotas /users)
 │    ├── users.service.ts    # Regras de negócio e lógica de banco de dados
 │    └── users.module.ts     # Configuração e injeção de dependências do módulo
 ├── app.module.ts            # Módulo principal da aplicação
 └── main.ts                  # Arquivo de inicialização do servidor
```

### 👤 Entidade: Usuário (`User`)
Os usuários são o coração da plataforma. Os dados armazenados incluem:
- **name**: Nome completo.
- **email**: E-mail para contato e login (único).
- **passwordHash**: Senha criptografada para segurança no login.
- **cpf**: Documento de identificação (único).
- **telefone**: Número de contato (opcional).
- **tags**: Um array de strings utilizado para segmentar áreas de especialidade ou interesse.

## 🚀 Como Começar

Siga as instruções abaixo para rodar o projeto localmente.

### Pré-requisitos

- Node.js (v16 ou superior)
- MongoDB rodando localmente ou URL de um cluster no MongoDB Atlas.

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/mentor-flow.git
```

2. Entre no diretório do projeto:
```bash
cd mentor-flow
```

3. Instale as dependências:
```bash
npm install
```

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto com base no arquivo `.env.example` (se houver) e preencha as configurações do seu banco de dados:
```env
MONGODB_URI=mongodb://localhost:27017/mentor-flow
PORT=3000
```

### Rodando a Aplicação

```bash
# desenvolvimento
npm run start

# modo de observação (watch mode)
npm run start:dev

# modo de produção
npm run start:prod
```