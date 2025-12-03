# Secure Fastify API - AppSec Template 🛡️

> A reference implementation for Node.js APIs focused on **Security by Design**, Performance, and proactive mitigation of **OWASP Top 10** vulnerabilities.

![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat&logo=node.js)
![Fastify](https://img.shields.io/badge/Fastify-Secure-white?style=flat&logo=fastify)
![OWASP](https://img.shields.io/badge/OWASP-Top%2010-red?style=flat)
![Drizzle](https://img.shields.io/badge/ORM-Drizzle-yellow?style=flat)

## 🎯 Engineering Goal

Unlike boilerplates focused solely on development speed, this project was architected with **Defense in Depth**. The goal is to demonstrate how architectural decisions at the code level can prevent the most critical security flaws of the modern web, without sacrificing Fastify's performance.

## 🛡️ Security Architecture (AppSec)

This project implements direct countermeasures for the main vulnerabilities listed by OWASP (Open Web Application Security Project):

### 1. Hardened Authentication (A01: Broken Access Control)
- **HttpOnly Cookies:** JWT tokens are not stored in LocalStorage. They are sent via `HttpOnly`, `Secure` (in prod), and `SameSite=Strict` cookies. This eliminates **XSS** (Cross-Site Scripting) attack vectors targeting token theft.
- **Fail Closed Mechanism:** Authentication decorators designed to fail securely. If the token is invalid or missing, the request is halted immediately at the middleware layer.

### 2. Injection Prevention (A03: Injection)
- **Schema Validation Strict:** Using **Zod** for strict validation of all inputs. Unsanitized data is rejected at the transport layer (`400 Bad Request`), protecting business logic.
- **Type-Safe ORM:** Using **Drizzle** ORM, ensuring native parameterized queries and strong static typing, mitigating SQL Injection.

### 3. Hardening & Configuration (A05: Security Misconfiguration)
- **Secure Headers:** Implementation of **@fastify/helmet** to enforce HTTPS (HSTS), prevent MIME-type sniffing, and remove framework signatures (`X-Powered-By`).
- **DoS Protection:** Rate Limiting configured via **@fastify/rate-limit** to protect critical routes (like login) against brute-force and Denial of Service attacks.

### 4. Monitoring & Logs (A09: Security Logging)
- **No-Leak Logs:** Using **Pino** (Fastify's native logger) configured to not leak *Stack Traces* or sensitive information in production environments.

---

## 🚀 Tech Stack

- **Runtime:** Node.js (TypeScript)
- **Framework:** Fastify
- **Database:** PostgreSQL 18 (Alpine) via Docker
- **ORM:** Drizzle ORM
- **Validation:** Zod + fastify-type-provider-zod
- **Security:** Helmet, Rate-Limit, JWT, Cookies

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose

### 1. Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/leonardopolicarpo/fastify-secure-api-showcase.git
cd fastify-secure-api-showcase
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:

```bash
NODE_ENV=development
PORT=3333
DATABASE_URL="postgresql://user:password@localhost:5440/api_db"
JWT_SECRET="super-secret-key-change-me"
CORS_ORIGIN="http://localhost:5173"
```

### 3. Database Setup
Spin up the PostgreSQL container and push the migrations (Drizzle) to create the tables:

```bash
docker compose up -d
npx drizzle-kit push
```

### 4. Run
Start the server:

```bash
npm run dev
```

The API will be available at `http://localhost:3333`.

## 🧪 Testing Security

To verify the implemented protections, you can inspect response headers on any public route (e.g., `/health`) or attempt to force unauthorized access.

### 1. Verifying Hardening (Headers)
Make a request and observe the security headers returned by **Helmet** and the **Rate Limit** counter:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
```

### 2. Verifying Authentication (Fail Closed)
Try to access a protected route (e.g., `/protected`) without the `accessToken` cookie. The API must reject the connection immediately, without executing the controller:

```json
// HTTP/1.1 401 Unauthorized
{
  "message": "Não autorizado: Token inválido ou não fornecido.",
  "code": "UNAUTHORIZED"
}
```

*Developed as a Secure Coding Practices case study.*

---

## 👤 Author

**Leonardo Policarpo**

Software Engineer focused on Node.js and Application Security. Get in touch:
Entre em contato: [LinkedIn](https://www.linkedin.com/in/leonardodumont/)