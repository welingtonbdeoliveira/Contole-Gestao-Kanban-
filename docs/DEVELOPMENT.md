# Desenvolvimento
Node LTS e pnpm com versões fixadas no bootstrap; TypeScript strict, ESLint, Prettier, Zod. Nomes de código em inglês. API, domínio e persistência separados. Testes Vitest e Playwright; CI após bootstrap com pnpm install --frozen-lockfile, lint, typecheck, test, build. Os scripts locais estão disponíveis para a API. Playwright e Zod ficam para os primeiros fluxos web e contratos de entrada. Fixtures exclusivamente sintéticas. Conventional Commits e PR por GF. Não instalar dependências sem justificar. Não criar workflow que falhe por ausência de código.

## Padrão obrigatório de commits
Use Conventional Commits: prefixos em inglês (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `build`, `ci`, `revert`), descrição e corpo em português do Brasil. Escopo opcional técnico; descrição objetiva, preferencialmente no infinitivo. Exemplos: `feat(cadastro): adicionar colaboradores`, `fix(rateio): corrigir arredondamento`, `docs: atualizar guia de instalação`. Não traduzir os prefixos. Aplica-se a commits humanos e gerados por IA.

## Execução local da GF-000

Use Node 24.18.0 e pnpm 10.34.10. Na raiz, mesmo sem pnpm global, execute

~~~sh
npx --yes pnpm@10.34.10 install --frozen-lockfile
npx --yes pnpm@10.34.10 check
npx --yes pnpm@10.34.10 start
~~~

Abra http://127.0.0.1:3000/api/v1/health e confira {"status":"ok"}. Encerre com Ctrl+C. O diagnóstico verifica apenas o processo HTTP. Dispensa banco, segredos e arquivos de ambiente.

Fastify atende HTTP. TypeScript e os tipos do Node verificam contratos. ESLint com typescript-eslint analisa o código, Prettier formata e Vitest executa os specs. O comando check encadeia lint, typecheck, test, build e audit. A auditoria precisa de rede. Registre a revisão humana separadamente.

## Interface de diagnóstico local

Com a API em execução, abra outro terminal na raiz e rode `npx --yes pnpm@10.34.10 web`. Acesse http://127.0.0.1:5173 e use **Verificar novamente**. O Vite encaminha a consulta de saúde para a porta 3000 e o Zod valida a resposta. Encerre cada servidor com Ctrl+C no respectivo terminal.
