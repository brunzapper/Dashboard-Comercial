<!-- Versão: 3.41 | Data: 22/12/2026 -->
<!-- v3.41 (22/12/2026): `comp_entries` — `inputs.commissionExtras` e `computed.extras` (registro pago como adicional da comissão) — só shape de jsonb, sem migração. -->
<!-- v3.40 (22/12/2026): `comp_entries.inputs` ganha `commissionRoutes` (registro que uma comissão conta diferente do indicador) — só shape de jsonb, sem migração. -->
<!-- v3.39 (22/12/2026): `comp_entries.inputs` ganha `moved` (registro que conta em outro mês) — só shape de jsonb, sem migração. -->
<!-- v3.38 (08/12/2026): 0158 — grupo OU (`@or`) nos filtros dos RPCs de widget (predicado de sub-base). -->
<!-- v3.37 (19/11/2026): prefixos duplicados 0017/0049 renumerados p/ 00170/00171 e 00490/00491 (Supabase Preview). -->
<!-- v3.36 (19/11/2026): 0156 completa — `source_fields.options`, triggers de
     manutenção a partir de `field_definitions`/`data_sources` e
     `source_field_fill`. -->
<!-- v3.35 (19/11/2026): 0156 — ESQUEMA POR BASE (`source_fields`) + backfill;
     `registros_populated_refs` passa a contar `closed` só quando TRUE. -->
<!-- v3.34 (11/10/2026): 0155 — Bases de PROCESSO INTELIGENTE do Bitrix
     (`data_sources.bitrix_entity_type_id`/`bitrix_spa_config`/
     `bitrix_spa_loaded_at`), triagem `sync_source_requests` e as três colunas
     de entidade abertas a `dynamic_<id>`. -->
<!-- v3.33 (11/10/2026): 0154 — `tasks.read_only` + trigger
     `enforce_tasks_read_only` (atividade concluída do Bitrix só leitura). -->
<!-- v3.32 (10/10/2026): 0153 — ramo de FILTRO dos RPCs de widget aceita `id`
     (filtro "Tem tarefa" resolvido no engine). -->
<!-- v3.31 (09/10/2026): 0152 — `activity_inbound_owners` devolve
     `tree_activated_at` (corte de 30 dias da leitura de volta). -->
<!-- v3.30 (03/10/2026): 0151 — portão de mudança dos ticks de minuto
     (`data_change_seq` + triggers, `tick_gates`, `tick_gate_begin/commit`) e
     RPCs consolidadas (`sync_tick_state`, `activity_inbound_owners`,
     `session_context`) — redução do log ingestion do Supabase. -->
<!-- v3.29 (02/10/2026): 0150 — tamanho/exibição/prazo por nó da Tree e a
     faixa de atenção do indicador; 'metas' vira legado convertido na
     leitura (Tabela Livre com colunas de meta). -->
<!-- v3.28 (01/10/2026): 0149 — catálogo `indicators`, nós operacionais da
     Tree (payload/preset_key), ocorrência de ritual em tasks e o tipo de
     widget 'metas'. -->
<!-- v3.27 (30/09/2026): 0148 — Tree ROOT: geometria (offset relativo ao slot
     + direção do galho), anotação-etapa/Resultado e tarefa de mapa livre em
     tree_nodes. -->
<!-- v3.26 (12/09/2026): 0141 — personalização da interface em três camadas
     (organizations.ui_prefs, com travas por chave) e dashboards.description. -->
<!-- v3.25 (11/09/2026): 0140 — varredura do push da planilha: registro que
     saiu da aba Site vai para a Lixeira. Duas tabelas de enquadramento
     (sync_push_runs/sync_push_seen) e a função sheet_push_sweep, que é onde o
     escape do trigger da lixeira fica confinado. -->
<!-- v3.24 (10/09/2026): 0138 — as tarefas de SÉRIE saem do índice único da
     0129, que não era delas e as reduzia a uma aberta por registro. -->
<!-- v3.23 (10/09/2026): 0137 — o espelho do Bitrix nos dois sentidos
     (`comments.bitrix_comment_id`, a fila com `target`/`comment_id`/op
     `delete`/`comment_add` e `task_id` anulável) e `tasks.occurrence_noun`. -->
<!-- v3.22 (09/09/2026): 0135 (índice do histórico por campo — a âncora da
     série lê audit_log, não field_modified_at) e 0136 (espelho da tarefa como
     Atividade do CRM: id externo, config por Base e a fila). -->
<!-- v3.21 (09/09/2026): 0131-0134 — atributos do registro, série de tarefas
     periódicas (trava por ocorrência + exceções de cadência), nós da Tree
     (só o livre e a exceção de parentesco) e o visual_type 'tree'. -->
<!-- v3.20 (09/09/2026): 0130 — workflow_runs ganha gatilho (trigger_record_id,
     automation_rule_id), mode, payload_hash e released_at + o índice único
     uq_workflow_runs_per_automation: a trava da ação run_schema. -->
<!-- v3.19 (08/09/2026): 0129 — tasks.automation_rule_id + índice único
     parcial (a trava de idempotência da ação create_task). -->
<!-- v3.18 (08/09/2026): 0128 — kanban_automations renomeada p/
     automation_rules (o escopo de Base tornou o nome antigo mentiroso). -->
<!-- v3.17 (08/09/2026): 0127 — automation_rules.source_key (automação sem
     quadro) + terceiro ramo de RLS. -->
<!-- v3.16 (08/09/2026): 0126 — workflow_schemas.trigger_kind/show_card. -->
<!-- v3.15 (08/09/2026): Workflow (0125) — workflow_schemas e workflow_runs;
     nova chave de sync_config `bitrix_status_codes`. -->
<!-- v3.14 (07/09/2026): audit_log — documentada a natureza append-only/
     write-only (ninguém lê: sem select em TS, sem trigger/view/função em SQL,
     sem tela de histórico) e a RETENÇÃO de 100 alterações por
     (organization_id, origin, field): job pg_cron purge-audit-log
     (apply/pg-cron-purge-audit-log.sql) + saneamento único
     (apply/sanitize-audit-log.sql). Sem mudança de schema; RPCs intocados. -->
<!-- Versão: 3.13 | Data: 07/08/2026 -->
<!-- v3.13 (07/08/2026): 0121 — LIXEIRA de registros (soft delete):
     records.deleted_at/deleted_by + índice parcial; trigger
     enforce_records_trash_guard (mudança de deleted_at exige papel admin;
     escape GUC app.allow_protected_change); snapshot_records.deleted_at
     (espelho MORTO sempre-null — só p/ o predicado espelhado dos RPCs e o
     .is() do engine no viewer); recria o PAR de RPCs com `deleted_at is
     null` ESPELHADO (paridade byte a byte), snapshot_refresh_copy (lixeira
     fora das linhas de DADOS; ramo partner-only sem filtro) e
     registros_populated_refs (lixeira fora). Purga 30d:
     apply/pg-cron-purge-records-trash.sql. -->
<!-- v3.12 (07/08/2026): 0120 — registros_populated_refs(record_type): função
     SECURITY INVOKER (RLS de records recorta por usuário) que devolve as
     colunas núcleo e chaves de custom_fields com >=1 valor não-vazio (mocks
     fora). Consumida pela página /registros p/ colunas dirigidas por dados
     (100% das populadas visíveis; vazias fora da base ocultas). EXECUTE só
     authenticated/service_role; nunca anon. Não recria as RPCs. -->
<!-- Versão: 3.11 | Data: 07/08/2026 -->
<!-- v3.11 (07/08/2026): 0119 — mapping_domains (domínios DINÂMICOS de
     reclassificação, criados pela aba Campos → Reclassificações): key com o
     mesmo check de slug de value_mappings.domain, record_types[], campo cru
     (raw_field_key com check de slug — interpolado em select PostgREST) e
     targets jsonb (fieldKey/label/options canônicas). Registry efetivo em
     runtime = código ∪ banco (lib/mappings/registry.ts, fail-closed; colisão:
     código vence). RLS select org / escrita admin; nunca anon. Não recria as
     RPCs. -->
<!-- Versão: 3.10 | Data: 07/08/2026 -->
<!-- v3.10 (07/08/2026): 0118 — value_mappings.origin (manual/seed/auto/ai):
     origem da entrada do de-para (badge na página; auto = classificador
     heurístico V5 portado, ai = assistente "Classificar com IA"). Backfill
     das linhas pré-0118 → 'seed'. Não recria as RPCs. -->
<!-- Versão: 3.9 | Data: 07/08/2026 -->
<!-- v3.9 (07/08/2026): 0117 — value_mappings (MAPEAMENTOS DE VALORES/de-para:
     cargo → área/nível, segmento → categoria; entradas por org+domínio+
     raw_norm; domínios em código em lib/mappings/domains.ts; aplicação como
     espelho derivado em custom_fields via lib/mappings/apply.ts). Seed dos
     CSVs legados em supabase/apply/seed-value-mappings.sql. Feature de org
     "mapeamentos" (card /operacao/mapeamentos). Não recria as RPCs. -->
<!-- Versão: 3.8 | Data: 06/08/2026 -->
<!-- v3.8 (06/08/2026): 0116 — sub_sources.ignore_period boolean (sub-base que
     NÃO respeita o filtro de período do dashboard: linhas sempre em "todo
     período"; resolvido no engine — applyPeriodToFilters/planSourceLegs — via
     pass-through record_types do wrapper 0054). Não recria as RPCs. -->
<!-- Versão: 3.7 | Data: 02/08/2026 -->
<!-- v3.7 (02/08/2026): 0115 — comp_sheet_links + comp_sheet_export_tickets
     (export da Remuneração p/ Google Planilhas via Apps Script Web App:
     vínculo durável por usuário×escopo com RLS linha-própria; ticket
     single-use sem policies, service role only). Não recria as RPCs. -->
<!-- Versão: 3.6 | Data: 31/07/2026 -->
<!-- v3.6 (31/07/2026): 0114 — org_features (recursos sob demanda por org;
     SELECT membros, escrita service-role-only via /owner; seed Zapper com
     remuneracao ligado). Não recria as RPCs. -->
<!-- v3.5 (31/07/2026): comp_plans.config ganha `memberOperationIds?` (membros
     do plano pela subárvore VIVA de responsible_operations, resolvida no
     engine/page — nunca por records.operation_id) — só shape de jsonb, SEM
     migração nova. -->
<!-- v3.4 (31/07/2026): comp_plans.config ganha bloco opcional `commission`
     (faixas de comissão por atingimento; memberTiers por membro) e
     comp_entries.inputs.overrides ganha `commission` — só shape de jsonb,
     SEM migração nova. -->
<!-- v3.3 (30/07/2026): 0112 — comp_plans/comp_entries (remuneração variável:
     config jsonb versionado fail-closed; entries com inputs/overrides/
     computed cru/total efetivo + mirror_record_id do espelho publicado;
     SELECT de entries = admin OU auth_responsible_ids(); escrita admin;
     raízes org-scoped com carimbo na action). Não recria as RPCs. -->
<!-- v3.2 (28/07/2026): 0111 — tasks.due_time_end (hora final opcional; CHECK
     exige due_time) + idx_tasks_due (due_date, due_time); agenda_notes
     (anotação do dia/post-it — org-scoped raiz, carimbo na action; SELECT
     org-wide, escrita autor/admin/gestor; sem anon; realtime).
     Não recria as RPCs. -->
<!-- v3.1 (27/07/2026): 0109 — automation_rules (automações do kanban:
     regra jsonb versionada, XOR widget/board, RLS auth_board_editable + org)
     + audit_log.origin aceita 'automation'. Não recria as RPCs. -->
<!-- v3.0 (27/07/2026): 0108 — organizations.theme (padrão visual da org:
     modo claro/escuro/sistema + cor de destaque; escolha individual em
     user_settings prevalece). Não recria as RPCs. -->
<!-- v2.9 (26/07/2026): 0107 — source_folders (PASTAS de bases: agrupamento de
     EXIBIÇÃO + ordem manual) + data_sources.folder_id/sort_order +
     sub_sources.sort_order. Não recria as RPCs. -->
<!-- v2.8 (26/07/2026): Parcerias (0104–0106) — match helpers com fonte por
     lookup em data_sources (stable) + idx_records_type_synced; op interno
     in_ci no par de RPCs (fusão de perfis de operação);
     source_auto_operations + operations.auto_source_record_id
     (sub-operações automáticas por registro). -->
<!-- v2.7 (26/07/2026): 0103 — índices de expressão parciais p/ Data Reunião
     (lead/negocio) + composto (organization_id, record_type,
     source_created_at); runbook apply/indices-periodo-custom.sql p/ campos
     custom de período de outras fontes/sub-fontes. -->
<!-- v2.6 (26/07/2026): 0102 — maintenance_analyze() (ANALYZE pós-sync em
     massa, service role only; disparada pelo runner ao concluir job com
     >= 2.000 linhas escritas). -->
<!-- v2.5 (26/07/2026): 0101 — responsibles.canonical_id (agrupamento de
     exibição: apelido → principal, "nome usado"; reversível, grupo plano) +
     auth_responsible_ids redefinida devolvendo o GRUPO do vendedor. -->
<!-- v2.4 (25/07/2026): 0100 — visual_type 'linha_divisoria' no CHECK de
     widgets + backfill (forma + shape.kind 'linha' → linha_divisoria). -->
<!-- v2.3 (25/07/2026): 0099 — campo core "Base" (source_system) vira selecao
     (options = origens de ingestão por org; whitelist CORE_SELECT_CAPABLE);
     seed_org_defaults re-emitida. -->
<!-- v2.2 (24/07/2026): 0098 — dashboard_ai_sessions (sessão persistida do
     painel "Editar com IA" no dashboard: turnos/chat/prévia/snapshot do
     Desfazer por usuário×board; RLS linha própria + org; trigger de stamp
     derivando a org do board). Histórico ganha 0095/0097 (faltavam). -->
<!-- v2.1 (23/07/2026): row_key reservado __ff__ em dashboard_table_cells —
     valor compartilhado do "Filtro por campo" (settings.valueScope 'all'). -->
<!-- v2.0 (23/07/2026): 0088–0094 — acesso por pessoa aos boards
     (board_access + helpers auth_board_*), MULTI-ORGANIZAÇÃO (organizations/
     organization_members/app_owner com triggers de proteção via GUC;
     organization_id nas tabelas-raiz com default Zapper + triggers de stamp;
     RLS org-scoped em tudo; unicidades por-org), papéis org_admin/Owner,
     provisionamento (seed_org_defaults/delete_organization) e overrides
     individuais (user_access_overrides + deny de bases). -->

<!-- v1.9 (22/07/2026): 0086 — colunas núcleo como linhas core de
     field_definitions (overrides p/ a aba Campos; pipeline selecao com options
     dos funis, reescritas no sync). -->
<!-- v1.8 (21/07/2026): 0085 — RPCs de widget no dia de BRASÍLIA (par completo
     recriado; novo helper `_widget_local_ts` com 2 overloads;
     `_widget_col_date_expr`/`_widget_unified_expr` recriados;
     `_widget_safe_ts` vira legado). -->
<!-- v1.7 (20/07/2026): 0084 (só dados) — `custom_fields.fonte` nos mocks
     Inbound p/ satisfazer o predicado da sub `sqls`. -->
<!-- v1.6 (20/07/2026): `operations.filter` (0083 — perfil da operação) + nota
     da coluna derivada records.operation_id e do backfill
     (supabase/apply/backfill-operation-id.sql). -->
<!-- v1.5 (20/07/2026): dias não úteis (`non_working_days`, 0081), campo de
     período `custom:` em sub-fontes (0082), metas por métrica arbitrária
     (registry em sync_config 'goal_metrics'). -->
<!-- v1.4 (19/07/2026): fuso da fonte — `data_sources.timezone` (0079) e backfill
     dos datetimes do Bitrix p/ Brasília (0080). -->
<!-- v1.3 (19/07/2026): sub-fontes (0078) — tabela `sub_sources` (fonte derivada
     de uma pai, filtrada) e `field_correspondence_members.source_key` (membro de
     campo unificado passa a ser identificado pela source-key, não pelo
     record_type). -->
<!-- v1.2 (19/07/2026): record_matches_match_perf (0077) — índices compostos. -->

# Banco de dados — schema consolidado

Referência do estado **atual** do banco (após a migração 0115), para que um
mantenedor não precise ler as migrações em ordem para reconstruir o modelo.
Complementa o runbook de aplicação em [`../supabase/README.md`](../supabase/README.md)
e a visão de fluxos em [`arquitetura.md`](./arquitetura.md).

> Ao alterar o schema, atualize este documento na mesma entrega — ele só é útil
> enquanto refletir o banco real.

## 1. Como o banco é gerido

- **Aplicação manual** no SQL Editor do Supabase; o código do app nunca conecta ao
  banco em build. Não há `supabase migration` automatizado nem CI.
- Migrações em `supabase/migrations/`, todas **idempotentes**. Blocos consolidados
  por fase em `supabase/apply/fase-*.sql` (também idempotentes) + scripts de
  agendamento `pg-cron-*.sql` e o `undo-mock-reuniao.sql`.
- **Anomalias de numeração** (a ordem de aplicação real é a dos blocos
  `apply/fase-*.sql` e do runbook, não estritamente o número):
  - `0014` **não existe** (número pulado);
  - `00170`/`00171` e `00490`/`00491` (19/11/2026): eram dois arquivos `0017_*`
    e dois `0049_*`. O Supabase Preview usa o prefixo como
    `schema_migrations.version` (chave única) e falhava com `duplicate key`.
    Os números de 5 dígitos mantêm a ordem LEXICAL antiga (a que o
    `scripts/db-start.sh` e o `tests/rpc-parity.test.ts` usam) — não os
    "normalize" para 4 dígitos, nem crie prefixo repetido.
- Extensões usadas: `pg_cron` e `pg_net` (agendamento), além das padrões do Supabase.

## 2. Visão geral do modelo

```mermaid
erDiagram
    data_sources ||--o{ records : "record_type"
    responsibles ||--o{ records : "responsible_id"
    operations   ||--o{ records : "operation_id"
    records      ||--o{ records : "related_lead_id"
    records      ||--o{ audit_log : ""
    records      ||--o{ record_matches : "a/b"
    records      ||--o{ tasks : ""
    records      ||--o{ comments : ""
    records      ||--o{ kanban_placements : ""
    responsibles }o--o{ operations : "responsible_operations"
    operations   ||--o{ operations : "parent_operation_id"
    dashboards   ||--o{ widgets : ""
    dashboards   ||--o{ snapshots : ""
    dashboards   ||--o{ user_preferences : ""
    widgets      ||--o{ dashboard_table_cells : ""
    snapshots    ||--o{ snapshot_records : ""
    snapshots    ||--o{ snapshot_record_matches : ""
    field_correspondences ||--o{ field_correspondence_members : ""
    goals        }o--|| operations : "escopo operation"
    goals        }o--|| responsibles : "escopo responsible"
    api_keys     ||--o{ webhook_inbound_events : ""
    webhook_events ||--o{ webhook_deliveries : ""
    webhook_endpoints ||--o{ webhook_deliveries : ""
    match_rules  ||--o{ record_matches : ""
    currencies   ||--o{ currency_rates : ""
```

Papéis/permissões (`roles`, `permissions`, `role_permissions`, `user_roles`) ligam-se
a `auth.users` do Supabase, assim como `responsibles.user_id` (o vínculo que governa a
visibilidade — ver §6).

## 3. Tabelas por domínio

A coluna "Origem" indica a migração que criou a tabela; colunas adicionadas depois
citam a migração entre parênteses.

### 3.1 Núcleo de dados

**`records`** (0004) — fonte de verdade da UI. Um registro = um lead, negócio, venda
do site ou linha de fonte dinâmica.

| Coluna | Notas |
|---|---|
| `id` uuid PK | |
| `record_type` text | FK → `data_sources.record_type` desde 0060 (antes CHECK fixo `lead/negocio/venda_site`) |
| `source_system` text | `bitrix`, `sheet_site`, `manual`, `csv`... (CHECK vira regex na 0060) |
| `source_id` text | ID na origem; único por `(source_system, source_id)` |
| `owner_user_id` uuid | **LEGADO** — não usar para autorização (0037) |
| `title`, `pipeline`, `stage`, `stage_semantic`, `temperature` | `stage_semantic`: open/won/lose; `temperature` é campo local, nunca sincronizado |
| `value`, `mrr` numeric, `currency` text | |
| `sale_type`, `channel` text | |
| `closed` bool, `closed_at`, `opened_at` | |
| `source_created_at`, `source_modified_at` | DATE_CREATE/DATE_MODIFY na origem; `source_created_at` é o sort/período padrão (índices na 0069; composto multi-org `(organization_id, record_type, source_created_at)` e índices de expressão parciais p/ os campos custom "Data Reunião" na 0103 — outros campos custom de período: runbook `supabase/apply/indices-periodo-custom.sql`) |
| `custom_fields` jsonb | Todos os campos dinâmicos, inclusive calculados materializados |
| `field_modified_at` jsonb | `{campo: timestamp}` das edições manuais — protege do sync (conflito por campo) |
| `created_at`, `updated_at`, `last_synced_at`, `locally_modified_at` | |
| `responsible_id`, `operation_id`, `related_lead_id` uuid, `lead_time_days` numeric | (0012) |
| `is_mock` bool | (0051) — mocks de Data Reunião; ver invariantes em `arquitetura.md` §5. Mocks Inbound carregam `custom_fields.fonte = "Formulário de CRM"` (0084 — predicados de sub-fonte valem em AND p/ mocks); Outbound (0053) ficam sem fonte de propósito |
| `deleted_at` timestamptz, `deleted_by` uuid | (0121) — LIXEIRA (soft delete, 30 dias): preenchido = registro "excluído" (fora de TODA leitura de consulta; restaurável). Só admin muda (`trg_records_trash_guard`); índice parcial `idx_records_deleted_at`; purga física diária via `apply/pg-cron-purge-records-trash.sql`. Ver `arquitetura.md` §4.21/invariante 30 |

**`data_sources`** (0060) — catálogo de fontes (dinâmicas, criáveis via UI).
`key` PK (regex `^[a-z][a-z0-9_]{1,39}$`), `record_type` unique (fontes novas:
key === record_type), `label`, `short_label`, `default_period_field` (CHECK:
colunas de data do núcleo OU, desde a 0110, `custom:<field_key>` — espelho da
0082 das subs; a action valida existência/tipo/`applies_to` e recusa override
core da 0086; o picker de Registros → Bases só oferece campos com ≥1 linha
preenchida não-mock), `builtin`, `manual_entry` (0061 — aceita criação manual;
builtins nascem desligados), `timezone` (0079 — fuso IANA da ORIGEM; datetimes
ingeridos normalizam p/ Brasília na entrada, `lib/date/normalize.ts`; NULL = sem
conversão; seed `Europe/Moscow` em `leads`/`deals`), `folder_id` (0107 — FK →
`source_folders` on delete SET NULL; NULL = "sem pasta") e `sort_order` (0107 —
ordem manual dentro da pasta; loader ordena `sort_order, builtin desc,
created_at`). Seed dos 3 builtins:
`leads/lead`, `deals/negocio` (período `closed_at`), `estudo/venda_site`.
Desde a 0155: `bitrix_entity_type_id` (entityTypeId do Processo Inteligente
do Bitrix de onde a Base vem; único por org), `bitrix_spa_config` (jsonb
APROVADO — campos `{id,key,label}` e funis; parse fail-closed em
`lib/sync/bitrix/spa-config.ts`) e `bitrix_spa_loaded_at` (NULL = o próximo
job lê o processo inteiro). Os `source_id` dos registros dessas Bases são
`"<entityTypeId>:<id>"`. `bitrix_activity_owner` aceita
`deal|lead|dynamic_<id>` (CHECK por regex).

**`sync_source_requests`** (0155) — TRIAGEM de novas Bases de Sync
(Registros → Novas bases de Sync): `provider` (`bitrix_spa`),
`entity_type_id`, `title`, `status` (`pending|approved|rejected`), `config`
(rascunho ajustável), `note`, `source_key` (FK → `data_sources.key`, set null),
autor/decisor e datas. Único parcial `(organization_id, provider,
entity_type_id) where status='pending'`. RLS: admin da própria org.

**`source_folders`** (0107) — PASTAS de bases: agrupamento de EXIBIÇÃO
(navegação de /registros e /campos, tabelas de Registros → Bases e
headings dos pickers de base) + ordem manual. `id` uuid PK, `label`,
`sort_order`, `organization_id` (default Zapper), timestamps + trigger
`set_updated_at`. RLS espelha `data_sources`: select da org; escrita exige
`manage_field_definitions`. Pasta NUNCA entra em consulta/engine/RPC —
excluir uma pasta devolve as bases para "sem pasta" (FK SET NULL). Helpers
puros em `lib/source-folders.ts` (`groupSourcesByFolder` — grupo implícito
"Geral" primeiro, grupos vazios omitidos); loader `lib/config/source-folders.ts`.

**`sub_sources`** (0078) — catálogo de **sub-fontes**: uma fonte derivada de uma
pai, com as linhas da pai recortadas por um predicado. `key` PK (regex, como
`data_sources`), `parent_key` FK → `data_sources.key` (on delete cascade), `label`,
`short_label`, `default_period_field` (CHECK: colunas de data do núcleo OU, desde
a 0082, um campo personalizado de data `custom:<field_key>` — ex.: sub "SQLs"
datada pela Data Reunião; a action valida que o campo existe e é de data),
`filter` jsonb (`WidgetFilter[]` — o recorte), `sort_order` (0107 — ordem manual
dentro da PAI), `ignore_period` boolean not null default false (0116 — a sub NÃO
respeita o filtro de período do dashboard: linhas sempre consideradas, "todo
período"; resolvido no engine via `applyPeriodToFilters`/`planSourceLegs`, nunca
no RPC). A sub COMPARTILHA o `record_type` da
pai (por isso mora em tabela separada, para não quebrar `data_sources.record_type
unique`/FK de `records`). Resolvida no ENGINE (perna por source-key); NÃO toca nas
RPCs de widget. O loader (`lib/config/sources.ts`) une `data_sources` + `sub_sources`
num único `SourceDef[]`. Sub não tem pasta própria (herda a da pai na exibição).

**`field_definitions`** (0005) — metadados das colunas dinâmicas.
`field_key` unique, `label`, `data_type` (`texto|numero|data|selecao|moeda` +
`calculado`/`calculado_agg` via 0017/0045), `options`, `visible_to_roles`,
`editable_by_roles`, `is_local`, `sort_order`. Adicionadas:
`source_system`/`source_field_id`/`show_in_builder`/`formula` (0017),
`applies_to` text[] (0018), `write_back` (0031), `currency_code`/`currency_mode`
(0036; `inherit` na 0046), `allow_negative` (0044), `show_as_percent` (0049),
`options_source` (0113 — check `in ('responsibles')`: campo `selecao` de
dropdown VIVO cujas options são reescritas pelo app com os responsáveis
ativos principais — `refreshResponsibleOptionFields`, padrão do refresh do
`pipeline`; null = options manuais).
Leitura liberada a autenticados desde 0043 (só metadados de schema).
**Linhas core (0086):** as colunas do núcleo de `records` são seedadas como
linhas `source_system='core'` (`field_key` = nome da coluna,
`applies_to='{}'` = todas as bases, `source_field_id` NULL) — são OVERRIDES
de exibição (rótulo/olho/ordem; texto↔selecao na whitelist) das colunas
hardcoded, nunca campos de `custom_fields` (invariante 13 da arquitetura;
split em `lib/records/core-defs.ts`). `pipeline` nasce `selecao` com os funis
como `options`, reescritas a cada sync (`syncFieldCatalog` →
`lookups.categoryNames()`). O seed é idempotente (`on conflict do nothing`) e
a migração deve rodar DEPOIS do deploy do código que a acompanha.
`source_system` ("Base") é `selecao` desde a 0099 — options = origens de
ingestão (distintos da org ∪ `bitrix/sheet_site/manual/csv`), geridas só pelo
/campos (nada as reescreve automaticamente).

**`source_fields`** (0156) — ESQUEMA POR BASE: quais campos cada Base RAIZ tem.
PK `(organization_id, source_key, field_ref)`; `source_key` → `data_sources.key`
(on delete cascade); `field_ref` = `core:<coluna>` (perfil do núcleo da Base) ou
`custom:<field_key>`; `label`/`sort_order`/`visible` POR Base (null = herda);
`origin` (`core|bitrix|spa|csv|sheet|api|manual|calc`), `origin_ref` (UF_CRM…,
cabeçalho do CSV), `first_seen_at`/`last_seen_at`/`removed_at` (a origem parou
de mandar; a linha NUNCA é apagada). Sub-base usa o esquema da pai. RLS: leitura
da org; escrita `manage_field_definitions` (mesma de `field_definitions`).
`options` (jsonb array de `{value, group?}`) = opções DECLARADAS na origem
para esta Base — hoje as fases do `core:stage` (de negócio por pipeline, de
lead sem grupo), gravadas pelo sync do catálogo. Backfill da 0156:
`applies_to ∋ record_type` ∪ campos "globais" (applies_to vazio) PREENCHIDOS
nos registros vivos da Base ∪ colunas do núcleo preenchidas (`closed` só se
TRUE); `calculado_agg` fora; `first_seen_at` = `field_definitions.created_at`
(senão tudo sairia "Novo"); `core:stage` ganha o rótulo "Fase do negócio" /
"Etapa do lead". MANUTENÇÃO por trigger: `_source_fields_from_def` (after
insert/update de `applies_to`/`field_key`/delete em `field_definitions`,
SECURITY DEFINER, escopo pela org da linha — vazio na criação = todas as
Bases) e `_source_fields_for_new_source` (Base nova recebe só os campos
declarados para o record_type dela). `removed_at`/`last_seen_at` de campos
do Bitrix são do sync (`reconcileOriginFields`). `source_field_fill(text)`
(SECURITY INVOKER) devolve o preenchimento por ref da Base (página da Base).
Resolvedor ÚNICO: `lib/records/base-schema.ts` — com esquema, `applies_to`
VAZIO deixa de significar "todas as Bases" (só a linha inclui) e
`visible=false` tira o campo daquela Base; sem a tabela, o app cai na regra
legada.

**`field_correspondences`** + **`field_correspondence_members`** (0019) — campos
unificados globais: uma correspondência (`key` unique, `label`, `data_type`) liga no
máximo um `field_ref` por **source-key** (coluna do núcleo ou `custom:<key>`). O RPC
consome como `unified:<key>` (coalesce). `record_type` (FK → `data_sources`, 0060) +
`source_key` (0078 — pai OU sub); unicidade em `(correspondence_id, source_key)`, o
que permite N membros por `record_type` (um por source-key — ex.: `leads` e
`leads_clientes_lite` mapeando datas diferentes). Membros antigos: `source_key`
retro-preenchido com a fonte cujo `record_type` casa (a própria pai).

**`entity_custom_values`** (0033) — valores de campos dinâmicos anexados a
responsável/operação (não a um registro): `(entity_type, entity_id, field_key)` unique.

**`audit_log`** (0006) — toda edição de valor: `record_id`, `user_id` (null quando
via sync/automação), `field`, `old_value`/`new_value` jsonb, `origin`
(`app|sync_bitrix|sync_sheet` + `api` desde 0074 + `automation` desde 0109 —
movimentos executados pelas automações do kanban, via service role).
Tabela **append-only e write-only**: só há policy de SELECT e INSERT (nenhuma de
UPDATE/DELETE — só service role apaga), e nada no app a LÊ — não existe `select`
na tabela em todo o TypeScript, nenhum trigger/view/função em SQL e nenhuma tela
de histórico. É folha: nada a referencia, e o `record_id` cascateia a partir de
`records`.
**Retenção (07/09/2026):** as 100 alterações mais recentes por
`(organization_id, origin, field)`; o resto é apagado diariamente pelo job
`purge-audit-log` (`apply/pg-cron-purge-audit-log.sql`, 03:40 UTC). A partição
inclui a organização porque a tabela é global e o sync de uma org sozinho gera
~99% das linhas — sem isso uma org despejaria o rastro da outra. O saneamento
retroativo é `apply/sanitize-audit-log.sql` (rodar UMA vez, antes do cron:
868.178 → 17.515 linhas, 163 MB → poucos MB). Sem retenção a tabela chegou a
40% do banco inteiro, sendo 99,4% churn do sync do Bitrix contra 594 edições
humanas.

**`reuniao_freeze_backup`** (0051) — valores originais de Data Reunião zerados pela
Fase 12 (usado pelo `undo-mock-reuniao.sql`).

### 3.2 Pessoas e acesso

**`organizations`** (0089) — MULTI-ORG: uma linha por empresa/tenant. `name`
(empresa, ex. "Zapper") e `app_name` (nome do sistema, ex. "Dashboard
Comercial") são o BRANDING editável do sidebar (Configurações → Organização).
`theme` jsonb (0108) — padrão VISUAL da org (`{ mode, accentColor }`; `{}` =
padrões do app: claro + `#7431B3`), editável só pelo org_admin em
Configurações → Tema; a escolha individual (`user_settings.settings.theme/
accentColor`) prevalece (`resolveTheme`, `lib/theme.ts`).
A Zapper vive no uuid FIXO `00000000-0000-4000-a000-000000000001` (default
das colunas `organization_id` da 0090). DELETE só via `delete_organization`
(trigger `enforce_organizations_guard` + GUC).

**`organization_members`** (0089) — vínculo usuário↔org; `is_org_admin`
marca o **Administrador de Organização** — ÚNICO por org (índice parcial
`organization_members_single_admin`) e indeletável/indemovível (trigger
`enforce_org_admin_guard`; o desbloqueio é o GUC transaction-local
`app.allow_protected_change='on'`, só via SQL direto — vale até p/ service
role, inclusive no cascade de excluir a conta). Escrita SÓ service role.

**`app_owner`** (0089) — o **Owner** do sistema (1 linha; a conta é
definida SÓ via SQL direto na aplicação da migração — o email não fica
versionado). Imutável por qualquer caminho de app (trigger
`enforce_app_owner_guard`); FK a auth.users SEM cascade (excluir a conta
falha). O modo Owner (`/owner`) exige também env `OWNER_USER_ID` == uid
(guard fail-closed em `lib/auth/owner.ts`).

**`board_access`** (0088) — acesso por PESSOA a um dashboard/kanban:
`(dashboard_id, user_id)` PK + `level` (`view|edit|blocked`). Override vence
o papel (`blocked` revoga o que `visible_to_roles` daria; `view`/`edit`
concedem além); dono/admin nunca bloqueáveis. Resolução nos helpers
`auth_board_visible`/`auth_board_editable`/`auth_board_manageable`
(recriados na 0091 com o gate de org embutido).

**`user_access_overrides`** (0094) — overrides individuais fora dos boards:
`(organization_id, user_id, resource_type, resource_key)` PK, `effect`
(`allow|deny`). `settings_area` (slug da aba de Configurações): deny esconde,
allow concede além do papel (escrita segue o papel). `source` (key de
base/sub-base): deny esconde dos pickers (RLS de `data_sources`/`sub_sources`)
e dos DADOS (`records_select` exclui o record_type — helpers
`auth_denied_source_keys`/`auth_denied_record_types`).

**`roles`**, **`permissions`**, **`role_permissions`**, **`user_roles`** (0002 + seeds
0010) — papéis `admin`/`gestor`/`vendedor` e permissões (`view_all_records`,
`edit_record_values`, `manage_field_definitions`, `view_forecast`, ...).
Desde a 0092, a gestão de `user_roles` é confinada à própria org
(`auth_org_member_ids`) e o papel `admin` só é concedido/removido por
org_admin (`auth_can_grant_admin`). org_admin/Owner NÃO são linhas de
`roles` (rótulos em `SPECIAL_ROLE_LABELS`, `lib/auth/roles.ts`).
As três primeiras são catálogo do SISTEMA (não têm `organization_id` e a 0091
não as recriou): desde a **0122** a escrita é service-role-only (sem policy de
escrita + `revoke all` seguido de `grant select`; o `revoke` enumerado deixaria
TRUNCATE para trás). Antes, `manage_field_definitions`… não — bastava
`manage_users_roles`, permissão de USUÁRIO: um admin de qualquer org inseria
`('vendedor','view_all_records')` em `role_permissions` e o grant valia para
TODAS as orgs, porque `records_select` (0091) lê exatamente essa permissão.
O app apenas LÊ essas tabelas.

**`responsibles`** (0012) — lista curada de responsáveis. `display_name`,
`bitrix_user_id` unique (ASSIGNED_BY_ID, para o matching do sync), `user_id` →
`auth.users` (**o vínculo que dá visibilidade RLS ao vendedor**), `active`,
`canonical_id` (0101) — **agrupamento de exibição**: aponta o principal cujo
`display_name` é o "nome usado" deste apelido (NULL = principal; grupo sempre
plano — só a action `setResponsibleCanonical` escreve). Reversível:
`records.responsible_id` nunca é repontado; a resolução é no engine/loaders
(`lib/config/responsible-canon.ts`, invariante 20 da arquitetura).

**`operations`** (0012) — operações comerciais; `parent_operation_id` (0016) permite
aninhamento (subárvore via função `operation_subtree`); `filter` jsonb (0083) —
FILTROS DE PERFIL (WidgetFilter[], com fonte-alvo opcional por condição) que
definem o recorte de dados da operação, editados em Configurações → Operações;
`auto_source_record_id` (0106) — FK `records(id) on delete set null` + unique
parcial: identidade de uma sub-operação AUTOMÁTICA (gerada de um registro —
ver `source_auto_operations`).

**`responsible_operations`** (0012) — N:N com `priority` (1 = operação primária).

**`source_auto_operations`** (0106) — config de SUB-OPERAÇÕES AUTOMÁTICAS,
1 por base (PK `source_key` → `data_sources.key` cascade): `parent_operation_id`
(→ operations cascade), `name_field`/`value_field` (refs no registro da base:
nome da sub-operação e identificador gravado no lead), `target_field` +
`target_sources` (ref/fontes-alvo do perfil gerado no lead), `profile_op`
(`eq`|`eq_ci`), `enabled`, `organization_id`. RLS espelha `operations_write`
(leitura da org; escrita admin). Rotina: `lib/operations/auto-operations.ts`
(service role; ganchos no import CSV, na API de ingestão e na criação/edição
manual; botão "Gerar agora" em Registros → Bases).

> **`records.operation_id` é DERIVADA** (operação priority=1 do responsável no
> momento do sync; updates só preenchem quando NULL). O filtro de Operação da
> visualização NÃO usa a coluna (resolve vínculo+perfil no server —
> `lib/config/operation-scope.ts`); dimensões e restrições de snapshot usam —
> rode `supabase/apply/backfill-operation-id.sql` após mexer nos vínculos.

**`bitrix_user_map`** (0007) — mapeia usuário Bitrix → `auth.users`.

**`user_preferences`** (0024) — por usuário × dashboard (ex.: último período usado).
**`user_settings`** (0027) — jsonb livre por usuário (layout/aparência).

**Workspace (0144):** `patch_user_ui_prefs(jsonb)` faz merge atômico somente
em `user_settings.settings.uiPrefs`, com `auth.uid()` e SECURITY INVOKER;
sem executar como anon. As novas chaves são `hubLayout: "preview"` e `hubSort`
(`created_asc|created_desc|updated_asc|updated_desc|opened_asc|opened_desc`).
`workspace_visits(user_id, path, last_opened_at)` tem PK `(user_id,path)`, FK
para `auth.users` com cascade e RLS own-row. Guarda a última abertura real de
dashboard, kanban ou kanban de widget por usuário; não há backfill de visitas.
O trigger `trg_widgets_touch_dashboard` carimba `dashboards.updated_at` após
INSERT/UPDATE/DELETE de widgets. A função de trigger é SECURITY DEFINER,
com search_path fixo e EXECUTE revogado de public/anon/authenticated; só roda
após uma escrita de widget autorizada. RPCs de consulta/snapshot inalteradas.

### 3.3 Dashboards e visualização

**`dashboards`** (0008) — `name`, `owner_user_id`, `visible_to_roles` text[],
`is_shared`, `settings` jsonb (0017 — barra de período etc.), `kind`
(`dashboard|kanban`, 0062), `status` (`active|archived|trashed`, 0087) +
`archived_at`/`trashed_at`. Ciclo de vida do hub: `archived` sai da tela
principal mas segue abrindo; `trashed` (Lixeira) NÃO abre (404 nas rotas e no
viewer público) e é purgado após 14 dias (`apply/pg-cron-purge-trash.sql` —
o hub esconde vencidos mesmo sem o cron). Sem RLS nova: transições via
`dashboards_update`, exclusão definitiva via `dashboards_delete`.

**`widgets`** (0008) — config declarativa: `dashboard_id`, `title`, `visual_type`,
`source`, `dimensions`/`metrics`/`filters` jsonb, `grid_position` jsonb,
`sort_order`, `settings` jsonb (0016), `sources` jsonb + `split_by_source` (0021).
O CHECK de `visual_type` foi recriado várias vezes; conjunto atual (0100):
`tabela, barra, barra_horizontal, linha, pizza, kpi, funil, tabela_editavel,
calculado, filtro, filtro_campo, calculadora, nota, forma, kanban, agenda,
imagem, linha_divisoria`. A 0100 também backfillou `forma` + `settings.shape.
kind = 'linha'` → `linha_divisoria` (a forma "Linha" virou widget próprio);
configs congeladas de snapshot não são reescritas — o front mantém o predicado
de compat (`isLineShapeWidget`, `lib/widgets/lines.ts`).

**`dashboard_table_cells`** (0026) — células da "Tabela editável":
`(widget_id, row_key, col_key)` unique, `value` jsonb. Escrita liberada a qualquer
visualizador do dashboard (propositalmente mais amplo que `widgets_write`).
Row_keys RESERVADOS (estado compartilhado entre usuários, fora do
Desfazer/Refazer): `__qf__` (valores dos filtros rápidos, col = id do entry),
`__pw__`/`sel` (janela de períodos), `__calc__` (expressão da calculadora) e
`__ff__`/`sel` (valor do "Filtro por campo" com `settings.valueScope 'all'`,
23/07/2026 — constantes em `lib/widgets/quick-filters.ts`/`calculator.ts`).

**`goals`** (0016) — metas: `period_year`, `period_month` (null = anual), `scope`
(`global|operation|responsible`) + alvo, `metric` livre (`mrr`, `clientes`...),
`target` numeric. Única por período/escopo/alvo/métrica. O roll-up é na leitura.
Desde 20/07/2026 `metric` aceita chaves arbitrárias (ex.: `sql`) — o vocabulário
vem do registry (builtins em `lib/metas/metrics.ts` + custom no `sync_config`
chave `goal_metrics`); o REALIZADO de um KPI meta é a consulta do próprio widget.

**`comp_plans`** (0112) — planos de remuneração variável: `name`, `active`,
`base_amount_default` numeric (base variável default em R$; null = digitada por
pessoa) e `config` jsonb VERSIONADO (`{v:1, factors:[{id, label, weightPct,
metricKey, money?, formula, sources, filters?, capPct?, floorPct?}],
memberIds?, memberOperationIds?, totalFormula?, commission?}`;
`memberOperationIds` (31/07/2026, sem migração) = operações cujos membros
entram no plano — subárvore VIVA de `responsible_operations` resolvida por
`loadOperationScopes` + canonicalização nos callers (presença ⇒ lista
explícita mesmo vazia, nunca fallback "todos"); `commission` (31/07/2026, sem
migração) = `{triggerFactorId, basisKind:"base"|"factor", basisFactorId?,
tiers:[{fromPct, ratePct}], memberTiers?:{respId: tiers}}` — faixas de
comissão por atingimento, tabela do membro substitui a do plano) com parse
FAIL-CLOSED em `lib/comp/model.ts` —
config fora do contrato nunca "roda como der". `factor.metricKey` vincula o
fator a uma chave do registry `goal_metrics`: os ALVOS por pessoa×mês são
linhas de `goals` (scope 'responsible', id canônico), nunca colunas daqui.
Tabela RAIZ org-scoped (carimbo na ACTION, padrão 0111). RLS: SELECT org-wide
(o vendedor renderiza o próprio detalhamento com o desenho do plano); escrita
admin. Sem `anon`; fora de `PASSTHROUGH_TABLES`.

**`comp_entries`** (0112) — lançamentos de remuneração por
plano×responsável×ano×mês (única por essa tupla + org): `base_amount` (null =
default do plano), `inputs` jsonb (`{overrides:{factors:{fid:{realized?,
attainmentPct?, payout?}}, commission?, total?}, bonuses:[{id,label,amount}],
note?, excluded?:{fid:[recordId]}, moved?:{fid:{recordId:"AAAA-MM"}},
commissionRoutes?:{blockId:{recordId:"none"|"AAAA-MM"}},
commissionExtras?:{blockId:{recordId:{reason?,rate?}}}}` — SEM targets;
`excluded` = registros que não contam neste mês, `moved` = registros deste mês
que contam em outro, `commissionRoutes` = o mesmo só para uma comissão (sem a
chave, ela acompanha o indicador), `commissionExtras` = pago à parte da conta
padrão dessa comissão, com motivo e taxa opcionais (o mês está sempre em
`commissionRoutes`), regra em `lib/comp/record-routing.ts`),
`computed` jsonb (snapshot CRU do recompute: `{v:1, at,
realized:{fid}, errors?}`, mais `realized["com:<bloco>:<fid>@<origem>"]` quando
uma comissão conta registros à parte, e `extras:[{blockId, recordId, title,
from?, amount, reason?, rate?}]` quando há adicional a pagar no mês — os efetivos são DERIVADOS na leitura por
`computeEntry`; recompute nunca toca `inputs`), `total` numeric (efetivo, p/
listagem), `mirror_record_id` FK → `records` `on delete set null` (dedup do
registro publicado na base espelho "Remuneração") e `published_at`. RLS:
SELECT admin OU `responsible_id in (select auth_responsible_ids())` (o
vendedor vê só o próprio grupo canônico — dado sensível, NUNCA org-wide);
escrita admin. Sem `anon`; fora de `PASSTHROUGH_TABLES`. Ver
`docs/arquitetura.md` §4.18 e invariante 26.

**`non_working_days`** (0081) — dias não úteis (feriados/paradas): `day` date PK,
`label`. Calendário ÚNICO global dos utilitários de dia útil
(`lib/date/business-days.ts` — dia útil = seg–sex fora desta tabela), usados por
meta ideal/ritmo (`goalLine` modo `pace`), alinhamento "mesmo dia útil"
(`businessDayAlign`) e base de comparação `previous_period_bd`. Leitura
`authenticated`, escrita admin; sem policy `anon` (o viewer de snapshots lê ao
vivo via service role — `PASSTHROUGH_TABLES`). UI: Configurações → Metas
(cadastro manual + import CSV).

**`tasks`** (0063) — tarefas: vínculos opcionais a `record_id`/`board_id`, `phase`,
`due_date`/`due_time`, `completed_at/by`, `responsible_id` (mesma entidade dos
registros), `position` (ordenação fracionária), `locked` (trava: só admin/gestor).
Adicionadas na 0066: `parent_task_id` (subtarefas), `pinned`, `feed_position`,
`is_global`, `assigned_at`. Adicionada na 0111: `due_time_end` (hora FINAL
opcional do agendamento — "14:00–15:30"; CHECK `tasks_due_time_end_pair` exige
`due_time`; "fim > início" é regra da action) + índice parcial `idx_tasks_due`
`(due_date, due_time) where due_date is not null` (range da agenda + ordem
cronológica intra-dia). O par `date`+`time` é deliberado (0063): dia civil +
hora de parede de Brasília, fora do regime de ancoragem `-03:00` dos `records`.

**`comments`** (0066) — feed dos cards: exatamente um pai (`record_id` XOR
`task_id`), `body`, `pinned`, `position`.

**`agenda_notes`** (0111) — "anotação do dia" (post-it do calendário): texto
livre ancorado a um dia civil (`note_date date`), sem vínculo com
registro/tarefa; `body`, `color` (token da paleta de post-it — validado na
action), `created_by`. Tabela RAIZ org-scoped (`organization_id` default
Zapper; carimbo na ACTION via `getActiveOrgId()` — sem pai derivável, sem
trigger de stamp). RLS: SELECT org-wide (anotação é contexto compartilhado do
calendário); INSERT autor; UPDATE/DELETE autor OU admin/gestor. Sem acesso
`anon`; fora de `PASSTHROUGH_TABLES` (snapshot público nunca lê — adapter
falha fechado). Índice `(organization_id, note_date)`; entra na publication
`supabase_realtime` (padrão 0071).

**`kanban_placements`** (0067) — posição de registros em kanbans com colunas
"Personalizar": exatamente um dono (`widget_id` XOR `board_id`) + `record_id`,
`column_key`, `position`.

**`automation_rules`** (0109) — regras de automação do kanban (modo
registros): exatamente um dono (`widget_id` XOR `board_id`, padrão 0067),
`name`, `enabled`, `position` (ordem de avaliação — primeira que casa vence),
`rule` jsonb versionado (`{ v:1, conditions[], action }` —
`lib/kanban/automations/types.ts`; parse fail-closed) e bookkeeping por regra
(`last_run_at`, `last_error`, `last_moved_count` — sem tabela de runs, o tick
roda por minuto). `organization_id` com default Zapper + trigger de stamp que
deriva a org do dashboard dono (`automation_rules_set_org`, padrão 0098).
Índices: por dono e `(enabled, last_run_at)` (enumeração do tick, round-robin
pelos mais antigos). RLS: ler E escrever exigem `auth_board_editable` (nos
dois braços de dono) + gate de org; a EXECUÇÃO das regras é service role
(tick/pós-sync/"Executar agora") com escopo explícito de org. Sem acesso
anon.

**`dashboard_ai_sessions`** (0098) — sessão PERSISTIDA do painel "Editar com
IA" dentro do dashboard: PK `(user_id, dashboard_id)` (uma linha por
usuário×board, sobrescrita in place), `turns` jsonb (textos do usuário — o
servidor é a fonte de verdade da conversa; caps no app: 30 guardados, 10 vão ao
modelo), `chat` jsonb (log de exibição, cap 100), `pending` jsonb (prévia
aguardando Aplicar com auto-aplicar OFF — `{json, summary[]}`), `undo_snapshot`
jsonb (`DashboardSnapshot` pré-turno do último apply — o "Desfazer edição da
IA", DB-backed) + `undo_saved_at`. `organization_id` com default Zapper +
trigger de stamp que deriva a org do board (`dashboard_ai_sessions_set_org`).
RLS: linha própria + gate de org (a manageability do board fica nas actions —
`ai-session-actions.ts` — e as escritas reais no board já são muradas pela RLS
de `dashboards`/`widgets`). Cascade no delete do board/usuário; sem cron de
limpeza.

### 3.4 Snapshots (acesso público congelado)

**`snapshots`** (0056) — metadados + config congelada: `dashboard_id`, `tab_id`,
`name`, `token_hash` (sha256 hex — o token em claro NUNCA é armazenado),
restrições `allowed_responsible_ids`/`allowed_operation_ids`/`allowed_sources`
(null = todos), `allow_quick_filters`/`allow_widget_filters`, agendamento
(`refresh_mode` `manual|hourly|daily|weekly`, `refresh_time`, `refresh_weekday`,
`next_refresh_at`), `status` (`active|paused`), `config` jsonb (bundle congelado —
shape em `lib/snapshots/types.ts`), `default_period` jsonb (0059), telemetria
(`last_refreshed_at`, `last_refresh_error`, `last_accessed_at`, `access_count`).

**`snapshot_records`** (0056; +`deleted_at` sempre-null na 0121 — espelho morto p/ o predicado espelhado dos RPCs e o `.is()` do engine) — cópia congelada dos registros permitidos
(PK `(snapshot_id, id)`; espelha as colunas consultáveis de `records`, incl.
`is_mock`). **`snapshot_record_matches`** (0056) — cópia dos matches.

### 3.5 Sync e integrações

**`sync_config`** (0007) — key-value jsonb de configuração. Chaves notáveis:
`source_labels` (rótulos de fonte), `goal_metrics` (20/07/2026 — métricas de
meta custom `[{key,label,money?}]`, mescladas aos builtins por
`lib/metas/metrics.ts`) e `bitrix_status_codes` (08/09/2026 — mapa RÓTULO →
CÓDIGO das famílias de `crm_status`: origens, etapas de lead, etapas de
negócio; gravado a cada `syncFieldCatalog`, lido por quem ESCREVE no Bitrix
fora do sync. Mapa vazio nunca sobrescreve um cache bom).
**`bitrix_lookup_cache`** (0007) — labels de status/usuários/enums do Bitrix.

**`sync_jobs`** (0023) — estado resumível de backfill/reconcile: `kind`, `params`,
`status` (`running|done|error|canceled`), `plan` (fases), `phase_index`,
`bitrix_start` (offset de paginação), `phase_totals`, `processed_total`, `context`
(maps/enum persistidos uma vez), `totals` (SyncResult acumulado), `trigger`
(`manual|auto`, 0030).

**`bitrix_writeback_queue`** (0032) — fila de write-back: `record_id`, `entity`
(`deal|lead`), `source_id`, `field_key`, `source_field_id` (UF_CRM_*), `new_value`,
`status` (`pending|done|error`), `attempts`.

**`workflow_schemas`** (0125) — esquemas de automação da área Workflow:
`key` (slug IMUTÁVEL na edição — identidade que torna o seed de fábrica
idempotente), `label`, `description`, `definition` jsonb versionado
(formulário PLANO + passos; parse fail-closed em `lib/workflow/types.ts`),
`enabled`, `trigger_kind` (`form`|`automacao`, 0126) e `show_card` (0126 —
formulário aparece no hub; false = existe só pela URL direta).
Unique `(organization_id, key)`. RLS: select da org (quem EXECUTA
precisa do esquema — a área não tem gate de papel), escrita admin. **Nenhum
segredo aqui**: o passo referencia a conexão pela CHAVE do registry em código
(`lib/workflow/connections.ts`), que a mapeia para um getter de `lib/env.ts` —
guardar o nome da variável viraria `process.env[<dado gravável>]`.

**`workflow_runs`** (0125) — execuções: `schema_id` (FK `on delete set null`;
`schema_key` texto sobrevive à exclusão do esquema), `status`
(`ok|partial|error`), `input` (respostas do formulário), `steps` (resultado POR
passo), `error`, `record_id`. Existe porque o executor faz chamadas externas
irreversíveis e sem transação: uma execução `partial` (empresa criada, lead
falhou) precisa dizer o que sobrou no sistema externo. RLS: insert own-row;
select admin OU `created_by = auth.uid()` (o input carrega dado de contato de
lead de outra pessoa). Detalhe em [`arquitetura.md`](./arquitetura.md) §4.23.

**`match_rules`** (0041) — regras de matching entre fontes: par de fontes + até 2
pares de campos (par 2 = fallback), `enabled`, `priority`. Só fontes RAIZ
(FK → `data_sources.record_type`; sub-fontes nunca casam).
**`record_matches`** (0041) — matches efetivos: `(record_a_id, record_b_id)` unique,
`mode` (`auto|manual`), `matched_on`. Índices compostos `(record_a_id, created_at desc)`
/ `(record_b_id, created_at desc)` (0077) assistem a subconsulta correlacionada de
`match:` (`_widget_match_expr`, 0042; desde a 0104 resolve a fonte por lookup
em `data_sources` — bases dinâmicas casam sem migração), que resolve o registro
casado por linha. O sync do Bitrix dispara auto-match INCREMENTAL ao concluir
job (lado A restrito por `last_synced_at` — índice `idx_records_type_synced`,
0104).

**`currencies`** (0036; POR ORG desde a **0123**) — moedas habilitáveis (seed:
BRL/USD ligadas, EUR/GBP/ARS desligadas), PK `(organization_id, code)`.
**`currency_rates`** (0036; idem) — taxa R$ por unidade, PK
`(organization_id, code, year, quarter)` com `quarter` 0 = anual, 1–4 =
trimestral, e FK COMPOSTA `(organization_id, code)` → `currencies` (taxa nunca
aponta para a moeda de outra org). A 0090 as deixara GLOBAIS de propósito; a
auditoria de 22/08/2026 reverteu: a escrita só exigia
`manage_field_definitions` (permissão de usuário), então alguém da org A mexia
na taxa que a org B usa nos widgets de dinheiro e nos ALVOS de remuneração
(`factor.targetCurrency` → BRL). `seed_org_defaults` (0093, recriada na 0123)
passa a semear o catálogo de moedas da org nova.
**Read side:** os loaders de `lib/widgets/currency.ts` aceitam `orgId` —
opcional no client do usuário (a RLS recorta), **obrigatório** em caminho
service role: `lib/snapshots/refresh.ts` congela moedas/taxas com o service
client e, sem o filtro, as taxas de todas as orgs colidiriam na mesma chave
`rateKey(code, year, quarter)`.

**`api_keys`** (0074) — chaves de ingestão: `key_hash` (sha256; nunca plaintext),
`key_prefix` (exibição), `label`, `source_key` → `data_sources`, `mapping` jsonb
(ColumnMapping[]), `dedup_columns`, `revoked_at`.

**`webhook_endpoints`** (0074) — destinos de saída: `url` (CHECK https),
`event_types` (vazio = todos), `secret_ciphertext` (AES-256-GCM via
`KEY_ENCRYPTION_KEY`), `active` + `disabled_reason` + `consecutive_failures`
(auto-desativação).

**`webhook_events`** (0074) — outbox de eventos; **`webhook_deliveries`** (0074) —
entregas por endpoint: `status` (`pending|delivered|dead`), `attempts`,
`next_attempt_at` (retry/backoff), `response_status`.

**`webhook_inbound_events`** (0074) — log de entrada: `api_key_id`,
`external_event_id` (dedup por índice único parcial), `kind` (`rows|event`),
`payload`, `status` (`received|processed|error`), `result`.

**`ai_provider_config`** (0096) — config de IA POR ORGANIZAÇÃO para a geração
DIRETA de dashboards via API (`lib/ai/*`): `organization_id` (PK/unique →
`organizations`), `provider` (`gemini|claude|openai`), `model`,
`api_key_ciphertext` (AES-256-GCM via `KEY_ENCRYPTION_KEY`; nunca volta ao
browser — só o servidor decifra em `loadOrgAiConfig`), `updated_by`. RLS SELECT
só admin da própria org (`auth_org_ids` + `auth_has_role('admin')`); escrita só
service role (sem policy), carimbando `organization_id`.

**`org_features`** (0114) — recursos SOB DEMANDA por organização (config
custom): `organization_id` (PK → `organizations`), `features` jsonb
(`{"remuneracao": true}` — parse fail-closed em
`lib/config/org-features.ts`: sem linha/chave = OFF). RLS SELECT p/ qualquer
membro da org; escrita SÓ service role (sem policy) — habilitação exclusiva
do console `/owner` (org_admin nunca se auto-habilita). Seed: a org Zapper
nasce com `remuneracao` ligado (`on conflict do nothing` — reaplicar não
sobrescreve toggles). O gate de app vive em `AREA_FEATURES`
(lib/auth/access.ts) + `PresetDashboard.requiresFeature`.

**`value_mappings`** (0117) — MAPEAMENTOS DE VALORES (de-para de
classificação, ex-caches "Map Cargos"/"Map Segmentos" do Apps Script):
`organization_id`, `domain` (chave do registry EFETIVO — código
`lib/mappings/domains.ts` (`cargo`/`segmento`) ∪ linhas de `mapping_domains`
0119), `raw_value` (exibição),
`raw_norm` (lookup — `lower(trim())`, unique por org+domínio), `outputs` jsonb
(`{"cargo_area": "TI", "cargo_nivel": "Gerente"}`), `origin` (0118 —
`manual|seed|auto|ai`; informativa, nunca muda o lookup). A APLICAÇÃO é engine-side
(`lib/mappings/apply.ts`): grava os campos alvo em `records.custom_fields`
como espelho derivado (carimbos `field_modified_at` + `locally_modified_at`;
sem audit/webhook); valores sem entrada viram pendência notificada por
TAREFA do org_admin. RLS: SELECT p/ membros da org; escrita admin (espelho de
`source_auto_operations`). Seed idempotente:
`supabase/apply/seed-value-mappings.sql`.

**`mapping_domains`** (0119) — domínios DINÂMICOS de reclassificação
(de-para criado pela UI, aba Campos → Reclassificações): `key` (=
`value_mappings.domain` das entradas; MESMO check de slug da 0117 — as
entradas do domínio dinâmico passam no check existente sem tocá-lo; unique
por org), `label`, `record_types[]` (bases raiz), `raw_field_key` (campo cru
SEM prefixo `custom:`; check de slug como DEFESA — o valor é interpolado em
select PostgREST pelos loaders), `raw_field_label` e `targets` jsonb
(`[{fieldKey, label, options}]` — categorias canônicas na própria linha). O
registry efetivo em runtime é código ∪ banco (`lib/mappings/registry.ts` —
parse FAIL-CLOSED por linha; colisão de key: código vence). Domínio dinâmico
não tem classificador codificado (motor aprendido é o único sugestor). RLS:
SELECT p/ membros da org; escrita admin. NUNCA policy anon.

**`comp_sheet_links`** (0115) — vínculo DURÁVEL do export da Remuneração p/
Google Planilhas: PK composta `(organization_id, user_id, scope_key)`
(`scope_key` check `'visao-geral' | 'minha'` — uma planilha por usuário×
relatório) + `spreadsheet_id`/`spreadsheet_url` da planilha criada no Drive
do PRÓPRIO usuário pelo Apps Script Web App. RLS linha-própria (org +
`auth.uid()`, padrão `dashboard_ai_sessions`): a action lê o id conhecido com
o client do usuário; a escrita real vem da rota `/api/sheets-export/[token]`
via service role com org/user/escopo tirados DA LINHA do ticket.

**`comp_sheet_export_tickets`** (0115) — ticket EFÊMERO single-use do
handshake com o Web App: `token_hash` unique (sha256; token em claro sai UMA
vez da action), `payload` jsonb congelado (relatório derivado no cliente),
`scope_key`/`period_year`/`period_month`, `consumed_at` (GET do script
consome) e `completed_at` (POST devolve id/url). TTL de 15 min aplicado no
app. SEM policies — leitura/escrita SÓ service role (padrão
`api_keys`/`org_features`; a RLS não expressa os gates da action) + revokes
de `anon`/`authenticated`.

## 4. Funções

### 4.1 O par crítico de RPCs de widget

| Função | Versão vigente | Papel |
|---|---|---|
| `run_widget_query` | **0158** (recriada 22×: 0011, 0015, 0020, 0025, 0028, 0034, 0035, 0039, 0040, 0042, 0047, 0048, 0049, 0050, 0052, 0054, 0072, 0085, 0105, 0121, 0153, 0158) | Monta SQL dinâmico contra `records` a partir da config JSONB do widget. 0105: op interno `in_ci` (fusão de perfis de operação); 0121: predicado `deleted_at is null` (lixeira fora); 0153: `id` como coluna de filtro; 0158: grupo OU `{field:"@or", op:"or", value:[alternativas]}` |
| `run_widget_query_snapshot` | **0158** (0056, 0057, 0072, 0085, 0105, 0121, 0153, 0158) | Cópia apontada para `snapshot_records`, com restrições do snapshot aplicadas internamente (`is_mock OR restrições`); EXECUTE só para service role. 0121: o predicado da lixeira é ESPELHADO e NO-OP (`snapshot_records.deleted_at` é sempre null — a captura exclui a lixeira) |

**Invariante:** toda migração que recriar `run_widget_query` DEVE recriar
`run_widget_query_snapshot` (e `_widget_match_expr` ↔ `_widget_match_expr_snap`) no
mesmo arquivo. Ver `arquitetura.md` §5.

Helpers da família (todos `_widget_*`): `_widget_col_expr`, `_widget_unified_expr`
(0085 — data do núcleo serializa em dia de Brasília), `_widget_col_date_expr`
(0085 — emite `_widget_local_ts`), `_widget_unified_date_expr`,
`_widget_local_ts` (0085, 2 overloads: timestamptz → wall time
America/Sao_Paulo; text → prefixo de 10 chars, seguro), `_widget_safe_ts`
(legado desde a 0085 — sem chamadores nos RPCs), `_widget_norm_text`,
`_widget_safe_numeric`, `_widget_match_expr`(`_snap`) (0104 — fonte por lookup
em `data_sources.key → record_type` com fallback nos builtins; `stable`),
`_widget_wrap_record_types`.

### 4.2 Demais funções

| Função | Origem | Papel |
|---|---|---|
| `set_updated_at` | 0001 | Trigger genérico de `updated_at` (usado por ~28 tabelas) |
| `auth_roles`, `auth_has_role`, `auth_has_permission` | 0003 | Helpers de RLS (SECURITY DEFINER); desde 0068, sempre chamados como `(select ...)` nas policies |
| `auth_responsible_ids` | 0037 (redefinida 0101) | IDs de `responsibles` vinculados ao usuário logado — base da visibilidade do vendedor. Desde a 0101 devolve o GRUPO (ids próprios + principais + apelidos desses principais): registros no id do apelido continuam visíveis |
| `operation_subtree` | 0016 | Subárvore de operações (aninhamento) |
| `snapshot_refresh_copy` | 0056 (recriada 0057, 0121) | Cópia atômica de `records` → `snapshot_records` (mock-aware); 0121: lixeira FORA das linhas de dados (ramo partner-only segue sem filtro — colunas match: resolvem parceiro na lixeira); EXECUTE só service role |
| `enforce_reuniao_freeze` | 0051 | Trigger: descarta escrita de Data Reunião < 01/06/2026 e protege mocks |
| `enforce_records_trash_guard` | 0121 | Trigger: mudança de `records.deleted_at` (lixeira) exige papel admin; escape = GUC `app.allow_protected_change` (padrão 0089). Inerte p/ escritores service-role (não mandam a coluna); a purga é DELETE (fora do trigger) |
| `enforce_task_lock` | 0063 | Trigger: só admin/gestor excluem/destravam tarefa `locked` |
| `enforce_task_global` | 0066 | Trigger: só admin/gestor alteram tarefas globais |
| `recalc_apply_updates` | 0070 | Aplica um lote de recálculo num único UPDATE set-based |
| `auth_board_access_level/manageable/visible/editable` | 0088 (recriadas 0091 c/ gate de org) | Resolução de acesso a boards (papel × override × dono/admin) — usadas pelas policies de dashboards/widgets/células/placements |
| `auth_org_ids`, `auth_is_org_admin`, `auth_org_member_ids`, `auth_is_owner` | 0089 | Helpers multi-org das policies (InitPlan) |
| `enforce_app_owner_guard`, `enforce_org_admin_guard`, `enforce_organizations_guard` | 0089 | Triggers de proteção (bloqueiam até service role; desbloqueio = GUC `app.allow_protected_change` via SQL direto) |
| `records_set_org`, `audit_log_set_org`, `record_matches_set_org`, `entity_custom_values_set_org` | 0090 | Triggers before insert: carimbam `organization_id` derivando da fonte/registro/entidade |
| `auth_can_grant_admin` | 0092 | Caller é org_admin de org que contém o alvo (gestão do papel `admin`) |
| `seed_org_defaults`, `delete_organization` | 0093 | Provisionamento de org (console do Owner) — EXECUTE só service role |
| `auth_denied_source_keys`, `auth_denied_record_types` | 0094 | Bases negadas por override individual (RLS de data_sources/sub_sources/records) |
| `maintenance_analyze` | 0102 | `ANALYZE` de `records`/`record_matches` (SECURITY DEFINER — service role não é dona das tabelas); EXECUTE só service role. Disparada pelo runner do sync ao concluir job com >= 2.000 linhas escritas |
| `bump_data_change_seq` | 0151 | Trigger statement-level: `nextval('data_change_seq')` — o sinal "algum dado lido pelos ticks mudou" |
| `tick_gate_begin`, `tick_gate_commit` | 0151 | Portão de mudança dos ticks de minuto (`tick_gates`); EXECUTE só service role |
| `sync_tick_state` | 0151 | Estado ocioso do tick de sync numa ida (inclui o takeover de job preso); EXECUTE só service role |
| `activity_inbound_owners` | 0151/0152 | Donos da leitura de volta do Bitrix (tarefas espelhadas abertas ∪ atributo `tree` ativo) + `tree_activated_at` (0152: `config.activatedAt` ou `created_at` do atributo); EXECUTE só service role |
| `session_context` | 0151 | SECURITY INVOKER: papéis, permissões e memberships (com a org) do usuário logado; EXECUTE `authenticated` |
| `registros_populated_refs` | 0120 (recriada 0121 — lixeira fora) | Refs núcleo + chaves de `custom_fields` com >=1 valor não-vazio num `record_type` (mocks e lixeira fora) — SECURITY INVOKER (RLS de `records` recorta por usuário). Consumida pela página /registros (colunas dirigidas por dados). EXECUTE só authenticated/service_role |

## 5. Triggers

- **`trg_*_updated_at`** em ~28 tabelas → `set_updated_at` (padrão da 0001).
- **`trg_records_reuniao_freeze`** (0051) em `records` → `enforce_reuniao_freeze`.
- **`trg_records_trash_guard`** (0121) em `records` → `enforce_records_trash_guard`.
- **`trg_tasks_lock`** (0063) e **`trg_tasks_global`** (0066) em `tasks`.
- **`trg_bump_data_change_seq`** (0151) em toda tabela lida pelos ticks de
  minuto (`TICK_GATE_TABLES`) → `bump_data_change_seq` (statement-level; em
  `automation_rules`, row-level só nas colunas de configuração). Tabela NOVA
  lida pelo tick DEVE ganhar o trigger.
- **Triggers de stamp de org** (0090; +0098): `trg_records_set_org`,
  `trg_audit_log_set_org`, `trg_record_matches_set_org`,
  `trg_entity_custom_values_set_org` e `trg_dashboard_ai_sessions_set_org`
  (deriva do board) — cobrem os caminhos service-role sem carimbo explícito.

## 6. RLS — resumo do modelo

- **MULTI-ORG (0090/0091) — a regra transversal:** toda tabela-raiz carrega
  `organization_id` (default = Zapper) e toda policy é prefixada por
  `organization_id in (select auth_org_ids())` — INCLUSIVE os ramos
  admin/permission (admin da org B nunca alcança a org A; quem cruza orgs é
  só o service role). Filhas derivam via EXISTS na pai (a RLS dela reaplica).
  O WITH CHECK org-gated faz insert sem carimbo explícito de um usuário de
  outra org falhar ALTO (nunca vaza linha p/ a Zapper em silêncio); os
  caminhos service-role (sync/CSV/API) são cobertos pelos triggers de stamp.
- **`records`**: org do usuário E (vendedor vê apenas registros cujo
  `responsible_id` aponta para uma linha de `responsibles` com `user_id` =
  ele — `auth_responsible_ids`; quem tem `view_all_records` vê tudo) E
  `record_type` fora dos negados por override (0094). INSERT: admin, ou
  `edit_record_values` para registros manuais em fontes com `manual_entry`
  (0061; ramo Bitrix-espelho na 0065). `owner_user_id` NÃO é critério (0037).
- **`dashboards`/`widgets`/células/placements**: resolução ÚNICA nos helpers
  `auth_board_visible`/`auth_board_editable`/`auth_board_manageable` (0088;
  org-gated na 0091): dono/admin sempre; override `view`/`edit` concede além
  do papel; `blocked` revoga; `visible_to_roles` segue como camada por
  função. `dashboard_table_cells`: qualquer visualizador EFETIVO escreve
  (por design).
- **`snapshots`/`snapshot_*`**: gestão só `authenticated` (dono do dashboard ou
  admin); **NENHUMA política `anon`**; escrita das cópias e EXECUTE das funções de
  snapshot só via service role.
- **`dashboard_ai_sessions`** (0098): policy única — linha própria
  (`user_id = auth.uid()`) + gate de org; `revoke` de `anon`. Dono/admin do
  board é gate de ACTION, não de RLS (resolução de acesso a board continua só
  nos helpers `auth_board_*`).
- **Tabelas de configuração** (`field_definitions`, `currencies`, `match_rules`,
  correspondências...): leitura para membros da org; escrita exige
  `manage_field_definitions` **e** o gate de org (`currencies`/`currency_rates`
  entraram nesse padrão na 0123).
- **Catálogo do sistema** (`roles`, `permissions`, `role_permissions`): SELECT
  para autenticados (é catálogo, não dado de tenant); escrita SÓ service role
  (0122). `user_roles` NÃO entra aqui — a 0092 já a recorta por org.
- **`reuniao_freeze_backup`** (0051): era a ÚNICA tabela do schema sem RLS —
  com os grants default do Supabase, qualquer autenticado de qualquer org lia e
  escrevia o backup de Data Reunião de registros REAIS. A 0122 liga a RLS sem
  nenhuma policy (service-role-only; o único consumidor é o runbook
  `supabase/apply/undo-mock-reuniao.sql`).
- **Tabelas de segredo/operacão** (`api_keys`, `webhook_*`, `sync_jobs`,
  `bitrix_writeback_queue`): SELECT admin (ou `view_all_records`/autenticado nos
  casos do 0038); escrita SÓ service role (`revoke` explícito na 0074).
- **Performance**: helpers nas policies sempre como `(select ...)` — InitPlan (0068).

Queries de verificação pós-migração (políticas `anon`, EXECUTE das funções de
snapshot): ver [`../supabase/README.md`](../supabase/README.md).

## 7. Histórico de migrações (0001–0099)

| Nº | Arquivo | O que faz |
|---|---|---|
| 0001 | extensions_utils | Extensões e `set_updated_at` |
| 0002 | roles_permissions | Papéis, permissões e vínculos |
| 0003 | rls_helpers | `auth_roles`/`auth_has_role`/`auth_has_permission` |
| 0004 | core_records | Tabela `records` |
| 0005 | field_definitions | Colunas dinâmicas |
| 0006 | audit_log | Auditoria de edições |
| 0007 | mappings_sync_config | `bitrix_user_map`, `bitrix_lookup_cache`, `sync_config` |
| 0008 | dashboards_widgets | `dashboards` + `widgets` |
| 0009 | rls_policies | Políticas RLS da fundação |
| 0010 | seeds | Seeds de papéis/permissões/sync |
| 0011 | widget_rpc | Primeira `run_widget_query` |
| 0012 | responsaveis_operacoes | `responsibles`, `operations`, N:N, colunas em `records` |
| 0013 | lead_email_index | Índice funcional de e-mail (lead relacionado) |
| 0014 | — | **Não existe** (número pulado) |
| 0015 | widget_rpc_extend | RPC: responsible/operation/related_lead/lead_time |
| 0016 | metas_operacoes | `goals`, aninhamento de operações, `widgets.settings`, `operation_subtree` |
| 0017 | dynamic_columns_and_formulas | Colunas do Bitrix + campos calculados (**duplicado**) |
| 0017 | widget_filter_type | Widget "filtro de período" + `dashboards.settings` (**duplicado**) |
| 0018 | field_applies_to | `field_definitions.applies_to` |
| 0019 | field_correspondences | Correspondências globais (campos unificados) |
| 0020 | widget_rpc_sources | RPC: campos `unified:<key>` |
| 0021 | widget_sources | `widgets.sources` + `split_by_source` |
| 0022 | field_label_overrides | Rótulos visuais autoritativos + visibilidade |
| 0023 | sync_jobs | Sync incremental/retomável |
| 0024 | user_preferences | Preferências por usuário × dashboard |
| 0025 | widget_rpc_title | RPC: expõe `records.title` |
| 0026 | dashboard_table_cells | Widget "Tabela editável" |
| 0027 | user_settings | Settings por usuário + visual_type `barra_horizontal` |
| 0028 | widget_rpc_ilike | RPC: operador `ilike` |
| 0029 | widget_field_filter_type | Widget "Filtro por campo" |
| 0030 | sync_jobs_trigger | Sync automático horário (`sync_jobs.trigger`) |
| 0031 | field_definitions_write_back | Flag `write_back` |
| 0032 | bitrix_writeback_queue | Fila de write-back |
| 0033 | entity_custom_values | Campos dinâmicos de responsável/operação |
| 0034 | widget_rpc_date_buckets | RPC: transforms month_name/month_year/... |
| 0035 | widget_rpc_weekday | RPC: transform weekday |
| 0036 | currencies | Moedas + taxas ano/trimestre |
| 0037 | visibility_by_responsible | `auth_responsible_ids`; visibilidade pelo vínculo vivo |
| 0038 | config_read_access | Configurações para gestor/vendedor |
| 0039 | widget_rpc_rate_date | RPC: dimensão sintética `@rate_date` |
| 0040 | widget_rpc_period | RPC: filtro sintético `@period` |
| 0041 | record_matches | `match_rules` + `record_matches` |
| 0042 | widget_rpc_match | RPC: campos do registro casado; `_widget_match_expr` |
| 0043 | field_definitions_metadata_readable | Leitura de metadados para todos |
| 0044 | field_definitions_allow_negative | Flag `allow_negative` |
| 0045 | field_definitions_calculado_agg | Tipo `calculado_agg` |
| 0046 | moeda_inherit | `currency_mode='inherit'` |
| 0047 | widget_rpc_period_custom | RPC: período por fonte/campos custom de data |
| 0048 | widget_rpc_bucket_filter | RPC: filtros rápidos por widget |
| 0049 | field_percent | Flag `show_as_percent` (**duplicado**) |
| 0049 | widget_rpc_count_nonempty | RPC: contagem ignora strings vazias (**duplicado**) |
| 0050 | widget_rpc_normalized_cond | RPC: operadores normalizados (eq_ci etc.) |
| 0051 | mock_data_reuniao | Fase 12: mocks + congelamento + backup |
| 0052 | widget_rpc_mock_rule | RPC: regra dos mocks |
| 0053 | mock_operacoes | Fase 13: operação nos mocks (+32 Outbound) |
| 0054 | widget_rpc_filter_sources | RPC: filtros segmentados por fonte |
| 0055 | widget_calc_note_shape_types | visual_type calculadora/nota/forma |
| 0056 | snapshots | Snapshots + RPC gêmea + `snapshot_refresh_copy` |
| 0057 | snapshots_mock_rule | Mocks entram sempre no dataset congelado |
| 0058 | mock_responsible_user_link | Mocks re-apontados ao responsável com `user_id` |
| 0059 | snapshot_default_period | `snapshots.default_period` |
| 0060 | data_sources | Fontes dinâmicas (catálogo) |
| 0061 | manual_records | `manual_entry` + policy de INSERT manual |
| 0062 | dashboards_kind | `dashboards.kind` (kanban) |
| 0063 | tasks | Tarefas + trava `locked` |
| 0064 | widget_kanban_agenda_types | visual_type kanban/agenda |
| 0065 | manual_records_bitrix | Criação manual com espelho no Bitrix |
| 0066 | comments_subtasks_global | Feed (comments), subtarefas, tarefas globais |
| 0067 | kanban_placements | Colunas "Personalizar" do kanban |
| 0068 | rls_initplan | Performance: helpers como InitPlan |
| 0069 | records_indexes | Performance: índices de `records` |
| 0070 | recalc_batch | Performance: `recalc_apply_updates` |
| 0071 | realtime_publication | Realtime em records/tasks/comments |
| 0072 | widget_rpc_min_max | RPC (par completo): agregações min/max |
| 0073 | widget_image_type | visual_type `imagem` |
| 0074 | webhooks | api_keys, endpoints, outbox, log de entrada; `audit_log.origin='api'` |
| 0075 | fonte_implementacao_bitrix | `fonte` (SOURCE_ID) curada + `implementacao` vira campo Bitrix (UF_CRM_1778094396888) |
| 0076 | moved_time_visivel | Reconcilia `bitrix_moved_time` (MOVED_TIME) em field_definitions: chave canônica + visível (par do bitrix-field-map v1.4) |
| 0077 | record_matches_match_perf | Performance: índices compostos `(record_a/b_id, created_at)` p/ a subconsulta `match:` (`_widget_match_expr`) |
| 0078 | sub_sources | Sub-fontes (`sub_sources`: fonte derivada de uma pai, filtrada) + `field_correspondence_members.source_key` (membro por source-key). Não recria as RPCs de widget |
| 0079 | source_timezone | `data_sources.timezone` (fuso IANA da origem; seed `Europe/Moscow` em leads/deals) — datetimes ingeridos normalizam p/ Brasília na entrada |
| 0080 | backfill_bitrix_tz | Backfill: reescreve datetimes com offset ≠ -03:00 das chaves datetime do Bitrix (Data Reunião lead/negócio, `bitrix_moved_time`) p/ horário de Brasília; `snapshot_records` fica como capturado |
| 0081 | non_working_days | Dias não úteis (feriados) — calendário global dos utilitários de dia útil (meta ideal/pace, businessDayAlign, previous_period_bd) |
| 0082 | sub_sources_custom_period_field | CHECK de `sub_sources.default_period_field` aceita também `custom:<field_key>` (campo personalizado de data). Não recria as RPCs de widget |
| 0083 | operations_filter | `operations.filter` jsonb (FILTROS DE PERFIL da operação — WidgetFilter[]); consumido no server pelo filtro de Operação (vínculo+perfil). Não recria as RPCs |
| 0084 | mock_fonte_inbound | Só dados: mocks Inbound (0051) ganham `custom_fields.fonte = "Formulário de CRM"` p/ satisfazer o predicado da sub `sqls` (regra 0052 não isenta predicados); Outbound intocados. Não recria as RPCs |
| 0085 | widget_rpc_brasilia_day | RPC (par completo): dia de BRASÍLIA no read side — bounds do `@period` em coluna do núcleo ancorados com `-03:00`, bucketing/unificados via `_widget_local_ts` (novo helper, 2 overloads) — **versão vigente** |
| 0086 | core_field_definitions | Seed idempotente das colunas do NÚCLEO como linhas `field_definitions` `source_system='core'` (overrides de exibição p/ a aba Campos; `pipeline` nasce selecao com os funis como options). Aplicar DEPOIS do deploy do código. Não recria as RPCs |
| 0087 | dashboards_status | Ciclo de vida de boards: `dashboards.status` (`active|archived|trashed`) + `archived_at`/`trashed_at` + índice. Lixeira purga em 14 dias (job `apply/pg-cron-purge-trash.sql`). Não recria as RPCs |
| 0088 | board_access | Acesso por PESSOA aos boards (`view/edit/blocked`) + helpers `auth_board_*`; policies de dashboards/widgets/células/placements recriadas. Não recria as RPCs |
| 0089 | organizations | MULTI-ORG: `organizations` (branding), `organization_members` (`is_org_admin` único por org), `app_owner`; triggers de proteção (GUC); helpers `auth_org_*`; seeds Zapper + owner. Aplicar 0089→0091 na MESMA janela, antes do deploy |
| 0090 | org_columns | `organization_id` (not null default Zapper) nas tabelas-raiz + índices + triggers de stamp + unicidades POR-ORG (field_definitions, field_correspondences, goals, sync_config PK, non_working_days PK). `data_sources.key`/`record_type` seguem globais |
| 0091 | org_rls | RLS org-scoped em todas as tabelas raiz (gate `auth_org_ids` prefixado, inclusive ramos admin); `auth_board_*` recriados com org. Não recria as RPCs de widget (SECURITY INVOKER herda tudo) |
| 0092 | org_roles_protections | `user_roles` confinada à própria org; papel `admin` só via org_admin (`auth_can_grant_admin`) |
| 0093 | org_provisioning | `seed_org_defaults` (core defs por org) e `delete_organization` (GUC + cascade; org inicial recusada) — EXECUTE só service role |
| 0094 | user_access_overrides | Overrides individuais (áreas de Configurações allow/deny; bases deny) + helpers `auth_denied_*`; recria data_sources/sub_sources/records select |
| 0095 | security_hardening | `search_path = ''` nas funções que faltavam (linter) + EXECUTE dos helpers `auth_*` revogado de `anon` (grant explícito a `authenticated`/service role antes do revoke de PUBLIC) |
| 0096 | ai_provider_config | Config de IA por ORG (provider/model/chave cifrada AES-GCM) p/ a geração DIRETA de dashboards via API (`lib/ai`). RLS SELECT só admin da org; escrita só service role. Não recria as RPCs |
| 0097 | snapshot_expires_at | TTL opcional do link público: `snapshots.expires_at` (NULL = sem expiração); enforcement fail-closed no viewer (`app/s/[token]`), sem tocar RPCs/policies |
| 0098 | dashboard_ai_sessions | Sessão persistida do painel "Editar com IA" no dashboard (turnos/chat/prévia/snapshot do Desfazer por usuário×board; RLS linha própria + org; trigger de stamp derivando a org do board) |
| 0099 | source_system_selecao | Só dados + provisioning: campo core "Base" (`source_system`) vira `selecao` por org (options = distintos ∪ bitrix/sheet_site/manual/csv; entra na whitelist `CORE_SELECT_CAPABLE`); `seed_org_defaults` re-emitida com a Base nascendo selecao. Não recria as RPCs |
| 0100 | linha_divisoria_type | `visual_type` 'linha_divisoria' no CHECK de `widgets` + backfill (forma + `settings.shape.kind` 'linha' → linha_divisoria). Não recria as RPCs |
| 0101 | responsible_canonical | `responsibles.canonical_id` (agrupamento de exibição: apelido → principal, reversível, grupo plano) + índice parcial + `auth_responsible_ids` redefinida devolvendo o GRUPO do vendedor. Não recria as RPCs de widget |
| 0102 | maintenance_analyze | Performance: função `maintenance_analyze()` (ANALYZE de records/record_matches, service role only) — o runner do sync a dispara ao concluir job volumoso. Não recria as RPCs |
| 0103 | custom_period_indexes | Performance: índices de expressão parciais p/ "Data Reunião" de lead/negócio (`custom_fields->>k`, prefix lexicográfico) + composto `(organization_id, record_type, source_created_at)`. Campos custom de período de outras fontes: runbook `apply/indices-periodo-custom.sql`. Não recria as RPCs |
| 0104 | widget_match_dynamic_sources | Parcerias: `_widget_match_expr`(`_snap`) resolvem a fonte de `match:` por lookup em `data_sources` (fallback builtins; `immutable`→`stable`) — bases dinâmicas casam em widget agregado. + índice `idx_records_type_synced` (auto-match incremental). Não recria o par principal |
| 0105 | widget_rpc_in_ci | Parcerias: op interno `in_ci` (pertencimento com a normalização do `eq_ci`) no PAR de RPCs — fusão de perfis de operação (multi-seleção/roll-up de parcerias). Corpos 0085 verbatim + ramo novo, espelhados |
| 0106 | source_auto_operations | Parcerias: tabela `source_auto_operations` (config de sub-operações automáticas por base; RLS espelha operations_write) + `operations.auto_source_record_id` (identidade da geração, unique parcial). Não recria as RPCs |
| 0107 | source_folders | PASTAS de bases (agrupamento de EXIBIÇÃO + ordem manual): tabela `source_folders` (uuid PK; RLS espelha data_sources_write) + `data_sources.folder_id` (FK on delete SET NULL)/`sort_order` + `sub_sources.sort_order`. Pasta nunca entra em consulta/engine. Não recria as RPCs |
| 0108 | org_theme | `organizations.theme` jsonb (`{ mode, accentColor }`; `{}` = padrões do app) — padrão visual da org (Configurações → Tema, org_admin); escolha individual em `user_settings` prevalece. Policies existentes cobrem a escrita. Não recria as RPCs |
| 0109 | automation_rules | Automações do kanban: tabela `automation_rules` (regra jsonb versionada; XOR widget/board; bookkeeping last_run/last_error/last_moved; RLS `auth_board_editable` + org; trigger de stamp derivando a org do dono) + `audit_log.origin` aceita `'automation'`. Não recria as RPCs |
| 0110 | data_sources_custom_period_field | CHECK de `data_sources.default_period_field` aceita também `custom:<field_key>` (espelho da 0082 das subs). Validação semântica na action; picker "só colunas com dados" em Registros → Bases. Não recria as RPCs de widget |
| 0111 | agenda_notes_task_time_end | Redesign da agenda: `tasks.due_time_end` (hora final opcional; CHECK exige `due_time`) + índice `idx_tasks_due (due_date, due_time)`; tabela `agenda_notes` (anotação do dia — org-scoped raiz, carimbo na action; SELECT org-wide, escrita autor/admin/gestor; sem anon) + publication realtime. Não recria as RPCs |
| 0112 | comp_plans | Remuneração variável: `comp_plans` (config jsonb versionado fail-closed; SELECT org-wide, escrita admin) + `comp_entries` (lançamentos por responsável×mês — inputs/overrides/computed/total, `mirror_record_id` p/ o espelho publicado; SELECT admin OU próprio grupo via `auth_responsible_ids()`, escrita admin). Raízes org-scoped com carimbo na action; sem anon; não recria as RPCs de widget |
| 0113 | field_options_source | `field_definitions.options_source` (check `in ('responsibles')`): campo `selecao` de dropdown VIVO — options reescritas pelo app com os responsáveis ativos principais (`refreshResponsibleOptionFields`; refresh no apply de preset, pós-sync e actions de Responsáveis). Não recria as RPCs |
| 0114 | org_features | Recursos SOB DEMANDA por org (config custom — hoje `remuneracao`): linha por org com jsonb de toggles; SELECT p/ membros, escrita SÓ service role (console /owner); seed liga `remuneracao` p/ a Zapper (`on conflict do nothing`). Gate de app em AREA_FEATURES + requiresFeature de preset. Não recria as RPCs |
| 0115 | comp_sheet_links | Export da Remuneração p/ Google Planilhas via Apps Script Web App (sem credencial Google no app): `comp_sheet_links` (vínculo durável usuário×escopo→planilha; RLS linha-própria) + `comp_sheet_export_tickets` (ticket single-use do handshake: token sha256, payload jsonb, consumed/completed; SEM policies — service role only). Não recria as RPCs |
| 0116 | sub_sources_ignore_period | `sub_sources.ignore_period` boolean (sub-base que NÃO respeita o filtro de período do dashboard; resolvido 100% no engine via pass-through `record_types` do wrapper 0054). Não recria as RPCs |
| 0117 | value_mappings | Mapeamentos de VALORES (de-para de classificação): entradas por org+domínio+`raw_norm` com `outputs` jsonb; domínios em código (`lib/mappings/domains.ts`), aplicação como espelho derivado em `custom_fields`, pendências em tarefa do org_admin; RLS select org / escrita admin. Seed `supabase/apply/seed-value-mappings.sql`. Não recria as RPCs |
| 0118 | value_mappings_origin | `value_mappings.origin` (`manual|seed|auto|ai`) — origem da entrada (badge; auto = classificador V5 portado, ai = assistente). Backfill pré-0118 → 'seed'. Não recria as RPCs |
| 0119 | mapping_domains | Domínios DINÂMICOS de reclassificação (aba Campos → Reclassificações): key (mesmo slug-check de `value_mappings.domain`), record_types[], campo cru + targets jsonb com categorias canônicas; registry efetivo = código ∪ banco (`lib/mappings/registry.ts`, fail-closed). RLS select org / escrita admin. Não recria as RPCs |
| 0120 | registros_populated_refs | Função `registros_populated_refs(record_type)` — colunas núcleo e chaves custom populadas (>=1 valor não-vazio, mocks fora), SECURITY INVOKER (RLS recorta por usuário); base das colunas dirigidas por dados da página /registros. EXECUTE só authenticated/service_role. Não recria as RPCs |
| 0121 | records_trash | LIXEIRA de registros (soft delete 30d): `records.deleted_at/deleted_by` + índice parcial + trigger `enforce_records_trash_guard` (admin-only) + `snapshot_records.deleted_at` (espelho morto); recria o PAR de RPCs (`deleted_at is null` espelhado), `snapshot_refresh_copy` e `registros_populated_refs`. Purga: `apply/pg-cron-purge-records-trash.sql` |
| 0125 | workflows | Workflow: `workflow_schemas` (esquema = formulário plano + passos, jsonb versionado com parse fail-closed; key imutável por org; select da org, escrita admin) e `workflow_runs` (auditoria POR PASSO; select admin ou própria linha, insert own-row). Segredo nunca entra: o esquema referencia a conexão pela chave do registry em código. Não recria as RPCs |

Nota (20/07/2026): o preset "Inbound" (`lib/presets/inbound.ts`, aplicado por
Configurações → Presets) semeia **DADOS**, não schema: linhas em `sub_sources`
(7), `field_correspondences`(+membros) (3), `field_definitions`
(`mrr_contrato`, calculado) e a chave `sql` no `sync_config.goal_metrics`.
Nenhuma migração envolvida; itens já existentes nunca são sobrescritos.
Idem (31/07/2026) para o preset "Remuneração Variável"
(`lib/presets/remuneracao-variavel.ts`): semeia `operations` (árvore
AEs/SDR-BDR), `comp_plans` (5 planos, identidade `config.presetKey`),
`field_definitions` (`adicional_ao_mrr`, `sdr_reuniao` com
`options_source='responsibles'`), `sub_sources` (`reunioes_qualificadas`) e
chaves `comp_*` no registry — tudo ensure-only pelo caminho de fábrica.

### 0122 / 0123 (22/08/2026) — auditoria de segurança

`0122_security_tenant_isolation.sql`: escrita de `roles`/`permissions`/
`role_permissions` vira service-role-only (escalada de privilégio entre orgs) e
`reuniao_freeze_backup` ganha RLS (única tabela sem tranca no schema).
`0123_currencies_por_org.sql`: `currencies`/`currency_rates` passam a ser
org-scoped (PK e FK compostas + policies do padrão 0091), `seed_org_defaults`
semeia o catálogo da org nova e as orgs existentes recebem o delas no backfill.
Detalhe e prova em [`seguranca.md`](./seguranca.md).

### 0124 (08/09/2026) — sessões do painel de IA da Operação

`0124_operacao_ai_sessions.sql`: `operacao_ai_sessions` guarda a conversa
persistida do painel de IA de `/operacao` — uma linha por (org, usuário,
ESCOPO), com `turns`/`chat`/`pending`/`undo_snapshot`. Espelha a 0098
(`dashboard_ai_sessions`) com duas diferenças que a natureza do lugar impõe:

- **`organization_id` está na PK** (`organization_id, user_id, scope`). O
  escopo é uma chave de registry em CÓDIGO ("remuneracao", "mapeamentos"), a
  mesma em toda org — sem a org na chave, um usuário multi-org veria em uma org
  a prévia e o snapshot de desfazer que gerou em outra, e os sobrescreveria. A
  RLS não pega isso: ele é membro das duas. Mesmo movimento da 0123 em
  `currencies`.
- **Sem trigger de stamp de org**: não existe linha-pai de onde derivá-la. A
  action carimba com `getActiveOrgId()` e o `with check` é a única muralha
  (padrão de `value_mappings`/`currencies`); por isso o gate do app falha ALTO
  sem org ativa, em vez de deixar a linha cair no default da org legada.

`pending` guarda o ALVO junto do JSON (a linha é por escopo, não por
plano/domínio) e `undo_snapshot` não tem FK de propósito — o alvo pode ser
excluído depois, e o restore responde amigável em vez de recriar algo por
baixo. RLS: linha própria + gate de org, `revoke all from anon`. Detalhe em
[`arquitetura.md`](./arquitetura.md) §4.22.

### 0125 (08/09/2026) — Workflow: esquemas de automação

`workflow_schemas` + `workflow_runs` (detalhadas em §3.5). Duas decisões que a
migração fixa:

**Segredo não entra no banco.** O `definition` referencia a conexão pela CHAVE
do registry em código (`"bitrix_webhook"`), que resolve para um getter tipado
de `lib/env.ts`. Guardar ali o NOME da variável faria o executor rodar
`process.env[<string gravável por admin>]` — leitura arbitrária do ambiente do
servidor (`SUPABASE_SERVICE_ROLE_KEY`, `KEY_ENCRYPTION_KEY`) por quem edita um
esquema. As chaves seguem nas Environment Variables do deploy.

**Sem trigger de stamp de org.** Não há linha-pai de onde derivar: a action
carimba com `getActiveOrgId()` e o `with check` é a única muralha — padrão das
tabelas-raiz sem pai (`value_mappings` 0117, `operacao_ai_sessions` 0124). O
gate do app falha ALTO sem org ativa.

A escrita é assimétrica de propósito: **select** de `workflow_schemas` vale
para toda a org (quem EXECUTA o formulário precisa do esquema, e a área
`workflow` não tem gate de papel), **escrita** é admin. Em `workflow_runs`,
insert é own-row e select é admin OU própria linha — o `input` guarda dados de
contato de um lead alheio.
| 0126 | workflow_trigger_surface | `workflow_schemas.trigger_kind` (`form`\|`automacao`) e `show_card`: o gatilho decide a SUPERFÍCIE — formulário tem página própria (`/operacao/f/<chave>`) e card em Operação; automação não tem tela. Índice parcial do caminho quente (montar os cards por request). Não recria as RPCs |
| 0127 | automation_source_scope | `automation_rules.source_key`: a regra pode ter uma BASE como universo, sem quadro. CHECK de dono único vira três; RLS ganha o ramo `source_key is not null and auth_has_role('admin')` (não há quadro de onde derivar `auth_board_editable`); o trigger de stamp de org da 0109 já cobre pelo `coalesce`. (Tabela renomeada logo depois, na 0128.) Não recria as RPCs |
| 0128 | rename_automation_rules | `kanban_automations` → **`automation_rules`** (+ índices, constraint, triggers, função de stamp e policy renomeados). O escopo de Base da 0127 tornou o nome antigo mentiroso. A ROTA do tick (`/api/kanban-automations/tick`) NÃO muda: o pg_cron já agendado aponta para ela. Não recria as RPCs |
| 0129 | task_automation_link | `tasks.automation_rule_id` + índice ÚNICO PARCIAL `uq_tasks_open_per_automation` em `(automation_rule_id, record_id) where completed_at is null`: no máximo UMA tarefa ABERTA por regra × registro. É a trava da ação `create_task` — o tick roda a cada minuto e `set_field` (idempotente por comparação) não tinha esse problema. Não recria as RPCs |
| 0130 | workflow_run_triggers | `workflow_runs` ganha `trigger_record_id`, `automation_rule_id`, `mode` ('real'\|'simulado'), `payload_hash` e `released_at`; `status` aceita `'iniciado'` (execução reivindicada sem desfecho); índice ÚNICO PARCIAL `uq_workflow_runs_per_automation` em `(automation_rule_id, trigger_record_id, mode, payload_hash) where released_at is null`. É a trava da ação `run_schema`: esquema IRREVERSÍVEL usa `payload_hash = ''` (uma execução por registro, para sempre), esquema REPETÍVEL guarda o hash da entrada (reexecuta só quando o que seria enviado muda). `released_at` é a retentativa MANUAL. Não recria as RPCs |
| 0131 | record_attributes | Funcionalidade de Operação pendurada num registro (`attribute_key` vem do registry em CÓDIGO, `lib/attributes/registry.ts`). `status='pausado'` MANTÉM a participação e só interrompe a produção da automação — excluir é outra ação. RLS: leitura transitiva (quem vê o registro), escrita = admin/gestor OU o responsável do registro. Único `(record_id, attribute_key)` |
| 0132 | task_series | `tasks.series_key` + `tasks.series_occurrence` e o índice ÚNICO PARCIAL `uq_tasks_series_occurrence` em `(automation_rule_id, record_id, series_occurrence)`: uma tarefa por OCORRÊNCIA. Sem `where completed_at is null` de propósito — a 3ª quinzena vence tenha ou não a 2ª sido feita (é a diferença para a trava do `create_task`, 0129). A ocorrência é DERIVADA de `floor((hoje-âncora)/cadência)`, nunca contada. `series_settings` guarda as EXCEÇÕES de cadência e o liga/desliga por recorte (registro, responsável ou campo); escrita admin/gestor |
| 0133 | tree_nodes | Guarda SÓ o que não é derivável: o nó livre (anotação digitada na árvore, que faz o mapa mental existir) e a EXCEÇÃO de parentesco (o nó arrastado, que vence a forma escolhida). Tarefas, comentários e alterações NÃO viram linha — são lidos ao vivo. RLS: escopo de registro é transitivo, escopo livre é da org |
| 0134 | widget_tree_type | `widgets_visual_type_check` recriado com `'tree'` (precedente da 0100 — o CHECK é sempre recriado inteiro). Config em `widgets.settings.tree`; os nós vivem na 0133 |
| 0135 | audit_field_history | Só um índice: `(record_id, field, changed_at desc)` em `audit_log`. Torna barata a pergunta "quando ESTE campo mudou pela última vez", que é a âncora `field_changed` da série (0132) e a condição de tempo do motor 0109. A primeira versão lia `records.field_modified_at` — e aquilo é o marcador de "editado LOCALMENTE, proteja do sync" (`isProtected`), vazio para todo campo vindo do Bitrix: a série nunca tinha de onde contar. **Nunca mande o sync carimbar `field_modified_at`** (marcaria todo campo sincronizado como protegido e o sync pararia de atualizar). O `idx_audit_record` existente é `(record_id, changed_at desc)` e não recorta por campo. Não recria as RPCs |
| 0136 | task_bitrix_activity | `tasks.bitrix_activity_id` (+ único parcial) — sem id externo o dreno criaria a mesma atividade a cada rodada e não daria para fechar lá a tarefa concluída aqui. `data_sources.bitrix_activity_owner` ('deal'\|'lead'\|null) é o nível mais GERAL da cascata de configuração (Base → automação/série → tarefa); NULL = desligado, o estado de toda Base existente. `bitrix_task_queue` (pending/done/error, `attempts`, `last_error`) drenada pelo tick para `crm.activity.add/update` — a `bitrix_writeback_queue` não servia: `entity` tem CHECK ('deal','lead'), `record_id` é NOT NULL com FK para `records`, o dreno é fixo em `crm.*.update` e ela modela atualização de CAMPO, sem devolver id. Único parcial `(task_id, op) where status='pending'`. Escrita só service role; select admin da própria org. Não recria as RPCs |
| 0137 | bitrix_two_way | `tasks.occurrence_noun` (como esta ocorrência da série se chama na Tree; NULL herda a série, e ela o padrão do sistema) e `comments.bitrix_comment_id` + único parcial — é ele que impede o comentário que NÓS criamos de voltar como uma segunda anotação. A fila `bitrix_task_queue` ganhou `target` ('task'\|'comment', default 'task' para as linhas da 0136 não mudarem de significado), `comment_id`, as ops `delete`/`comment_add` (CHECK recriado inteiro, precedente 0134) e `task_id` ANULÁVEL com `on delete set null`: a ordem de exclusão precisa sobreviver à tarefa, e com o cascade da 0136 enfileirar antes de apagar sumia com a própria ordem. Índices parciais próprios por `activity_id` e por `comment_id` — o `uq_task_queue_pending` é `(task_id, op)` e NULL não casa com NULL num índice único. `idx_tasks_open_mirrored` torna barata a pergunta "quais registros têm tarefa aberta espelhada", que é quem se confere FORA do período (concluir uma atividade não mexe no DATE_MODIFY do negócio). Não recria as RPCs |
| 0138 | series_open_task_index | Recria `uq_tasks_open_per_automation` acrescentando `series_occurrence is null` ao predicado. As duas travas guardam coisas diferentes e estavam se atropelando: a da 0129 é "uma tarefa ABERTA por vez" (`create_task`), a da 0132 é "a N-ésima ocorrência aconteceu uma vez na vida" (`create_task_series`, várias abertas lado a lado de propósito). Sem o recorte, a da 0129 vencia sobre a da 0132 e reduzia toda série a UMA tarefa aberta por registro — cada rodada do tick tentava inserir as demais e todas batiam em 23505, tratado como no-op pelo executor: invisível na aplicação, dezenas por minuto no log do PostgREST. Nenhuma linha muda; não recria as RPCs |
| 0139 | series_snooze_and_ai_threads | Duas coisas do mesmo caso. (a) `series_settings.snooze_until date`: ADIAR a sequência, que é diferente de encerrá-la (0132) e de pausar o atributo (0131). A linha com `active = false` MAIS `snooze_until = D` vale como "desligada ATÉ D" — a travessia de liga/desliga de `resolveCadence` já tratava o `active = false` e só ganhou a condição `hoje < snooze_until`, então `occurrencesToOpen` e o tick ficam INTOCADOS: a série volta sozinha porque a exceção expirou, não porque alguém a religou (uma rodada perdida nunca deixa um registro adiado para sempre). Coluna, e não tabela nova, porque é o mesmo recorte org × série × escopo, e o `uq_series_settings_scope` é o que impede duas decisões conflitantes sobre o mesmo registro. `snooze_until` sem `active = false` não significa nada. (b) `tree_ai_threads`: as CONVERSAS com a IA a partir de um comentário da Tree. Molde da 0124, com uma diferença — lá a chave é o ESCOPO (uma sessão por tela), aqui são VÁRIAS simultâneas por usuário (comentar no próximo registro enquanto a análise do anterior roda), então `id` próprio em vez de PK composta pelo alvo. `turns`/`chat`/`pending` no servidor pelo mesmo motivo da 0098: nada bruto viaja do cliente, e a proposta esperando confirmação sobrevive a um F5. RLS linha-própria + org, sem trigger de stamp (a action carimba com `getActiveOrgId()`). Não recria as RPCs |
| 0140 | sheet_push_sweep | Varredura do push da planilha "Estudo de Fechamentos". O adapter (`lib/sync/sheets/adapter.ts`) é upsert puro: sabe o que CHEGOU, nunca o que SUMIU — apagar uma linha da aba Site não tinha efeito nenhum aqui. O obstáculo era de ENQUADRAMENTO: o Apps Script fatia o envio em chunks de ≤500 linhas e cada chunk é um POST separado, então nenhum request isolado vê a planilha inteira. Daí `sync_push_runs` (um id por execução do script, `chunks_expected` × `chunks_seen`, `rows_seen`, `poisoned`) e `sync_push_seen` (as chaves naturais que cada chunk depositou): o ÚLTIMO chunk fecha o quadro e dispara `sheet_push_sweep`, que manda para a Lixeira (0121) o que não veio. `chunks_seen` é ARRAY e não contador — chunk reenviado não fecha o quadro duas vezes; `poisoned` é estado absorvente e marca o push cujo conjunto visto está incompleto. Fail-closed pela ESTRUTURA: chunk que falha faz a rota responder não-2xx, o `.gs` aborta os seguintes, o último nunca chega e nada é varrido. Mais três recusas: quadro incompleto, push sem linhas e TETO (`p_max_ratio`, 10% por padrão, piso `p_min_rows`) — planilha truncada ou filtrada por engano nunca zera o histórico. `p_dry_run` é TRUE por padrão: a rodada calcula e reporta sem escrever. A função é `security definer` porque o `set_config('app.allow_protected_change','on',true)` precisa viver DENTRO dela: enviar à Lixeira é UPDATE de `deleted_at`, o trigger `enforce_records_trash_guard` (0121) exige `auth_has_role('admin')` — falso no service role — e o GUC não é setável pelo PostgREST de fora, porque cada statement é sua própria transação (precedente: `delete_organization`, 0093). Afrouxar o trigger para um papel de sync enfraqueceria a invariante 30 em TODOS os caminhos. Acompanha `sync_push_record_chunk` (upsert + append atômico do chunk) e `sync_push_purge_stale` (push parcial deixa lixo). Mock, registro de outra org e linha já na lixeira ficam de fora. Ambas as tabelas com RLS ligada e ZERO policies (service role only, padrão 0115). **Não recria as RPCs de widget** — a lixeira já entra em `run_widget_query`/`_snapshot` desde a 0121, então o varrido some das consultas sem tocar em SQL de widget |
| 0141 | ui_prefs | Duas colunas para a personalização da INTERFACE. (a) `organizations.ui_prefs jsonb` — molde da 0108 (`organizations.theme`): `{ values, locked[], operacaoDescriptions }`. `values` é o padrão da org para a disposição do hub/Operação e da barra lateral; `locked` são as chaves cuja personalização a org travou (enquanto travada o valor da org vence o override do usuário, SEM apagá-lo — destravar devolve cada um à sua escolha); `operacaoDescriptions` sobrescreve o texto dos cards de módulo, cujo catálogo é CÓDIGO e indeletável. A resolução das três camadas (padrão do app → org → usuário) vive só em `lib/config/ui-prefs.ts`. "Aplicar a todos" é outra operação e APAGA o override dos membros: `user_settings` é own-row na RLS e não tem `organization_id`, então a limpeza roda com service role e escopo EXPLÍCITO vindo de `organization_members` da org ativa. (b) `dashboards.description text` — a descrição exibida (opcionalmente) no card do hub. COLUNA e não chave de `settings`: `updateDashboardSettings` sobrescreve aquela coluna inteira, toda chave nova em `DashboardSettings` exigiria entrada no dicionário exaustivo de `settings-docs.ts`, e descrição é propriedade do board, não configuração de render — como coluna fica naturalmente fora do contrato de import/export da IA. Nenhuma policy nova: as de `organizations` e `dashboards` já cobrem as colunas. Os TOKENS DE TEMA (conjunto curado de cores por modo) não pedem migração — moram em `organizations.theme.tokens` e `user_settings.settings.themeTokens`, ambos jsonb já existentes. Não recria as RPCs |
| 0142 | manual_base | A BASE MANUAL: números DIGITADOS que se misturam aos registros nas fórmulas. `manual_series` é o DADO nomeado (a `key` é o `<chave>` do ref `manual:<chave>` que as fórmulas citam — o rótulo é editável, a chave não: mudá-la orfanaria em silêncio toda fórmula gravada, mesma razão do `presetKey`) e `manual_entries` são os LANÇAMENTOS (valor, período próprio em colunas `date` — o lançamento tem dia, não instante — e responsável/operação opcionais). Vários lançamentos do mesmo dado SOMAM. O índice único `(organization_id, series_id, period_start, period_end, responsible_id, operation_id) nulls not distinct` é a trava que transforma "relançar a tabela do mês" em ATUALIZAÇÃO em vez de contagem dobrada, na mão e pela IA; `nulls not distinct` porque "sem operação" é UMA atribuição, não infinitas. A base é global por organização porém OCULTA — não é linha de `data_sources`, não tem `record_type` e nunca entra em `widgets.sources` —, então **não recria as RPCs de widget**: toda a resolução é no engine (invariante 41). RLS: leitura para qualquer membro da org; escrever LANÇAMENTO pede `edit_record_values` (o mesmo gate dos registros manuais, que é a analogia mais próxima); EXCLUIR um DADO é admin, porque leva os lançamentos junto e deixa fórmulas órfãs. `snapshot_manual_series`/`snapshot_manual_entries` são os espelhos CONGELADOS (decisão de produto: o link compartilhado é um retrato) preenchidos por `snapshot_refresh_copy`, recriado inteiro — ele não é RPC de widget, então a invariante 1 não é acionada; o congelamento copia a base da org do dashboard SEM aplicar as restrições do snapshot, que recortariam para fora todo lançamento não atribuído. `manual_base_ai_sessions` guarda a conversa do assistente com a ORG NA PK (`organization_id, user_id`), precedente da 0124: sem a org na chave, um usuário multi-org veria numa organização a prévia gerada na outra, e a RLS não pega isso — ele é membro das duas. Fecha recriando o CHECK de `widgets.visual_type` inteiro com `'base_manual'` (precedente literal da 0134) |
| 0143 | manual_families | FAMÍLIAS da Base manual: o MESMO número repartido, e a regra que impede contá-lo duas vezes. `manual_families` é o EIXO ("Canal") — da ORGANIZAÇÃO e reutilizável, porque a dimensão `manualdim:<chave>` tem UM significado no dashboard inteiro e é isso que permite um gráfico repartir dois dados diferentes pelo mesmo eixo; `manual_family_members` são os valores dele (`sort_order` é a ordem das barras); `manual_series_families` é o DADO DECLARANDO quais famílias usa; e `manual_entries.coords jsonb` é a COORDENADA de cada lançamento. O **nível** de um lançamento é o CONJUNTO de famílias que ele endereça (as chaves de `coords`), e a regra é **níveis NUNCA somam entre si** (`lib/manual-base/levels.ts`): total 1000, margem por canal 500+500, margem por responsável 200+400+350+50 e cruzamento 100+250+150 são QUATRO LEITURAS DO MESMO 1000 — somá-las daria 3500. Quatro coisas são load-bearing. (a) `coords` é jsonb e **entra no índice único** `(organization_id, series_id, period_start, period_end, responsible_id, operation_id, coords) nulls not distinct`: o jsonb normaliza ordem de chaves, espaços e duplicatas, então ele mesmo é a forma canônica e `ON CONFLICT (…, coords)` infere o índice — não existe coluna denormalizada com dever de espelho entre SQL e TypeScript, e a história do UPSERT da 0142 ("relançar a tabela do mês ATUALIZA") sobrevive intacta. (b) `coords` tem DUAS formas de vazio e a distinção é a feature inteira: chave AUSENTE = não endereça a família (outro nível); valor `null` = endereça o RESIDUAL dela ("50 sem responsável direto" é um grupo de 50, não a ausência de informação) — e `'{"resp":null}'::jsonb` ≠ `'{}'::jsonb`, então o índice os separa sem nenhum sentinela de texto. (c) `coords not null default '{}'` ⇒ toda linha existente entra no nível ∅ e a unicidade não muda para ninguém: **zero migração de dados**, e NADA de inferir nível a partir de `responsible_id is not null` (mudaria o número de bases já em uso) — quem opta pelo modelo hierárquico é a DECLARAÇÃO, explícita. (d) as duas FKs CONTINUAM no índice (nível ∅ atribuído ao Paulo e à Gabriella são slots distintos), e as famílias EMBUTIDAS `responsavel`/`operacao` — constantes em `lib/manual-base/families.ts`, registry em CÓDIGO no molde do `loadMappingDomains` da 0119, por isso sem linha a semear por org — usam essas colunas como ESPELHO da coordenada, o que mantém a projeção sobre as dimensões de registro e o dobramento apelido→principal (0101) funcionando sem tocar em `buckets.ts`. RLS espelha a 0142: ler é de qualquer membro da org, escrever pede `edit_record_values`, e **excluir uma FAMÍLIA é admin** (leva os membros junto e deixa `coords` órfãs) enquanto excluir um MEMBRO é `edit_record_values` com bloqueio em uso na action. `snapshot_manual_families`/`snapshot_manual_family_members`/`snapshot_manual_series_families` + a coluna `coords` no espelho de lançamentos são o congelamento, por `snapshot_refresh_copy` recriado inteiro (ele não é RPC de widget — a invariante 1 não é acionada); snapshot capturado ANTES da 0143 tem famílias vazias, então um eixo de família nele degrada para "—", que é a consequência correta de "o link é um RETRATO". **Não recria as RPCs de widget** (invariante 1): eixo de família é resolvido 100% no ENGINE, e uma dimensão `manualdim:` nem chega ao payload — ela CURTO-CIRCUITA a consulta de registros, porque nenhum registro é atribuível a um membro de família e repetir a contagem por membro dobraria o subtotal |
| 0148 | tree_root | `tree_nodes` ganha a GEOMETRIA da visualização Root — `offset_x`/`offset_y` (deslocamento RELATIVO ao slot calculado, somado ao dos ancestrais: arrastar um galho leva o subgalho) e `direction` (`h`\|`v`, null = padrão do widget) —, a ANOTAÇÃO-etapa (`status` `pendente`\|`concluida`; null = texto livre) e `is_goal` (o Resultado esperado). Numa linha de exceção (`node_ref`), `parent_ref` null passa a ser "sem exceção de pai" (só geometria); `'-'` segue "raiz". No escopo `livre`, `kind='task'` + `ref_id` pendura uma tarefa no mapa (`uq_tree_nodes_map_task`, uma vez por mapa). RLS da 0133 INTOCADA |
| 0149 | indicators_tree_ops | (a) `indicators`: o CATÁLOGO de indicadores — `key` (= `goals.metric`, única por org, imutável na prática), `label`, `description`, `unit` (`moeda\|quantidade\|percentual\|numero`), `rollup` (`soma\|ultimo\|media\|nenhum`), `direction` (`maior_melhor\|menor_melhor`), `tolerance_pct`, `owner_responsible_id`, `realized jsonb` (fórmula agregada + bases + recorte; null = só meta), `sort_order`, `preset_key`. RLS: leitura da org, escrita admin. O realizado é avaliado só no engine (`runCalculatedWidget`). (b) `tree_nodes.kind` aceita `indicator`/`plan`/`ritual`, + `payload jsonb` e `preset_key` (índice único por mapa — identidade do seed ensure-if-absent do preset). (c) `tasks.ritual_node_id` + `ritual_occurrence` com `uq_tasks_ritual_occurrence` (sem `completed_at is null`: a N-ésima ocorrência acontece uma vez). (d) CHECK de `widgets.visual_type` recriado com `'metas'`. RLS de `tree_nodes`/`tasks` INTOCADAS. Não recria as RPCs de widget |
| 0150 | tree_node_size_display | O que o preset Metas 4T26 deixou fixo vira DADO. (a) `tree_nodes`: `width`/`height` (tamanho do cartão redimensionado na Root; null = automático; CHECK 120–1600 × 60–1600), `display` jsonb (objeto — `kindBadge` "show"/"hide" no modo Apresentar e `tone`, a cor do cartão; parse fail-closed em `lib/tree/display.ts`) e `due_date` date (prazo PRÓPRIO da anotação; antes ela exibia a data de criação, o dia do apply do preset, sem edição). Valem para nó próprio e para a exceção de fato derivado (`node_ref`), no regime da geometria da 0148; RLS da 0133 intocada. (b) `indicators.attention_pct` (0–100): até quanto de desvio o status é "Atenção"; null = 2× a tolerância (o de sempre). Loaders com fallback de colunas enquanto a migração não foi aplicada. **Não recria as RPCs de widget** — a fonte do realizado própria e as metas da Tabela Livre (que absorveu a Tabela de metas; o tipo 'metas' segue na CHECK como legado convertido na leitura) se resolvem no engine |
| 0151 | tick_change_gate | Redução do LOG INGESTION do Supabase sem mudar comportamento (~64% das requisições eram dos dois crons de minuto, 24h por dia, para chegar à mesma conclusão — só ~20 dos 1.440 minutos do dia tinham mudança de dado). (a) `data_change_seq` (sequence — sem lock, zero contenção) avançada por `bump_data_change_seq`, trigger STATEMENT-level `trg_bump_data_change_seq` em toda tabela que o tick lê (lista = `TICK_GATE_TABLES` de `lib/ticks/gate.ts`, fiscalizada por `gate.test.ts`); em `automation_rules` é row-level e só nas colunas de CONFIGURAÇÃO (o bookkeeping `last_run_at`/`last_error`/`last_moved_count` não acorda o tick). (b) `tick_gates` (service-role-only, sem policies) + `tick_gate_begin(key, today, max_age)` / `tick_gate_commit(key, seq, today)`: UMA requisição por tick ocioso; roda quando a seq mudou, o dia de Brasília virou, há confirmação pendente (a rodada anterior viu mudança — cobre writer que avançou a seq antes de commitar) ou a última rodada completa tem > 60 min; `checked_at` é o "Última execução" da UI. (c) `sync_tick_state(stale_before, stale_error)`: takeover de job preso + job em andamento + último reconcile automático + "há pendência nas filas" numa ida. (d) `activity_inbound_owners(max)`: os donos da leitura de volta do Bitrix numa ida. (e) `session_context()` SECURITY INVOKER: papéis + permissões + memberships (com a org) numa ida — as RLS valem como nas 4 consultas que substitui. Todas com fallback no app (RPC ausente ⇒ caminho antigo). **Não recria as RPCs de widget** |
| 0152 | tree_inbound_activation | `activity_inbound_owners` derrubada e recriada com a coluna `tree_activated_at` (a data de ativação do Tree: `record_attributes.config.activatedAt`, senão `created_at`). Base do corte da leitura de volta: atividade CRM_TODO concluída só é importada se a conclusão for de até 30 dias antes da ativação. Sem tabela nova: o estado da carga inicial (`inboundLoad`) vive no `config` jsonb do atributo. **Não recria as RPCs de widget** |
| 0153 | widget_filter_record_id | `run_widget_query` e `run_widget_query_snapshot` recriados byte a byte a partir da 0121 com UMA linha diferente nas duas (invariante 1): o ramo de FILTRO aceita `id` além de `v_allowed_cols`. É o que deixa o engine entregar o filtro "Tem tarefa" como `id in (<registros>)` (lib/tasks/task-filter-resolve.ts). `id` NÃO entra em `v_allowed_cols` — dimensão e métrica por id seguem recusadas. **Nenhuma lógica de tarefa no RPC** |
| 0154 | tasks_read_only | `tasks.read_only boolean not null default false` + trigger `trg_tasks_read_only` (`enforce_tasks_read_only`, BEFORE UPDATE OR DELETE): usuário autenticado (`auth.uid()` não nulo) não altera nem exclui tarefa com `read_only` — é a atividade CONCLUÍDA que nasceu no Bitrix, importada pela leitura de volta/descoberta. Service role passa; exclusão em CASCATA (purga de registro) passa por `pg_trigger_depth() > 1`. O cursor da descoberta vive em `sync_config` (`bitrix_activity_discovery`), sem tabela nova. **Não recria as RPCs de widget** |
| 0155 | bitrix_spa_sources | Processos Inteligentes do Bitrix como Bases: `data_sources.bitrix_entity_type_id` (+ único parcial por org), `bitrix_spa_config`, `bitrix_spa_loaded_at`; tabela `sync_source_requests` (triagem: solicitar → ajustar → aprovar; RLS admin da org); `data_sources.bitrix_activity_owner`, `bitrix_task_queue.owner_entity` e `bitrix_writeback_queue.entity` passam a aceitar `dynamic_<id>`. Nenhuma coluna nova em `records` (item SPA usa `source_id` prefixado `<tipo>:<id>`). **Não recria as RPCs de widget** |
| 0156 | source_fields | ESQUEMA POR BASE: tabela `source_fields` (`core:<coluna>` = perfil do núcleo; `custom:<key>`; rótulo/ordem/visibilidade por Base; origem e ciclo de vida) com RLS da org (escrita `manage_field_definitions`) e BACKFILL idempotente (`applies_to` declarado ∪ chaves preenchidas ∪ núcleo preenchido; `calculado_agg` fora; campo "global" sem dado na Base NÃO entra). Triggers `_source_fields_from_def`/`_source_fields_for_new_source` mantêm o lado custom; `options` guarda as fases declaradas; `source_field_fill` dá o % preenchido. `registros_populated_refs` recriada (corpo da 0121) contando `closed` só quando TRUE. Resolvedor `lib/records/base-schema.ts`; sem a tabela o app cai no legado. **Não recria as RPCs de widget** |
| 0157 | widget_images | Imagens ENVIADAS do widget Imagem: tabela `widget_images` (RLS por org; insert exige `auth_board_editable`) + bucket privado `widget-images` (2 MiB; png/jpg/webp/gif). Substitui a URL externa; `settings.image.assetId`. **Não recria as RPCs de widget** |
| 0158 | widget_filter_or_group | `run_widget_query` e `run_widget_query_snapshot` recriados a partir da 0153 com as MESMAS linhas acrescentadas nas duas (invariante 1): filtro GRUPO OU `{field:"@or", op:"or", value:[alternativas]}`. O grupo é ACHATADO antes do laço de filtros — cada alternativa passa pelo MESMO laço (todos os operadores/ramos valem dentro do grupo, sem duplicar SQL) marcada com `__or_tag`, e as partes de WHERE que ela gera são recolhidas em vez de irem para o E; depois do laço cada grupo vira UMA parte `(alt1 or alt2 …)` com o pass-through por fonte do próprio grupo. Alternativa sem predicado ⇒ grupo neutro; um nível só (grupo aninhado ergue exceção). Sem `@or` no payload, SQL byte-idêntico ao da 0153. Só o predicado de SUB-BASE o produz (`lib/widgets/or-filter.ts`) |


### 0157 — Imagens enviadas do widget Imagem

- `widget_images`: id (UUID imutável = versão do arquivo), organização,
  dashboard de origem (`on delete set null`), `object_path` único, `mime_type`
  (png/jpeg/webp/gif — SVG fora), `byte_size` (até 2 MiB), autor. RLS: leitura
  por org (`auth_org_ids()`); insert só em nome próprio, na org do board e com
  `auth_board_editable`; delete só do autor. Sem policy `anon`.
- Bucket PRIVADO `widget-images` (2 MiB, mesmos mimes). Path
  `org/usuário/dashboard/uuid.ext`; leitura exige a linha de `widget_images`.
- O widget guarda `settings.image.assetId`. Servido por
  `/api/widget-images/<id>` (logado) e `/s/<token>/img/<id>` (service role,
  valida o token e a referência no `config` congelado). **Não recria as RPCs de
  widget.** Órfãos não são coletados automaticamente.

### 0145 — Miniaturas persistentes de dashboards

- `dashboard_preview_images`: PK `(dashboard_id,user_id)`, organização,
  revisão estrutural, versão UUID da imagem, epoch de acesso, object_path,
  byte_size (até 40.000), dimensões da viewport e captured_at. NÃO armazena
  imagem/base64. RLS exige usuário atual, org, board visível/não excluído e epoch
  atual. Não há writes diretos do cliente.
- Bucket privado `dashboard-previews`: só WebP, máximo 40.000 bytes. Path
  `org/user/dashboard/uuid.webp`; leitura exige metadado ainda autorizado.
- `publish_dashboard_preview`: único writer, deriva org/usuário da sessão,
  valida revisão e epoch sob lock, verifica objeto e troca pointer em uma
  transação. Revisão repetida/antiga não sobrescreve imagem pronta. Função
  sem EXECUTE para anon/public; não altera `dashboards.updated_at`.
- `dashboard_preview_access_epoch`: singleton, somente leitura autenticada.
  Triggers de ACL/associação invalidam capturas após revogação, mesmo quando
  o board continua visível. Atualizações comuns de dados não invalidam.
- Arquivo anterior é removido após publicação; upload recusado é descartado.
  Em falhas de cleanup, remover objetos órfãos do bucket apenas após comparar
  `object_path` com metadados (nunca apagar o arquivo referenciado).
