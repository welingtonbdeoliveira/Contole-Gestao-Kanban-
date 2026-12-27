# Status em 26/12/2026

**GF-000 em revisão** · branch de integração feat/GF-000-diagnostico-web · [checklist](../ROADMAP.md)

| Tópico | Evidência local | Pendência |
|---|---|---|
| GF-000.1 | Node 24.18.0, pnpm 10.34.10, instalação congelada, lint, tipos e build aprovados | Revisão humana |
| GF-000.2 | apps/api/src/app.spec.ts com 3 falhas iniciais e 3/3 aprovados após implementar. Repetição, cache, método e caminho desconhecido. HTTP local compilado retornou 200 e estado ok | Revisão humana de segurança |
| GF-000.3 | .github/workflows/quality.yml criado e comandos reproduzidos localmente | [CI aprovada em d178a4e](https://github.com/welingtonbdeoliveira/Contole-Gestao-Kanban-/actions/runs/52027564260), revisão humana pendente |

Auditoria pnpm sem vulnerabilidades conhecidas nas dependências. Revisão local do diagnóstico encontrou escuta restrita ao loopback, sem banco, credenciais ou logs de requisições. Respostas de rota inexistente omitem o caminho. O diagnóstico não mede disponibilidade de serviços futuros.

Próximo passo da GF-000 é obter revisão humana. GF-001 pode avançar em paralelo em ambiente privado conforme [validação](VALIDATION.md). Interface de negócio, persistência, autenticação e fluxos de negócio pendentes. Meta de demonstração em 15/01/2027 condicionada à homologação.

### GF-000.4 · Diagnóstico web em revisão

React e Vite em apps/web. A página e o proxy de diagnóstico responderam HTTP 200. O teste positivo de apps/web/src/health.spec.ts falhou antes da implementação. Após a implementação, 5/5 testes web e 3/3 da API passaram. Lint, tipos, build e auditoria local aprovados. Faltam revisão humana de segurança e validação da interação por teclado. A interface de negócio e o Kanban continuam pendentes.
