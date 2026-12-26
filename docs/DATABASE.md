# Modelo lógico proposto
Todas as entidades operacionais têm tenant_id, id UUID, timestamps, versão e escopo autorizado. Integridade entre tenants via chaves compostas ou restrições equivalentes.
```mermaid
erDiagram
 TENANT ||--o{ COMPANY : owns
 TENANT ||--o{ PERSON : owns
 PERSON ||--o{ EMPLOYMENT : has
 COMPANY ||--o{ EMPLOYMENT : employs
 EMPLOYMENT ||--o{ ASSIGNMENT : has
 COST_CENTER ||--o{ ASSIGNMENT : receives
 EMPLOYMENT ||--o{ ENROLLMENT : has
 PLAN ||--o{ ENROLLMENT : covers
 PLAN ||--o{ PRICE_VERSION : prices
 COMPANY ||--o{ PERIOD : closes
 PERIOD ||--o{ CALCULATION : runs
 CALCULATION ||--o{ CALC_ITEM : contains
 CALC_ITEM ||--o{ ALLOCATION_LINE : distributes
 ALLOCATION_RULE ||--o{ RULE_VERSION : versions
 RULE_VERSION ||--o{ RULE_DESTINATION : targets
```
Entidades adicionais: company_center, function_history, supplier, benefit_type, beneficiary, rubric, occurrence, schedule, exam_event, occupational_service, financial_document/item, payroll_import/item, headcount_base, discrepancy, routine_template/instance/check, approval, import_batch/row, audit_event.
Vigência início inclusivo/fim exclusivo; impedir sobreposição aprovada. Competência por empresa e mês, revisão e estado. Cálculo registra hash dos insumos, regra e origem; rateio registra base, peso, destino, residual. Documento separa emissão, vencimento, pagamento. Importação registra layout, hash, linha, status. Auditoria minimizada. Modelo candidato, não migration pronta.
