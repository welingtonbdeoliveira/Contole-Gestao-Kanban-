# GestãoFlow | NWTech

**Gestão administrativa integrada — uma informação, múltiplas rotinas.**

![Status](https://img.shields.io/badge/status-planejamento-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-stack-3178C6) ![SQLite](https://img.shields.io/badge/database-SQLite-003B57)

## Objetivo
Centralizar colaboradores, vínculos, benefícios, competências, conferências e rateios por centro de custo. O Kanban coordena o trabalho; não substitui as validações financeiras.

**Meta:** MVP demonstrável em 15/01/2027, condicionado à homologação. Ainda não há aplicação executável.

## Stack
React, TypeScript, Vite, Tailwind CSS, Node.js, Fastify, Prisma, SQLite inicialmente e PostgreSQL futuramente; Zod, pnpm, Vitest e Playwright. Sem Docker ou Supabase obrigatório.

## Fluxo
```mermaid
flowchart TD
 A[Cadastro e lotação] --> B[Benefícios e parâmetros vigentes]
 B --> C[Competência e importações]
 C --> D[Cálculo esperado]
 D --> E[Rateio]
 E --> F[Conferência Kanban]
 F --> G{Divergências?}
 G -->|Sim| H[Revisão]
 H --> D
 G -->|Não| I[Aprovação]
 I --> J[Fechamento e relatórios]
```

## Documentação
- [Produto e escopo](docs/PRODUCT.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Regras de negócio](docs/BUSINESS_RULES.md)
- [Modelo de dados](docs/DATABASE.md)
- [Backlog](docs/BACKLOG.md) e [cronograma](ROADMAP.md)
- [Validação](docs/VALIDATION.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Desenvolvimento](docs/DEVELOPMENT.md)
- [Onboarding](docs/ONBOARDING.md)
- [Status](docs/PROJECT_STATUS.md)
- [Instruções para agentes](AGENTS.md)
- [Segurança](SECURITY.md)

## Confidencialidade
Repositório público: somente documentação sanitizada e dados sintéticos. Fontes reais e regras comerciais específicas permanecem em ambiente privado. Não publicar planilhas, dados pessoais ou segredos.

## Começar
Clone o repositório, leia AGENTS.md e docs/ONBOARDING.md. A primeira tarefa é GF-000; os comandos de instalação e execução serão habilitados após o bootstrap.
