# [Nome do Projeto] - Secure API Template 🛡️

> Uma implementação de referência para APIs Node.js (Fastify) focada em Segurança por Design e mitigação proativa das vulnerabilidades OWASP Top 10.

## 🎯 Objetivo de Engenharia

Ao contrário de boilerplates focados apenas em velocidade de desenvolvimento, este projeto foi arquitetado com **Segurança em Profundidade (Defense in Depth)**. O objetivo é demonstrar como decisões arquiteturais no nível do código podem prevenir as falhas de segurança mais críticas da web moderna, sem sacrificar a performance do Fastify.

## 🛡️ Arquitetura de Segurança (AppSec)

Este projeto implementa contramedidas diretas para as principais vulnerabilidades listadas pela OWASP (Open Web Application Security Project):

### 1. Prevenção contra Injeção (A03:2021)
- **Schema Validation Strict:** Utilização do **Zod** para validação estrita de todos os inputs (body, params, query). Dados não sanitizados são rejeitados na camada de transporte, antes de atingir a lógica de negócio.
- **ORM Seguro:** Uso do **[Drizzle/Prisma]** com *Parameterized Queries* nativas, eliminando o risco de SQL Injection.

### 2. Controle de Acesso e Autenticação (A01:2021)
- **JWT Stateless:** Autenticação via JSON Web Tokens com tempo de expiração curto.
- **Role-Based Access Control (RBAC):** Middleware de autorização que verifica permissões *antes* da execução do controller.

### 3. Hardening e Configuração (A05:2021)
- **HTTP Headers:** Implementação do **@fastify/helmet** para definir headers de segurança (HSTS, X-Content-Type-Options, etc.) e remover assinaturas do framework (`X-Powered-By`).
- **Rate Limiting:** Proteção contra ataques de força bruta e DoS utilizando **@fastify/rate-limit** (configurado para X requisições/minuto por IP).

### 4. Monitoramento e Logs (A09:2021)
- **Logs Estruturados:** Uso de [Pino/Winston] para logs em formato JSON, facilitando ingestão por ferramentas de SIEM/Datadog, sem vazar Stack Traces em produção.

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Fastify (pela baixa sobrecarga e segurança)
- **Validação:** Zod
- **Database/ORM:** [PostgreSQL] + [Drizzle ORM]
- **Segurança:** Helmet, Rate-Limit, JWT

## 📦 Como Rodar
...