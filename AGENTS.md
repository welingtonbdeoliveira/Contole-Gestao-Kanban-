# Instruções permanentes — GestãoFlow
Leia README, docs/PROJECT_STATUS.md, docs/BACKLOG.md e docs/BUSINESS_RULES.md antes de implementar. Selecione a skill relevante em .agents/skills; leia arquitetura e ADRs antes de alterar stack. Trabalhe em português na comunicação e em inglês nos identificadores de código.
- Escolha uma tarefa GF, declare dependências, plano e critérios de aceite. Não invente requisitos; registre dúvidas em VALIDATION.md. Regras observadas não equivalem a homologadas.
- SQLite-first, PostgreSQL-ready. Frontend não acessa banco. Domínio puro, API validada, repositories, migrations versionadas. Dinheiro em centavos inteiros com intermediários decimais exatos; sem float financeiro.
- Tenant e autorização em toda consulta; nunca confiar no tenant recebido do cliente. Não publicar dados reais, arquivos de banco, segredos ou detalhes comerciais.
- Teste casos normais, bordas, isolamento, duplicidade e regressão. Não declarar teste executado sem executar. Não aprovar cálculo com regra pendente.
- Branch feat/GF-xxx-descricao, commits convencionais, PR pequeno; não force push nem altere produção. Atualize status e docs no mesmo PR. Relate arquivos, testes, limitações e próximo passo.
- Não alterar originais nem criar regras trabalhistas legais. Se documentação conflitar, parar e pedir decisão.

## Padrão obrigatório de commits
Use Conventional Commits: prefixos em inglês (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `build`, `ci`, `revert`), descrição e corpo em português do Brasil. Escopo opcional técnico; descrição objetiva, preferencialmente no infinitivo. Exemplos: `feat(cadastro): adicionar colaboradores`, `fix(rateio): corrigir arredondamento`, `docs: atualizar guia de instalação`. Não traduzir os prefixos. Aplica-se a commits humanos e gerados por IA.
