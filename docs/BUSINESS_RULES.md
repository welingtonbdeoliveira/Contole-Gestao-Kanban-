# Regras de negócio — versão pública sanitizada
Legenda: E observado em fontes; L relatado; P proposta; V pendente. Nenhuma regra E/L vira cálculo definitivo sem validação.
| ID | Processo | Diretriz |
|---|---|---|
| RN-01 | Cadastro | L: admissão única alimenta benefícios; seguro obrigatório relatado, corte e exceções V. |
| RN-02 | Folha | E: gratificações, descontos, ocorrências e rateio interligados; importar folha oficial, não calcular direitos legais. |
| RN-03 | VT | E: dias × tarifa menos ocorrências elegíveis; escalas, faltas, feriados, créditos e desconto V. |
| RN-04 | Seguro | L/E: lista esperada de vidas e cobrança por quantidade; desligamento e faltantes V. |
| RN-05 | Saúde | E: planos, preço e grupos; separar titular/dependente e custos administrativos. |
| RN-06 | Odonto | E: modalidades e agregados; preço e vigência por plano. |
| RN-07 | Exames | E: procedimento, serviço, parcelas e efetivo; zero no denominador bloqueia. |
| RN-08 | Negocial | E: listas e rateio; elegibilidade, autorização e base V. |
| RN-09 | Associativa | E: preço por pessoa e alterações temporais; não confundir com negocial. |
| RN-10 | Férias | E: valores oficiais e tarifa; não inferir cálculo legal. |
| RN-11 | Guias | E: valores oficiais, tarifas e agrupamentos; evitar dupla contagem. |
Rateio P: direto, percentual, proporcional ao efetivo, igualitário, quantidade × tarifa. Regra versionada por empresa, rubrica, origem e vigência. Percentuais de distribuição integral somam 100%; efetivo zero bloqueia; soma dos destinos deve igualar base; política residual e estornos V. Nunca hardcode percentuais reais.
Competência distinta de pagamento. Fechamento imutável; reabertura autorizada cria revisão. Alterar insumo invalida aprovação. Kanban: aguardando dados, conferência, divergência, aprovação, aprovado, fechado; cancelamento justificado. Aprovação não é pagamento.
Importação: chave estável, hash, staging, layout versionado, origem por célula; vazio diferente de zero. Erros de referência e datas conflitantes devem gerar pendência, nunca ser corrigidos por suposição.
