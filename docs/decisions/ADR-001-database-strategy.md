# ADR-001 — SQLite-first, PostgreSQL-ready
Status: aceito quanto ao banco inicial e destino futuro. Data: 2026-12-26.
SQLite local sem servidor; PostgreSQL futuro. Prisma é escolha técnica proposta. Usar UUID, chaves estrangeiras, transações, índices, constraints portáveis, datas UTC e datas civis explícitas. Habilitar integridade referencial e tratar concorrência de escrita. Não usar SQL específico sem adapter.
Dinheiro: centavos inteiros (BigInt quando necessário), intermediários decimal exato, serialização JSON explícita; validar limites. Não depender de afinidade NUMERIC do SQLite para precisão.
Migração: gerar migrations PostgreSQL próprias, exportar dados autorizados, importar em ordem referencial, conferir contagens, totais e constraints, executar testes em ambos, backup e rollback. Não basta trocar DATABASE_URL. SQLite não é promessa de escala multiusuário.
