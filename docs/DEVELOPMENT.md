# Desenvolvimento
Node LTS e pnpm com versões fixadas no bootstrap; TypeScript strict, ESLint, Prettier, Zod. Nomes de código em inglês. API, domínio e persistência separados. Testes Vitest e Playwright; CI após bootstrap com pnpm install --frozen-lockfile, lint, typecheck, test, build. Esses scripts ainda não existem. Fixtures exclusivamente sintéticas. Conventional Commits e PR por GF. Não instalar dependências sem justificar. Não criar workflow que falhe por ausência de código.

## Padrão obrigatório de commits
Use Conventional Commits: prefixos em inglês (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `build`, `ci`, `revert`), descrição e corpo em português do Brasil. Escopo opcional técnico; descrição objetiva, preferencialmente no infinitivo. Exemplos: `feat(cadastro): adicionar colaboradores`, `fix(rateio): corrigir arredondamento`, `docs: atualizar guia de instalação`. Não traduzir os prefixos. Aplica-se a commits humanos e gerados por IA.
