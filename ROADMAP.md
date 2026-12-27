# Roadmap — meta 15/01/2027
| Período | Marco |
|---|---|
| 26–28/12 | documentação, bootstrap e validação inicial |
| 29/12–02/01 | organização, acesso, colaboradores |
| 03–07/01 | benefícios, competências e rateio |
| 08–11/01 | conferência e Kanban mínimo |
| 12–14/01 | exportação, testes, piloto |
| 15/01 | demonstração MVP e decisão de liberação |
Cronograma proposto e agressivo, não compromisso de produção. Cortar P1/P2 antes de reduzir segurança ou testes.

## Acompanhamento por tópico

Cada caixa representa uma entrega verificável. [ ] indica pendência, bloqueio ou revisão. [x] exige todas as evidências da seção 16 do [manual](AGENTS.md). Consulte [status](docs/PROJECT_STATUS.md) e [dependências](docs/BACKLOG.md). As janelas acima são metas para P0.

### Fase 1 · Fundação e fontes (P0)
- [ ] **GF-000.1 Ambiente** — fixar Node e pnpm, instalar pelo lockfile e compilar em modo estrito para reproduzir o mesmo ambiente em cada máquina.
- [ ] **GF-000.2 Diagnóstico** — testar a disponibilidade da API local e limitar a resposta a um estado público para diagnosticar falhas sem expor configurações.
- [ ] **GF-000.3 Integração contínua** — repetir instalação, lint, tipos, specs, build e auditoria em cada PR para impedir regressões silenciosas.
- [ ] **GF-000.4 Diagnóstico web** — consultar a API pelo frontend e permitir nova tentativa para detectar indisponibilidade ou resposta inválida antes de usar o sistema.
- [ ] **GF-001 Fontes** — catalogar campos, aliases, versões e responsáveis em ambiente privado para resolver divergências antes de importar.

### Fase 2 · Organização e acesso (P0)
- [ ] **GF-002 Estrutura** — separar empregadoras e centros, validar relações e testar migrações SQLite para impedir atribuições incompatíveis.
- [ ] **GF-003 Permissões** — definir autenticação e testar negação entre organizações, empresas e centros para proteger os cadastros.
- [ ] **GF-003 Auditoria** — registrar ator, escopo, ação e instante com dados mínimos para investigar alterações.

### Fase 3 · Importação, cadastro e competência (P0)
- [ ] **GF-004 Prévia** — versionar layouts e indicar erros por célula para corrigir a origem antes de gravar.
- [ ] **GF-004 Confirmação** — testar repetição, duplicatas e reversão transacional para evitar cargas parciais.
- [ ] **GF-005 Histórico** — separar pessoa, vínculo e lotação e testar transferências para reconstruir cada período.
- [ ] **GF-007 Competência** — preservar fechamento e criar revisão autorizada na reabertura para manter resultados anteriores.

### Fase 4 · Benefícios e rateio (P0)
- [ ] **GF-006 Adesões** — vincular titulares e dependentes a preços vigentes para evitar duplicação e alteração retroativa.
- [ ] **GF-008 Distribuição** — versionar critérios e conferir a soma em centavos para reconciliar origem e destinos.
- [ ] **GF-008 Exceções** — bloquear denominador zero, percentuais inválidos e resíduos sem política aprovada para evitar ajustes arbitrários.

### Fase 5 · Conferência e Kanban mínimo (P0)
- [ ] **GF-009 Seguro** — comparar vidas esperadas e informadas para sinalizar ausências e cobranças indevidas após validar cortes.
- [ ] **GF-010 Saúde e odonto** — distinguir plano, dependentes e taxas administrativas para explicar divergências de cobrança.
- [ ] **GF-018 Rotinas** — gerar cartões por competência e escopo de forma idempotente para evitar tarefas repetidas.
- [ ] **GF-018 Aprovação** — validar transições no servidor, bloquear divergências e invalidar aprovação após mudanças para impedir fechamento inconsistente.

### Fase 6 · Relatórios, piloto e demonstração (P0)
- [ ] **GF-019 Exportação mínima** — reconciliar detalhe e consolidado por centro e conferir permissões para evitar vazamentos.
- [ ] **GF-020 Piloto** — comparar uma competência com fontes oficiais em ambiente privado e medir tempo para avaliar precisão e ganho operacional.
- [ ] **GF-020 Aceite** — demonstrar o fluxo com dados sintéticos e registrar decisão humana e pendências para orientar a liberação.

### Fase 7 · Expansão após o núcleo (P1)
- [ ] **GF-011 Transporte** — homologar escalas, dias e tarifas para conferir créditos elegíveis.
- [ ] **GF-012 Folha** — importar valores oficiais e ocorrências para identificar diferenças sem calcular direitos.
- [ ] **GF-013 Caixa** — conciliar folha e 13º por vencimento e pagamento para distinguir competência de saída financeira.
- [ ] **GF-014 Contribuições** — validar modalidades e autorizações para separar cobranças associativas e negociais.
- [ ] **GF-015 Férias** — rastrear valores oficiais e tarifas até os destinos para explicar o rateio.
- [ ] **GF-016 Exames** — separar procedimentos, parcelas e efetivo para impedir divisão por base vazia.
- [ ] **GF-017 Guias** — conferir agrupamentos e tarifas para eliminar dupla contagem.
- [ ] **GF-018 Kanban completo** — ampliar checklists e cancelamento justificado para rastrear exceções.
- [ ] **GF-019 Relatórios completos** — ampliar filtros e histórico autorizado para comparar revisões.

### Fase 8 · Descoberta (P2)
- [ ] **GF-021 Financeiro** — mapear fontes e limites com responsáveis para decidir o escopo antes de implementar.
- [ ] **GF-022 Integrações** — especificar contratos, falhas e testes sintéticos para avaliar interoperabilidade antes de conectar serviços.
