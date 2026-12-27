<div align="center">

<img src="https://img.shields.io/badge/NWTECH-%E2%80%A2%20PRODUCT%20ENGINEERING-10243D?style=for-the-badge" alt="NWTech" />

# GestãoFlow

### Uma informação. Múltiplas rotinas. Gestão integrada.

Plataforma de gestão administrativa e financeira orientada a automações,<br/>
conferências inteligentes e controle por centro de custo.

![Status](https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-0D9488?style=flat-square)
![MVP](https://img.shields.io/badge/META%20MVP-15%20JAN%202027-2563EB?style=flat-square)
![Database](https://img.shields.io/badge/SQLITE-FIRST-64748B?style=flat-square)

[Visão do produto](#visão-do-produto) · [Fluxogramas](#arquitetura-funcional--do-cadastro-ao-fechamento) · [Stack](#stack-tecnológica) · [Documentação](#central-de-documentação) · [Começar](#comece-por-aqui)

</div>

---

## Equipe · visão rápida

<div align="center">
<table>
<tr>
<td align="center" width="50%"><a href="https://github.com/tiagosantandeo"><img src="https://github.com/tiagosantandeo.png?size=120" width="76" alt="Tiago"/></a><br/><strong>Tiago</strong><br/><a href="https://github.com/tiagosantandeo">@tiagosantandeo</a></td>
<td align="center" width="50%"><a href="https://github.com/welingtonbdeoliveira"><img src="https://github.com/welingtonbdeoliveira.png?size=120" width="76" alt="Welington"/></a><br/><strong>Welington</strong><br/><a href="https://github.com/welingtonbdeoliveira">@welingtonbdeoliveira</a></td>
</tr>
</table>
<a href="https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/graphs/contributors"><img src="docs/assets/contribution-overview.svg" width="720" alt="Tiago 20%, Welington 80% — distribuição histórica por commits"/></a><br/>
<a href="#equipe-de-desenvolvimento">Equipe completa</a> · <a href="https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/graphs/contributors">Estatísticas atualizadas no GitHub</a>
</div>

---

## Visão do produto

O **GestãoFlow** transforma rotinas administrativas dispersas em uma operação integrada. Um cadastro centralizado alimenta benefícios, cálculos e rateios; o Kanban organiza as conferências e aprovações até o fechamento mensal.

<table>
<tr>
<td width="50%">

### 🧩 Centralização
Empresas, colaboradores, vínculos, lotações e centros de custo em uma base única.

</td>
<td width="50%">

### ⚡ Automação
Benefícios, parâmetros com vigência e rotinas recorrentes sem recadastro manual.

</td>
</tr>
<tr>
<td>

### 📊 Inteligência financeira
Rateios configuráveis, conciliação e rastreabilidade dos valores.

</td>
<td>

### 🛡️ Governança
Conferência Kanban, permissões, aprovação e histórico de competências.

</td>
</tr>
</table>

> [!NOTE]
> Projeto em fase de documentação e fundação. A meta é um MVP demonstrável em **15/01/2027**, condicionado à homologação. A [API de diagnóstico local](docs/DEVELOPMENT.md) já pode ser executada. A tela de diagnóstico web está disponível. O Kanban e o banco estão pendentes.

---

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


---

## Stack tecnológica

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)

![Node](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-222222?style=for-the-badge&logo=fastify&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-futuro-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

| Camada | Padrão |
| :--- | :--- |
| Interface | React · Vite · Tailwind CSS |
| API e domínio | Node.js · Fastify · TypeScript · Zod |
| Persistência | Prisma · SQLite inicial · PostgreSQL futuro |
| Qualidade | Vitest · Playwright · GitHub Actions (planejado) |
| Dependências | pnpm |

**SQLite-first, PostgreSQL-ready.** Desenvolvimento local sem servidor de banco, Docker ou Supabase obrigatório. A migração futura exige migrations próprias, transferência e validação dos dados. [Leia a decisão arquitetural →](docs/decisions/ADR-001-database-strategy.md)

## Roadmap do MVP

| Marco | Janela prevista |
| :--- | :--- |
| Fundação e documentação | 26–28 dez |
| Organização, acesso e colaboradores | 29 dez–02 jan |
| Benefícios, competências e rateio | 03–07 jan |
| Conferência e Kanban mínimo | 08–11 jan |
| Exportação, testes e piloto | 12–14 jan |
| Demonstração do MVP | **15 jan 2027** |

[Backlog completo →](docs/BACKLOG.md) · [Roadmap →](ROADMAP.md) · [Status atual →](docs/PROJECT_STATUS.md)

---

## Central de documentação

| Produto & negócio | Engenharia & qualidade |
| :--- | :--- |
| [Visão e escopo](docs/PRODUCT.md) | [Arquitetura](docs/ARCHITECTURE.md) |
| [Regras de negócio](docs/BUSINESS_RULES.md) | [Modelo de dados](docs/DATABASE.md) |
| [Backlog](docs/BACKLOG.md) | [Padrões de desenvolvimento](docs/DEVELOPMENT.md) |
| [Validação e homologação](docs/VALIDATION.md) | [Design system](docs/DESIGN_SYSTEM.md) |
| [Roadmap](ROADMAP.md) | [Segurança](SECURITY.md) |
| [Status do projeto](docs/PROJECT_STATUS.md) | [Contribuição](CONTRIBUTING.md) |

## Desenvolvimento assistido por IA

O repositório é a fonte de contexto compartilhada para o desenvolvimento com Codex.

**[AGENTS.md](AGENTS.md)** — instruções permanentes, critérios de aceite e limites de atuação.

<details>
<summary><strong>Explorar as 9 skills especializadas</strong></summary>

| Skill | Responsabilidade |
| :--- | :--- |
| [Contexto](.agents/skills/gestao-flow-context/SKILL.md) | Planejamento e escopo |
| [Frontend](.agents/skills/frontend-development/SKILL.md) | Interfaces e componentes |
| [Backend](.agents/skills/backend-development/SKILL.md) | APIs e serviços |
| [Database](.agents/skills/database-development/SKILL.md) | Persistência e migrations |
| [Business Rules](.agents/skills/business-rules/SKILL.md) | Regras administrativas |
| [Financial Allocation](.agents/skills/financial-allocation/SKILL.md) | Rateios e precisão |
| [Excel Import](.agents/skills/excel-import/SKILL.md) | Importação e conciliação |
| [Quality Assurance](.agents/skills/quality-assurance/SKILL.md) | Testes e regressões |
| [Security Review](.agents/skills/security-review/SKILL.md) | Segurança e privacidade |

</details>

## Equipe de desenvolvimento

<div align="center">
<table>
<tr>
<td align="center" width="50%">
<a href="https://github.com/tiagosantandeo"><img src="https://github.com/tiagosantandeo.png?size=120" width="100" alt="Tiago"/></a><br/>
<strong>Tiago</strong><br/>
<a href="https://github.com/tiagosantandeo">@tiagosantandeo</a><br/>
<sub>Desenvolvedor</sub><br/>
<a href="https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/commits/main/?author=tiagosantandeo">Histórico individual de commits</a>
</td>
<td align="center" width="50%">
<a href="https://github.com/welingtonbdeoliveira"><img src="https://github.com/welingtonbdeoliveira.png?size=120" width="100" alt="Welington"/></a><br/>
<strong>Welington</strong><br/>
<a href="https://github.com/welingtonbdeoliveira">@welingtonbdeoliveira</a><br/>
<sub>Desenvolvedor</sub><br/>
<a href="https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/commits/main/?author=welingtonbdeoliveira">Histórico individual de commits</a>
</td>
</tr>
</table>

### Contribuições ao repositório

<a href="https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/graphs/contributors"><img src="./docs/assets/contribution-overview.svg" width="720" alt="Distribuição das contribuições: Tiago 20%, Welington 80% — retrato histórico por commits"/></a>

[![Contribuidores](https://contrib.rocks/image?repo=welingtonbdeoliveira/Contole-Gestao-Kanban-)](https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/graphs/contributors)

[![Tiago](https://img.shields.io/badge/Tiago-20%25-0D9488?style=flat-square)](https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/commits/main/?author=tiagosantandeo)
[![Welington](https://img.shields.io/badge/Welington-80%25-2563EB?style=flat-square)](https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/commits/main/?author=welingtonbdeoliveira)

<sub>Retrato histórico: 1 e 4 commits, respectivamente, na main em 26/12/2026, antes desta atualização. Percentuais por quantidade de commits, não por esforço ou autoria intelectual.</sub>

[Ver gráficos atualizados de contribuição](https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/graphs/contributors)

</div>

---

## Comece por aqui

```bash
git clone https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-.git
cd Contole-Gestao-Kanban-
```

Abra a pasta no Codex, leia [AGENTS.md](AGENTS.md) e siga o [guia de onboarding](docs/ONBOARDING.md). Acompanhe a **GF-000** no [checklist por fase](ROADMAP.md) e siga o [guia de execução](docs/DEVELOPMENT.md).

> [!IMPORTANT]
> Repositório público. Utilize exclusivamente dados sintéticos. Não publique planilhas reais, dados pessoais, credenciais ou informações comerciais confidenciais. Regras não homologadas devem permanecer identificadas como pendentes.

---

<div align="center">

**GestãoFlow · NWTech**

Desenvolver com simplicidade. Arquitetar para evolução.

[Changelog](CHANGELOG.md) · [Segurança](SECURITY.md) · [Contribuir](CONTRIBUTING.md)

</div>
