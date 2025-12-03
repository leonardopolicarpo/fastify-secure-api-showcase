# Secure Fastify API - AppSec Template 🛡️

> Uma implementação de referência para APIs Node.js focada em **Segurança por Design**, Performance e mitigação proativa das vulnerabilidades **OWASP Top 10**.

![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat&logo=node.js)
![Fastify](https://img.shields.io/badge/Fastify-Secure-white?style=flat&logo=fastify)
![OWASP](https://img.shields.io/badge/OWASP-Top%2010-red?style=flat)
![Drizzle](https://img.shields.io/badge/ORM-Drizzle-yellow?style=flat)

## 🎯 Objetivo de Engenharia

Ao contrário de boilerplates focados apenas em velocidade de desenvolvimento, este projeto foi arquitetado com **Segurança em Profundidade (Defense in Depth)**. O objetivo é demonstrar como decisões arquiteturais no nível do código podem prevenir as falhas de segurança mais críticas da web moderna, sem sacrificar a performance do Fastify.

## 🛡️ Arquitetura de Segurança (AppSec)

Este projeto implementa contramedidas diretas para as principais vulnerabilidades listadas pela OWASP (Open Web Application Security Project):

### 1. Autenticação Blindada (A01: Broken Access Control)
- **HttpOnly Cookies:** Tokens JWT não são armazenados em LocalStorage. Eles são enviados via cookies `HttpOnly`, `Secure` (em prod) e `SameSite=Strict`. Isso elimina vetores de ataque **XSS** (Cross-Site Scripting) visando roubo de tokens.
- **Fail Closed Mechanism:** Decorators de autenticação desenhados para falhar de forma segura. Se o token for inválido ou ausente, a requisição é interrompida imediatamente na camada de middleware.

### 2. Prevenção contra Injeção (A03: Injection)
- **Schema Validation Strict:** Utilização do **Zod** para validação estrita de todos os inputs. Dados não sanitizados são rejeitados na camada de transporte (`400 Bad Request`), protegendo a lógica de negócio.
- **Type-Safe ORM:** Uso do **Drizzle ORM**, garantindo queries parametrizadas nativas e tipagem estática forte, mitigando SQL Injection.

### 3. Hardening e Configuração (A05: Security Misconfiguration)
- **Secure Headers:** Implementação do **@fastify/helmet** para forçar HTTPS (HSTS), prevenir Sniffing de MIME-types e remover assinaturas do framework (`X-Powered-By`).
- **DoS Protection:** Rate Limiting configurado via **@fastify/rate-limit** para proteger rotas críticas (como login) contra ataques de força bruta e negação de serviço.

### 4. Monitoramento e Logs (A09: Security Logging)
- **No-Leak Logs:** Uso do **Pino** (logger nativo do Fastify) configurado para não vazar *Stack Traces* ou informações sensíveis em ambiente de produção.

---

## 🚀 Tech Stack

- **Runtime:** Node.js (TypeScript)
- **Framework:** Fastify
- **Database:** PostgreSQL 18 (Alpine) via Docker
- **ORM:** Drizzle ORM
- **Validação:** Zod + fastify-type-provider-zod
- **Segurança:** Helmet, Rate-Limit, JWT, Cookies

---

## 📦 Como Rodar

### Pré-requisitos
- Node.js 18+
- Docker & Docker Compose

### 1. Instalação
Clone o repositório e instale as dependências:

```bash
git clone [https://github.com/leonardopolicarpo/fastify-secure-api-showcase.git](https://github.com/leonardopolicarpo/fastify-secure-api-showcase.git)
cd fastify-secure-api-showcase
npm install
```

### 2. Configuração de Ambiente
Crie o arquivo .env na raiz do projeto:

```bash
NODE_ENV=development
PORT=3333
DATABASE_URL="postgresql://user:password@localhost:5440/api_db"
JWT_SECRET="super-secret-key-change-me"
CORS_ORIGIN="http://localhost:5173"
```

### 3. Banco de Dados
Suba o container do PostgreSQL e aplique as migrations (Drizzle) para criar as tabelas:

```bash
docker compose up -d
npx drizzle-kit push
```

### 4. Executar
Inicie o servidor:

```bash
npm run dev
```

A API estará disponível em `http://localhost:3333`.

## 🧪 Testando a Segurança

Para verificar as proteções implementadas, você pode inspecionar os headers de resposta em qualquer rota pública (ex: `/health`) ou tentar forçar um acesso não autorizado.

### 1. Verificando Hardening (Headers)
Faça uma requisição e observe os headers de segurança retornados pelo **Helmet** e o contador do **Rate Limit**:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
```

### 2. Verificando Autenticação (Fail Closed)
Tente acessar uma rota protegida (ex: `/protected`) sem o cookie `accessToken`. A API deve rejeitar a conexão imediatamente, sem executar o controller:

```json
// HTTP/1.1 401 Unauthorized
{
  "message": "Não autorizado: Token inválido ou não fornecido.",
  "code": "UNAUTHORIZED"
}
```

*Desenvolvido como caso de estudo de Secure Coding Practices.*

---

## 👤 Autor

**Leonardo Policarpo**

Engenheiro de Software focado em Node.js e Application Security.
Entre em contato: [LinkedIn](https://www.linkedin.com/in/leonardodumont/)