# GestãoFlow | NWTech

**Gestão administrativa integrada — uma informação, múltiplas rotinas.**

![Status](https://img.shields.io/badge/status-planejamento-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-stack-3178C6) ![SQLite](https://img.shields.io/badge/database-SQLite-003B57)

## Objetivo
Centralizar colaboradores, vínculos, benefícios, competências, conferências e rateios por centro de custo. O Kanban coordena o trabalho; não substitui as validações financeiras.

**Meta:** MVP demonstrável em 15/01/2027, condicionado à homologação. Ainda não há aplicação executável.

## Stack
React, TypeScript, Vite, Tailwind CSS, Node.js, Fastify, Prisma, SQLite inicialmente e PostgreSQL futuramente; Zod, pnpm, Vitest e Playwright. Sem Docker ou Supabase obrigatório.

## Arquitetura funcional · do cadastro ao fechamento

> **Cadastre uma vez. Automatize as rotinas. Confira os resultados.**

O diagrama representa a visão funcional proposta, incluindo módulos de evolução posterior ao MVP.

```mermaid
flowchart TD
 subgraph S1["01 · BASE CENTRALIZADA"]
 direction TB
 EMP["Empresas empregadoras"] --> CAD["Cadastro único de colaboradores"]
 CC["Postos e centros de custo"] --> CAD
 CAD --> V["Vínculos · lotações · benefícios"]
 end
 V --> MOTOR["02 · MOTOR DE REGRAS E AUTOMAÇÕES<br/>Elegibilidade · vigências · competência"]
 PAR["Central de parâmetros<br/>Preços · tarifas · critérios"] --> MOTOR
 subgraph S3["03 · ROTINAS ADMINISTRATIVAS"]
 direction LR
 F["Folha e<br/>ocorrências"]
 B["VT · saúde<br/>odontológico"]
 S["Seguro de vida<br/>exames"]
 C["Férias · contribuições<br/>guias e adiantamentos"]
 end
 MOTOR --> F & B & S & C
 F & B & S & C --> R["04 · MOTOR DE RATEIO<br/>Direto · percentual · efetivo · igualitário"]
 R --> U["Consolidação por empresa<br/>e centro de custo"]
 U --> K["05 · KANBAN DE CONFERÊNCIA"]
 DOC["Importações e cobranças<br/>documentos oficiais"] --> K
 K --> D{"Divergências?"}
 D -->|Sim| REV["Revisão e correção"]
 REV --> MOTOR
 D -->|Não| A["Aprovação autorizada"]
 A --> FE["06 · FECHAMENTO POR COMPETÊNCIA"]
 FE --> REL["Relatórios · exportações<br/>indicadores e histórico"]
 classDef base fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e,stroke-width:2px
 classDef core fill:#10243d,stroke:#38bdf8,color:#ffffff,stroke-width:2px
 classDef module fill:#eef2ff,stroke:#6366f1,color:#312e81
 classDef finance fill:#ccfbf1,stroke:#0d9488,color:#134e4a,stroke-width:2px
 classDef review fill:#fef3c7,stroke:#d97706,color:#78350f
 classDef issue fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
 classDef done fill:#14532d,stroke:#22c55e,color:#ffffff,stroke-width:2px
 class EMP,CC,CAD,V,PAR,DOC base
 class MOTOR core
 class F,B,S,C module
 class R,U finance
 class K,D,A review
 class REV issue
 class FE,REL done
```

### Exemplo de automação · admissão de colaborador

```mermaid
flowchart TD
 N["Novo colaborador"] --> L["Vínculo e centro de custo"]
 L --> E["Avaliar benefícios e vigências"]
 E --> S["Seguro de vida<br/>Inclusão obrigatória relatada"]
 E --> B{"Benefícios opcionais<br/>habilitados?"}
 B -->|Sim| P["VT · saúde · odontológico"]
 B -->|Não| X["Sem benefício opcional"]
 S & P --> C["Gerar valores esperados<br/>com parâmetros vigentes"]
 C --> R["Ratear para centro de custo"]
 R --> K["Conferir cobrança e aprovar"]
 classDef start fill:#10243d,stroke:#38bdf8,color:#fff
 classDef auto fill:#ccfbf1,stroke:#0d9488,color:#134e4a
 classDef choice fill:#fef3c7,stroke:#d97706,color:#78350f
 class N,L start
 class E,S,P,C,R,K auto
 class B,X choice
```

Valores, cortes e exceções dependem de homologação. Alterações de preço devem preservar competências já fechadas.

### Kanban operacional

```mermaid
flowchart LR
 P["Aguardando<br/>dados"] --> C["Conferência"]
 C --> D["Divergência"]
 D --> C
 C --> A["Aprovação"]
 A --> V["Aprovado"]
 V --> F["Fechado"]
 classDef pending fill:#e2e8f0,stroke:#64748b,color:#1e293b
 classDef check fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
 classDef error fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
 classDef approval fill:#fef3c7,stroke:#d97706,color:#78350f
 classDef success fill:#dcfce7,stroke:#16a34a,color:#14532d
 class P pending
 class C check
 class D error
 class A approval
 class V,F success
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
