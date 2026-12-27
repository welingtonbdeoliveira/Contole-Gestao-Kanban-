# Arquitetura
Monorepo pnpm: apps/web (React/Vite), apps/api (Fastify), packages/domain (regras puras), packages/shared (contratos Zod), packages/ui (componentes). O workspace contém apps/api e apps/web. As outras pastas são planejadas. API REST /api/v1, erros tipados, paginação, validação server-side. Serviços de aplicação orquestram transações via repositories Prisma; domínio não importa ORM. Importações em staging, jobs idempotentes e snapshots versionados. Autenticação e hospedagem a decidir; não implementar credenciais padrão.
```mermaid
flowchart LR
 Web --> API --> Services --> Domain
 Services --> Repositories --> SQLite
 Repositories -. migração .-> PostgreSQL
```
Ver ADR-001 em decisions. Separar logs técnicos de auditoria, minimizar dados e validar autorização por tenant/empresa/centro.
