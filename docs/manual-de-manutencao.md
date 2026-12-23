<!-- Versão: 1.51 | Data: 22/12/2026 -->
<!-- v1.51 (22/12/2026): §4.7 — Remuneração: pagar um registro como adicional da
     comissão, com conta e motivo próprios perto do bônus. -->
<!-- v1.50 (22/12/2026): §4.7 — Remuneração: a escolha pode valer só para a
     comissão, sem mexer na meta nem nos indicadores. -->
<!-- v1.49 (22/12/2026): §4.7 — Remuneração: registro que não deve contar no
     mês, ou que deve contar em outro. -->
<!-- v1.48 (11/10/2026): §4.6 — Processos Inteligentes do Bitrix (0155):
     triagem "Novas bases de Sync", carga inicial, write-back e atividades;
     ligar as atividades dos LEADS (runbook enable-lead-activities.sql). -->
<!-- v1.47 (01/10/2026): §4.18 — Apresentar v2 (menu ⋮, preparação dos
     slides) e preset de metas v2 (reaplicar para o novo layout). -->
<!-- v1.46 (01/10/2026): §4.18 — preset de metas (seções de dados),
     catálogo de Indicadores, rituais da Tree e modo Apresentar. -->

### Atualização do Workspace (0144)

**Regressão de layout das prévias:** `tests/preview-layout.browser.test.tsx`
renderiza BoardGrid/Card/CardHeader/DashboardPreview reais com imagens de teste
e compila `app/globals.css` via Tailwind. Valida largura da imagem, títulos e
cards quadrados em 1335, 1024 e 390px. O CI executa no job e2e após instalar
Chromium (`PREVIEW_BROWSER_TEST=1`). Localmente, defina
`PREVIEW_BROWSER_EXECUTABLE` com o caminho do Chrome e rode
`npx vitest run tests/preview-layout.browser.test.tsx --maxWorkers=1`.
`PREVIEW_BROWSER_OUTPUT` opcional salva screenshot e medidas. A coluna do grid
deve ser explícita: `justify-center` com coluna auto encolhe a imagem e zera
a largura do título por causa do containment do CardHeader.

**Prévias prontas (0145):** aplicar `0145_dashboard_preview_images.sql` antes
 do frontend. Ela cria metadados, epoch de acesso, RPC de publicação e bucket
 privado WebP. Nenhum binário vai para a tabela da aplicação. Não tornar o
 bucket público nem criar policy anon. O cleanup de arquivos substituídos usa
 service role SOMENTE para caminhos derivados do usuário autenticado.

Carga inicial automática: abrir a visualização Prévia do Workspace. Imagens
ausentes são preparadas pela conta autenticada, uma por vez, perto da área
visível. Não exige edição nem visita ao dashboard. `/preparar-previas`
continua opcional para manutenção da própria conta. Também aceita JSON de
miniaturas prontas (`viewerEmail`, `capturedAt`, `previews` com dashboardId,
image WebP data URL, width, height e format: `tabs-v2`). Não importar captura de administrador
para vendedor. Import rejeita conta diferente e dashboard alterado depois da
captura. Repetir por contexto de acesso; o escopo conservador é por usuário,
porque papéis iguais não garantem os mesmos registros/overrides.

Imagens prontas são quadradas (560×560), com recorte superior esquerdo da
janela inicial a partir das abas, sem título/voltar, em zoom normal, até 40 KB.
O card inteiro também é quadrado. O formato `tabs-v2` é exigido no upload e
identificado no nome do objeto privado (sem migração nova). Capturas legadas são substituídas
automaticamente mesmo sem mudança de revisão. Cache IndexedDB de 8 MiB
reusa por usuário/id/versão; outbox separada de 8 MiB retenta publicação depois
de sair do dashboard. Uma revisão nova só substitui a imagem anterior quando
completa; erro, quota, offline ou saída antes de estabilizar conservam a anterior.
Captura incompleta é tentada ao reabrir o dashboard. Alteração de ACL oculta
capturas antigas; é necessário preparar uma nova visão autorizada.

Verificar Network: ZERO `/dashboards/*/preview` quando as imagens salvas
estão atuais, inclusive sem cache local. Ausentes/desatualizadas/legadas
usam no máximo uma preparação viva por vez, separada das leituras prontas.
Testar primeiro acesso sem edição, cache ausente/corrompido e retorno ao
Workspace sem alterações. Imagens chegam esquerda→direita.
Editar um dashboard, aguardar estabilização, sair e confirmar publicação em
baixa prioridade sem bloquear navegação. Durante upload/download, a imagem
anterior deve permanecer. Testar revisão concorrente (409), RLS entre usuários
/orgs, revogação de campo/base e offline seguido de online.

Aplicar `supabase/migrations/0147_fix_preview_object_insert.sql` (22/09/2026)
em qualquer ambiente que já tenha rodado a 0145: a policy de INSERT dos
binários criada lá comparava o id/org do dashboard com os "diretórios" do NOME
do dashboard (dentro do `exists`, o `name` não qualificado resolvia para
`dashboards.name`), então o Storage rejeitava TODO upload com 400 e nenhuma
prévia chegava a existir. Depois de aplicar, basta abrir um dashboard e sair:
a outbox republica sozinha. Sintoma de que falta aplicar: `dashboard-previews`
sem objetos e `dashboard_preview_images` sem linhas, com 400 nos storage logs.

Aplicar `supabase/migrations/0144_workspace_display.sql` antes de publicar o
frontend: ela cria `patch_user_ui_prefs`, `workspace_visits` e o trigger de
alteração de widgets. Sem a RPC, os controles informam falha e revertem a
mudança; não há fallback que esconda a ausência da migração.

Verificar Cartão/Lista/Prévia, as seis ordenações e uma troca rápida de
descrição/colunas sem recarregar. A lista deve acompanhar o maior conteúdo,
sem passar da viewport. Abrir um dashboard real deve atualizar a ordem de
abertura ao retornar; carregar uma prévia não deve atualizá-la. Datas de
abertura não possuem histórico anterior à migração. A prévia precisa permitir
iframe SAMEORIGIN somente em `/dashboards/:id/preview`; as outras páginas
continuam com DENY. Validar autenticado, inclusive com usuário sem acesso a
um dashboard; a prévia deve manter o mesmo 404 da página original.

<!-- v1.44 (12/09/2026): §4.17 — os controles de exibição do hub viraram
     engrenagem admin-only (não-admin fica com cartão↔lista) e passaram a valer
     sem recarregar. -->
<!-- v1.43 (12/09/2026): §4.17 — runbook da personalização da interface:
     padrão da organização, a diferença entre TRAVAR (reversível) e
     "Aplicar a todos" (apaga a escolha de cada um), e os tokens de tema. -->
<!-- v1.42 (11/09/2026): §setup 7 — Apps Script v1.2 (enquadramento do push) e
     o runbook da varredura: como ler o ensaio, quando ligar e o que fazer
     quando o teto recusa. -->
<!-- v1.41 (10/09/2026): §12.2 — a Tree cria/edita a automação da
     sequência e aceita vários troncos; encerrar a sequência de UM registro;
     "Concluir" virou botão e "Anotar" virou "Comentar", com Salvar e analisar. -->
<!-- v1.40 (10/09/2026): §4.16 — concluir/excluir em LOTE nas três superfícies,
     e o espelho do Bitrix que passou a valer nas ações em massa. -->
<!-- v1.39 (10/09/2026): §4.16 — o espelho do Bitrix passou a valer nos DOIS
     sentidos (0137): o que se confere fora do período é a lista de ATIVIDADES
     dos donos com pendência, e é ela que também detecta exclusão. Junto: a
     Tree conclui e exclui, o nó de "Alteração" nunca existiu (coluna errada) e
     o substantivo da ocorrência virou campo. -->
<!-- v1.38 (09/09/2026): §4.16 — a receita da Nutrição corrigida (o campo
     "Conceder ao registro" não existia na tela, e a âncora lia a coluna
     errada), ocorrências futuras, e a seção nova do espelho no Bitrix. -->
<!-- v1.37 (09/09/2026): §4.15 — como editar uma automação pela tela de
     construção do Workflow (inclusive as de Base, que não têm quadro). -->
<!-- v1.36 (09/09/2026): §4.16 — receita do acompanhamento periódico
     (série de tarefas 0132, atributo 0131 e a Tree 0133/0134), montada
     pela UI; nada do caso "Nutrição" é semeado em código. -->
<!-- Versão: 1.35 | Data: 08/09/2026 -->
<!-- v1.35 (08/09/2026): 0129 — ação "Abrir tarefa" e a trava contra
     duplicata. -->
<!-- v1.34 (08/09/2026): 0128 (rename da tabela) e a aba Automações do
     Workflow. -->
<!-- v1.33 (08/09/2026): §4.12 — automação com escopo de Base (0127). -->
<!-- v1.34 (09/09/2026): §4.15 — a fábrica passou a fabricar: duas abas, criar/
     duplicar/excluir fluxo, construtor de campos e passos, e a porta da
     automação sem quadro. -->
<!-- v1.33 (09/09/2026): §4.15 — 0130: a ação `run_schema` (executar um esquema
     por automação), o ensaio, a trava por natureza do esquema, a aba Execuções
     e o "Tentar de novo". -->
<!-- v1.32 (08/09/2026): §4.15 — 0126: onde o formulário vive agora (rota
     própria + card), como pegar o link para o time, e o que fazer quando o
     card não aparece. -->
<!-- v1.31 (08/09/2026): §4.15 — Workflow (0125): aplicar a migração, ligar a
     feature no /owner, o que fazer quando os dropdowns vêm vazios e como
     acrescentar um passo/conexão sem abrir buraco de segurança. -->
<!-- v1.30 (08/09/2026): §1 item 7 — Apps Script do Estudo v1.1 (chunks de
     ≤500; recolar o arquivo ativa; servidor aceita o formato antigo) + nota
     sobre regra de match com venda_site só no lado B (botão "Executar todas"
     como mitigação). -->
<!-- Versão: 1.29 | Data: 07/09/2026 -->
<!-- v1.29 (07/09/2026): job pg_cron nº 8 (purge-audit-log — retenção de 100
     alterações por organização×origem×campo, SQL puro 03:40 UTC) +
     saneamento único apply/sanitize-audit-log.sql; linha de troubleshooting
     para audit_log inchado. -->
<!-- Versão: 1.28 | Data: 08/08/2026 -->
<!-- v1.28 (08/08/2026): §4.14 — salvar mapeamento não trava mais a página
     (save em background com fila coalescedora por domínio) e botão "Mapear
     preenchidos (N)" salva as pendências preenchidas de uma vez. -->
<!-- Versão: 1.27 | Data: 07/08/2026 -->
<!-- v1.27 (07/08/2026): job pg_cron nº 7 (purge-records-trash — purga da
     Lixeira de REGISTROS, 0121: soft delete de 30 dias; SQL puro 03:35
     UTC). -->
<!-- Versão: 1.26 | Data: 07/08/2026 -->
<!-- v1.26 (07/08/2026): §4.14 — domínio de reclassificação DINÂMICO pela UI
     (aba Campos → Reclassificações, tabela mapping_domains 0119): criar/
     editar/excluir sem código; o caminho em código segue para domínio com
     classificador próprio. -->
<!-- Versão: 1.25 | Data: 07/08/2026 -->
<!-- v1.25 (07/08/2026): §4.14 — mapeamentos de valores (de-para 0117) e o
     preset "Outbound — Pré-Vendas": runbook de seed/feature/reaplicação e
     pré-requisitos de dado do preset. -->
<!-- Versão: 1.24 | Data: 05/08/2026 -->
<!-- v1.24 (05/08/2026): Remuneração mudou de Configurações → Remuneração
     para Operação → Remuneração (/operacao/remuneracao — card org-específico
     da aba "Operação" do hub Workspace; chave de área "remuneracao"
     intocada). Só referências de caminho. -->
<!-- Versão: 1.23 | Data: 31/07/2026 -->
<!-- v1.23 (31/07/2026): §4.12 — ação "Definir campo" das automações do kanban
     (idempotente; teto único de 200 ações; como estender via
     executeFieldWrites/setFieldTargetError) e novo §4.13 — atualização em
     massa por IA (contrato registros-update: prévia server-side, teto 200,
     mocks/sync-fields, onde estender). -->
<!-- v1.22 (31/07/2026): recursos SOB DEMANDA por org (0114) — runbook de
     habilitação pelo /owner (org_features; Zapper nasce ligada) + preset
     Remuneração Variável v3 (5 abas; aba Atribuição no passo do
     sdr_reuniao). -->
<!-- v1.21 (30/07/2026): runbook de truncamento da conversa de IA — a mescla
     do "Criar a partir de" soma um JSON por referência adicional ao prompt;
     remédio: desmarcar referências desnecessárias. -->
<!-- v1.20 (27/07/2026): §4.6 — troubleshooting "campo novo do Bitrix não
     aparece em /campos": lote do catálogo tudo-ou-nada morto pela curadoria
     `empresa` sem reconciliação 0075 (represou 14 campos 19→27/07);
     catalog.ts v1.6 reaplica por linha com log por field_key. -->
<!-- v1.19 (27/07/2026): §4.12 — automações do kanban (0109) + ações em massa:
     job pg_cron nº 6 (kanban-automations-tick) no setup, runbook de
     configuração/diagnóstico (last_error, Executar agora) e comportamentos
     por design (drag × regra, wipLimit consultivo). -->
<!-- v1.18 (26/07/2026): §4.11 — runbook de Parcerias (base de parceiros,
     conexão lead↔parceiro reativa, sub-operações automáticas, 0104–0106);
     §4.1 aponta o par vigente (0105) e os helpers 0104; §3 próximo número
     livre 0107. -->
<!-- v1.17 (26/07/2026): §4.10 — checklist do agrupamento de responsáveis
     (canonical_id, 0101/invariante 20); §3 com o próximo número livre
     corrigido (0102). -->

<!-- v1.16 (24/07/2026): fase 2 dos testes — §2.1 ganha componentes (pragma
     jsdom + stubs em tests/setup/dom.ts), engine com cliente fake e o runbook
     "E2E e paridade viva" (stack Supabase local + seed + Playwright +
     tests/live); §6 atualizada (itens 1–3 implementados, lacunas honestas
     remanescentes). -->

<!-- v1.15 (24/07/2026): painel "Editar com IA" no dashboard (0098) — sessão e
     Desfazer persistidos em dashboard_ai_sessions (linha por usuário×board,
     sobrescrita in place, cascade no delete do board — SEM job de limpeza);
     maxDuration=300 também na página do dashboard; linhas novas no
     troubleshooting. -->
<!-- v1.14 (23/07/2026): troubleshooting da IA de dashboards — KEY_ENCRYPTION_KEY,
     truncamento/timeout de turno, Desfazer edição, preset de fábrica
     re-identificado como import:. -->
<!-- v1.13 (23/07/2026): multi-org (0088–0094) — runbook de organizações,
     Owner (env OWNER_USER_ID) e acessos customizados; ver §4.9. -->
<!-- v1.12 (22/07/2026): job pg_cron nº 5 (purge-dashboard-trash — purga da
     Lixeira de boards, 0087) no setup e no troubleshooting. -->
<!-- v1.11 (22/07/2026): §4.7 — callout do preset Inbound v5 (SAL removido da
     exibição, comparação em todos os cards, cores da marca como dados de
     aparência; re-apply sobrescreve settings dos widgets geridos). -->
<!-- v1.10 (22/07/2026): 0086 (linhas core no catálogo) — checklist do sync em
     §4.6 (options do pipeline; "coluna núcleo sumiu" = olho da aba Núcleo). -->
<!-- v1.9 (21/07/2026): §4.1 — checklist do dia de Brasília (0085): probes de
     ancoragem/bucket p/ colunas timestamptz do núcleo; par de RPCs agora parte
     da 0085. -->
<!-- v1.8 (20/07/2026): §5 — linha "dashboard abre preso em Carregando…"
     (sync inicial do Filtro por campo agora é raso, sem navegação RSC). -->
<!-- v1.7 (20/07/2026): §4.7/§5 — mocks no SQL: migração 0084 (fonte nos mocks
     Inbound), preset v4 (Mês x Mês abre em "dia cheio") e linha de
     troubleshooting. -->
<!-- v1.6 (20/07/2026): §4.7 — janela de períodos equivalentes (periodWindow):
     receita p/ novos acompanhamentos + nota do preset Inbound v3 (reaplicar);
     filtro por campo agora persiste por usuário (lastFieldFilters). -->
<!-- v1.5 (20/07/2026): operações — filtro por vínculo+perfil, rename inline,
     runbook do backfill de records.operation_id. -->
<!-- v1.4 (20/07/2026): §4.7 — runbook do preset Inbound (pré-requisitos de
     dado: rótulos dos predicados, metas sql, feriados, operações, match
     rules, campos de licença do deal). -->
<!-- v1.3 (20/07/2026): §4.7 — runbook de dias não úteis (cadastro/import CSV),
     métricas de meta custom e geração/atualização de presets. -->
<!-- v1.2 (19/07/2026): fuso da fonte (0079/0080) — checklist em §4.4/§4.6 e
     linha de troubleshooting "datas do Bitrix 1 dia depois". -->

# Manual de manutenção

Runbook para manter o sistema **manualmente, sem IA**: setup do zero, rotina de
mudanças seguras e troubleshooting. Pressupõe a leitura de
[`arquitetura.md`](./arquitetura.md) (especialmente a seção **Invariantes críticas**)
e usa [`banco-de-dados.md`](./banco-de-dados.md) como referência de schema.

## 1. Setup do zero (novo ambiente)

Ordem completa para levantar o sistema num projeto Supabase + Vercel novos:

1. **Supabase** — crie o projeto e anote URL, anon key e service role key.
2. **Banco** — no SQL Editor, aplique os blocos de `supabase/apply/` na ordem do
   runbook [`../supabase/README.md`](../supabase/README.md) (fase-1 → fase-2 → ... →
   fase-14, mais as migrações avulsas citadas lá, ex.: 0038 e 0056–0059). Tudo é
   idempotente: se falhar no meio, corrija e rode de novo. Termine com as migrações
   posteriores ao último bloco de fase (0065–0076, em ordem).
3. **Vercel** — importe o repositório (deploy automático a cada push; não há CI).
   Configure as Environment Variables usando `.env.example` como checklist:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`, `BITRIX_WEBHOOK_URL`, `SYNC_SECRET`,
   `KEY_ENCRYPTION_KEY` (gere: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`).
   Não existe `.env.local` — valores só na Vercel/Supabase.
4. **Primeiro admin** — Authentication → Users → Add user no painel Supabase; depois
   `insert into public.user_roles (user_id, role_key) values ('<UID>', 'admin')`.
   Passo a passo completo no `supabase/README.md` ("bootstrap").
5. **Agendamentos (pg_cron)** — no SQL Editor, nesta ordem:
   1. `apply/pg-cron-tick.sql` — **cria os segredos no Vault**
      (`app_base_url` = domínio de produção, `sync_secret` = SYNC_SECRET) e agenda o
      tick do sync a cada minuto;
   2. `apply/pg-cron-recalc.sql` — recalc diário dos campos calculados (05:00 UTC);
   3. `apply/pg-cron-snapshots.sql` — tick dos snapshots a cada 5 min;
   4. `apply/pg-cron-webhooks.sql` — tick dos webhooks de saída a cada minuto;
   5. `apply/pg-cron-purge-trash.sql` — purga diária (03:30 UTC) da Lixeira de
      boards (`dashboards.status='trashed'` há mais de 14 dias; SQL puro, não
      usa os segredos). Sem o job o hub apenas ESCONDE os vencidos — a limpeza
      física depende dele.
   6. `apply/pg-cron-kanban-automations.sql` — tick das automações do kanban a
      cada minuto (`/api/kanban-automations/tick`; ocioso = 1 SELECT
      indexado). Sem o job as regras só rodam no pós-sync e no "Executar
      agora".
   7. `apply/pg-cron-purge-records-trash.sql` — purga diária (03:35 UTC) da
      Lixeira de REGISTROS (0121: `records.deleted_at` há mais de 30 dias;
      SQL puro, não usa os segredos). O DELETE cascateia audit/tarefas/
      comentários/posicionamentos/conexões; sem webhook (o `record.deleted`
      já saiu no envio à lixeira). Sem o job, /registros/lixeira apenas
      ESCONDE os vencidos — a limpeza física depende dele.
   8. `apply/pg-cron-purge-audit-log.sql` — retenção diária (03:40 UTC) do
      `audit_log`: mantém as 100 alterações mais recentes por
      (organização, origem, campo). SQL puro, não usa os segredos. **Rode
      `apply/sanitize-audit-log.sql` ANTES** — ele aplica a mesma regra ao
      acumulado e faz o `VACUUM FULL` que devolve o espaço (o DELETE diário
      não devolve). Sem o job a tabela cresce sem teto: em 07/09/2026 estava
      com 868 mil linhas / 163 MB = 40% do banco, 99,4% churn do sync.
   Os ticks (2–4 e 6) **pressupõem os segredos criados pelo primeiro**.
   Verificar/remover: `select * from cron.job;` /
   `select cron.unschedule('purge-dashboard-trash');` /
   `select cron.unschedule('purge-records-trash');` /
   `select cron.unschedule('purge-audit-log');`.
6. **Sync Bitrix** — logado como admin, em Registros: **Backfill inicial** (importa o
   ano) e depois **Reconciliar**. Os responsáveis são criados automaticamente; cure a
   lista em Configurações → Responsáveis e monte as Operações.
7. **Planilha "Estudo de Fechamentos"** — instale o Apps Script
   `integrations/apps-script/push_estudo_fechamentos.gs` na planilha (instruções no
   cabeçalho do arquivo) e rode `installHourlyTrigger()`. O script v1.2
   (11/09/2026) envia em chunks de ≤500 linhas e ENQUADRA a rodada
   (`push_id`/`chunk`/`chunks`) — se a instalação for antiga, basta recolar o
   arquivo: o trigger existente continua válido (mesmo nome de função) e o
   servidor aceita os dois formatos (sem enquadramento, a varredura abaixo
   simplesmente não roda). Nota: regra de auto-match em
   que `venda_site` é só o lado B roda por inteiro na cauda incremental
   pós-push (limitada por orçamento de tempo); se um par antigo-A × novo-B
   ficar sem casar, use "Executar todas" em Campos → Matches.

   **Renomear empresa na planilha.** Desde 11/09/2026 renomear o "Name" de uma
   linha é UPDATE do mesmo registro: o adapter reconhece a linha pela
   impressão digital e-mail + dia e reassume o registro (ver §4.5 da
   arquitetura). Antes disso criava um registro novo e deixava o antigo órfão
   somando nos dashboards — os 3 casos de agosto/2026 foram limpos por
   `supabase/apply/trash-sheet-orphans-2026-08.sql`. Se o e-mail mudar JUNTO
   com o nome, a adoção não acontece (é uma linha nova para todos os efeitos) e
   quem aposenta o antigo é a varredura.

   **Varredura (o que sai da planilha vai para a Lixeira).** Controlada por
   `SHEET_SWEEP_MODE`: ausente ou `dry` = ENSAIO (calcula e reporta, não
   escreve), `on` = liga, `off` = desliga. O resultado sai no corpo da resposta
   do push, que o Logger do Apps Script já imprime — leia em
   Extensões → Apps Script → Execuções. Rotina de ativação: deixe em ensaio por
   uma semana, confira que `would_sweep` é 0 nas rodadas em que ninguém mexeu
   na planilha e só então ponha `on`.
   - `refused_cap` — a varredura apagaria mais que 10% da base e se recusou.
     Quase sempre é planilha truncada, filtrada ou meio-lida: confira a aba
     Site antes de qualquer coisa. O `sample` traz os 10 primeiros títulos e
     `curated` diz quantos deles têm edição manual no app.
   - `refused_incomplete` / `refused_poisoned` — push parcial (um chunk falhou).
     Nada foi varrido; o próximo trigger horário recompleta sozinho.
   - `refused_empty` — chegou push sem linhas. Com o script v1.2 isso não
     acontece (ele nem envia); se aparecer, é script antigo ou chamada manual.
   - Varreu o que não devia? Restaure em /registros → Lixeira (30 dias).
8. **Conferência** — rode as queries de verificação do `supabase/README.md`
   (políticas `anon` em snapshots = 0 linhas; EXECUTE das funções de snapshot só
   `service_role`; contagem de mocks = 302).

## 2. Rotina de desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit  — rode SEMPRE antes de commitar
npm run lint
npm test           # Vitest: unidades + guarda de paridade RPC (sem banco)
npm run test:watch # idem, em watch durante o desenvolvimento
npm run build      # o que a Vercel roda no deploy
```

- **Convenção de versionamento**: todo arquivo tem cabeçalho
  `Versão: X.Y | Data: DD/MM/AAAA`. Ao editar, incremente a versão menor e comente a
  mudança no local (`// vX.Y (data): ...`). Este é o único changelog do projeto.
- Rede de segurança: `typecheck` + `lint` + `npm test` (Vitest — ver §2.1) +
  verificação manual no app. O CI (`.github/workflows/ci.yml`) roda os três a
  cada push/PR.

### 2.1 Testes automatizados (24/07/2026)

- **Como rodar**: `npm test` (uma vez) ou `npm run test:watch`. Não precisa de
  banco, env nem rede — só `npm install` antes. Config em `vitest.config.ts`
  (ambiente node, alias `@` e `TZ=America/Sao_Paulo` pinado — os presets de
  período usam Date local). A suíte `tests/live/` aparece como *skipped* sem
  env de banco (ver "E2E e paridade viva" abaixo).
- **Onde vivem**: unidades colocated (`lib/**/*.test.{ts,tsx}` e
  `components/**/*.test.tsx`, ao lado do módulo); guardas cross-cutting em
  `tests/` (`rpc-parity.test.ts` estática; `live/` executada); specs do
  Playwright em `e2e/` (fora do Vitest).
- **Testes de COMPONENTE (jsdom)**: opt-in por arquivo com a pragma
  `// @vitest-environment jsdom` na **PRIMEIRA linha** — ANTES do cabeçalho
  `// Versão:` (invertida, a pragma é ignorada e o teste roda em node). Stubs
  de APIs que o jsdom não tem (scrollIntoView, pointer capture,
  ResizeObserver — Radix/cmdk) vivem SÓ em `tests/setup/dom.ts`; stub novo
  entra lá (guardado), nunca dentro de um teste.
- **Engine com IO**: use o cliente fake `tests/helpers/fake-supabase.ts`
  (mesmo shape do snapshotClient: `{ rpc, from }` gravando chamadas,
  fail-closed). `widget-scope` exige `vi.mock("@/lib/auth/org")` (o import
  estático puxa next/headers).
- **E2E e paridade viva (local)**: `npm run db:start` (stack Supabase local —
  exige docker E psql; o script `scripts/db-start.sh` sobe o stack com
  `migrations/` vazio e aplica os arquivos via psql em ordem de NOME, porque o
  CLI registra migração por versão numérica e o repo tem prefixos duplicados
  0017/0049 — legado válido do fluxo manual) → exporte
  `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY`/`SUPABASE_URL`/
  `SUPABASE_SERVICE_ROLE_KEY` de `supabase status -o env` → `npm run db:seed`
  (idempotente; recusa hosts remotos) → `npm run build` (as NEXT_PUBLIC_*
  entram no bundle AQUI) → `npm run test:e2e` (Playwright, smokes SSR) e
  `npm run test:live` (paridade executada das RPCs). No CI é o job `e2e`.
  Dados/uuids/credenciais determinísticos em `tests/helpers/e2e-fixtures.ts` —
  mudou o seed, atualize os esperados LÁ.
- **Guarda de paridade RPC**: acha a ÚLTIMA migração que define
  `run_widget_query` e `run_widget_query_snapshot` (e o par
  `_widget_match_expr`/`_snap`), normaliza (comentários fora + substituições
  snapshot→base) e exige que o diff caiba na allowlist do bloco snapshot-only
  (escopo 0056 + restrições mock-aware 0057). **Quando falhar após uma
  migração**: espelhe a mudança na função irmã NA MESMA migração (invariante 1
  do AGENTS.md). Só estenda a allowlist se a divergência for snapshot-only
  INTENCIONAL — com comentário justificando na própria regex.
- Teste novo segue a convenção do repo: cabeçalho `// Versão | Data`,
  comentários em pt-BR, imports explícitos de `vitest` (sem globals) e NUNCA
  importar `lib/env.ts`/`lib/supabase/*`/`lib/auth/*` (módulos com IO/env).

## 3. Como fazer uma mudança de banco

1. Crie `supabase/migrations/NNNN_nome.sql` com o próximo número livre (hoje: 0112).
   Cabeçalho `-- Versão / -- Data` + comentário explicando o quê/porquê.
2. Escreva SQL **idempotente** (`if not exists`, `create or replace`,
   `drop ... if exists` antes de `create trigger/policy`).
3. Se o app passa a **selecionar colunas novas**, o SQL deve ser aplicado **antes**
   do deploy do código — deixe isso avisado no cabeçalho da migração e no
   `supabase/README.md`.
4. Aplique manualmente no SQL Editor do Supabase (não há pipeline).
5. Atualize: a seção correspondente do `supabase/README.md` (como aplicar), o
   [`banco-de-dados.md`](./banco-de-dados.md) (schema + histórico) e, se a mudança
   for de fase, o bloco `supabase/apply/fase-N.sql`.
6. **Não renumere nem "conserte"** as anomalias históricas (0014 ausente; 0017 e
   0049 duplicados) — a ordem real de aplicação é a do runbook.

## 4. Checklists de mudança segura (áreas de risco)

### 4.1 Mudou `run_widget_query` (motor de widgets)

- [ ] A migração recria **também** `run_widget_query_snapshot` (e
  `_widget_match_expr` ↔ `_widget_match_expr_snap`) **no mesmo arquivo** — parta da
  0105, que contém o par completo (helpers de match: parta da 0104 — a linha
  do lookup em `data_sources` deve ficar byte-idêntica nos dois).
- [ ] A regra dos mocks (substring das chaves `bitrix_uf_crm_1743441331` /
  `bitrix_uf_crm_67eacefcccd98`) permanece idêntica nos dois lados **e** em
  `lib/widgets/mock-reuniao.ts`.
- [ ] Buckets de data continuam batendo com `canonicalBucketKey` no cliente.
- [ ] Dia de BRASÍLIA preservado (0085): comparações/buckets de coluna
  `timestamptz` do núcleo seguem ancorados/convertidos (a sessão do banco é
  UTC — literal naive desloca o dia em 3h). Probes no SQL Editor:

  ```sql
  show timezone;  -- esperado: UTC (por isso a ancoragem existe)
  -- bucket: 30/06 22h BRT deve cair em JUNHO
  select date_trunc('month', public._widget_local_ts('2026-06-30T22:00:00-03:00'::timestamptz));
  -- limite: 30/06 22h BRT NÃO pode entrar em "julho"
  select '2026-06-30T22:00:00-03:00'::timestamptz >= '2026-07-01T00:00:00-03:00'::timestamptz; -- false
  -- texto: prefixo preserva naive e date-only
  select public._widget_local_ts('2026-07-01T01:00:00'), public._widget_local_ts('2026-07-01');
  ```
- [ ] EXECUTE da versão snapshot continua restrito à service role.
- [ ] Teste manual: um mesmo widget no dashboard e num snapshot recém-refrescado
  mostra os mesmos números (crie um snapshot de teste; "Atualizar agora" no menu ⋮).

### 4.2 Mexeu em snapshots

- [ ] Nenhuma política RLS `to anon`, nenhum GRANT a `anon`/`authenticated` nas
  funções de snapshot (rode as queries de conferência do `supabase/README.md`).
- [ ] O viewer não injeta filtros de restrição (as restrições vivem DENTRO da RPC
  como `(is_mock OR restrições)`).
- [ ] `default_period` continua tratado como filtro de consulta, não restrição.
- [ ] Mudanças no dataset exigem refresh dos snapshots existentes ("Atualizar agora"
  ou `select public.snapshot_refresh_copy(id) from public.snapshots;`).

### 4.3 Mexeu em RLS / permissões

- [ ] Helpers (`auth_has_role` etc.) chamados como `(select ...)` nas policies
  (InitPlan — 0068); chamada "nua" reavalia por linha.
- [ ] Visibilidade de registros continua pelo vínculo vivo
  `records.responsible_id → responsibles.user_id`; **nunca** por `owner_user_id`.
- [ ] Tabelas de segredo (`api_keys`, `webhook_*`, `sync_jobs`) continuam sem policy
  de escrita (só service role).

### 4.4 Criou/alterou fontes de dados

- [ ] Fonte nova via UI (Registros → Bases) segue a convenção
  `key === record_type`.
- [ ] O resolver de período cobre a fonte (mapa `fieldBySource` —
  `lib/widgets/period-resolve.ts`); fontes fora do mapa são **excluídas** pelo
  `@period` do RPC.
- [ ] `default_period_field` da fonte faz sentido (é o campo da barra de período).
- [ ] Fonte com origem em OUTRO fuso horário? Configure o "Fuso horário da
  origem" (Registros → Bases; `data_sources.timezone`, 0079) — sem isso,
  datas/horas de 18h+ locais caem no dia seguinte no dashboard (o read side lê
  o prefixo `YYYY-MM-DD` da string). Só afeta valores DATETIME ingeridos; campo
  de calendário puro (Bitrix `date`) e date-only nunca convertem.
- [ ] Muitas bases? Organize em **Pastas** (Registros → Bases → Pastas,
  0107) e ordene com ↑/↓ — é agrupamento de EXIBIÇÃO puro (abas de
  /registros e /campos, headings dos pickers): nunca muda consulta, permissão
  nem o `sourceScope` de board. Excluir pasta devolve as bases para "sem
  pasta". Agrupamento novo em UI usa SEMPRE `groupSourcesByFolder`
  (`lib/source-folders.ts`), nunca lógica própria.

### 4.5 Mexeu em campos calculados / fórmulas

- [ ] Valores são materializados em `records.custom_fields` — mudou fórmula, dispare
  o recálculo (a UI de Campos faz isso; em lote usa `recalc_apply_updates`).
- [ ] Fórmulas com "Data atual" dependem do cron diário (`pg-cron-recalc.sql`).
- [ ] Campos calculados são sempre recomputados pelo sync (não são protegidos por
  `field_modified_at`).
- [ ] Aninhamento (19/07/2026): ciclos são bloqueados no salvamento
  (`findFormulaCycle`, `lib/records/formula-deps.ts`) — **não** pré-ordene os
  defs nos chamadores: a ordem topológica é interna a `computeFormulaFields`.
- [ ] Excluir campo referenciado pela fórmula de outro é bloqueado
  (`deleteField`); não remova a guarda — a ref órfã degradaria para null em
  silêncio e congelaria o valor materializado dos dependentes.
- [ ] Aninhamento de agregados expande tokens em runtime: novo consumidor de
  fórmula de `calculado_agg` deve passar por `resolveCalcMetric` ou
  `runCalculatedWidget` (nunca ler `def.formula` cru direto para avaliar) — o
  mesmo par de choke points ABAIXA os operandos com escopo de fonte
  (`agg:…@<fonte>` → chave `aggif:`; 19/07/2026). Passe o catálogo de fontes
  (`SourceDef[]`) quando houver sub-fontes; o default (builtins) cobre raízes.
- [ ] Operandos por-registro dos campos calculados saem SEMPRE de
  `perRecordCalcOperands` (`lib/records/calc-operands.ts`) — os dois editores
  (/campos e o FieldForm inline do widget-builder) e a validação do servidor
  derivam do mesmo catálogo. Não monte lista paralela: foi exatamente essa
  divergência que deixou fórmulas com datas/casados como refs cruas
  irrecriáveis no editor inline.
- [ ] Operandos AGREGADOS de registro casado (`agg:*:match:<fonte>:<ref>`) valem
  nos DOIS lados do catálogo (20/07/2026): `defsAggCatalogInput` os deriva do
  `buildMatchFields` exportado (`lib/widgets/fields.ts`) — a mesma construção
  do lado widget; ref+rótulo `↪` idênticos byte a byte. Foi a ausência deles no
  lado defs que fazia o save de campo `calculado_agg` rejeitar ("Coluna
  inválida na fórmula: agg:count:match:…") fórmulas legítimas dos editores de
  widget. Lacuna conhecida: `agg:*:unified:<key>` segue rejeitado no save de
  campo reutilizável (o lado defs não carrega correspondências) — se aparecer,
  é follow-up, não regressão.
- [ ] Relações em fórmula comparam por NOME: por-registro o contexto recebe o
  `display_name` (recalc/`applyCalcFields`); no agregado o literal resolve
  nome→id antes do RPC (`resolveFkCondFilters`). Renomear um responsável exige
  recalc (o valor materializado guarda o resultado da comparação antiga).
- [ ] Aritmética sobre texto NÃO é bloqueada (decisão de produto, 19/07/2026):
  texto numérico coage (`"10" * 2` = 20); não-numérico avalia null → "—". A
  sintaxe é responsabilidade do usuário; o sistema erra claro só no
  genuinamente impossível (SOMASE em por-registro, `agg:*` em por-registro,
  "Data atual" em fórmula agregada, nome de responsável inexistente no save).

### 4.6 Mexeu no sync do Bitrix

- [ ] Edições manuais continuam protegidas (conflito por campo via
  `field_modified_at`).
- [ ] Jobs continuam resumíveis (uma página por requisição; estado em `sync_jobs`).
- [ ] Mapper/catalog: rótulos visuais vêm de `FIELD_LABELS`
  (`lib/sync/bitrix/catalog.ts`); após mudar catálogo, rode um Backfill.
- [ ] Ao promover um campo descoberto (`bitrix_<id>`) a chave curada, reconcilie a
  linha antiga de `field_definitions` numa migração ANTES do próximo catálogo — o
  índice único `(source_system, source_field_id)` (0017) rejeita a chave nova
  enquanto a descoberta existir (precedente: 0075, `fonte`/`implementacao`).
- [ ] **"Campo novo do Bitrix não aparece em /campos"** (mas os VALORES chegam
  em `records.custom_fields` — o mapper independe do catálogo): o upsert em
  LOTE de `syncFieldCatalog` é tudo-ou-nada; UMA linha rejeitada pelo Postgres
  derrubava TODAS, só com `console.error` na Vercel. Caso real (19→27/07/2026,
  14 campos represados): a curadoria `COMPANY_ID`/`COMPANY_TITLE` → `empresa`
  entrou sem a migração de reconciliação do item acima e colidiu no índice da
  0017 com a linha descoberta `bitrix_company_id` — e, a partir de 26/07,
  passou a disputar a key `empresa` com o campo LOCAL da base de parceiros
  (`source_field_id parceiros:empresa`). Desde a v1.6 do `catalog.ts`, lote
  que falha é reaplicado POR LINHA pulando só a ofensora (log
  `syncFieldCatalog: upsert de <field_key> falhou: …`) e label/options são
  sanitizados (`\u0000` fora, preventivo). Diagnóstico rápido:
  `max(updated_at)` dos `field_definitions` bitrix parado no passado =
  catálogo morto; em `pg_stat_statements`, o UPDATE das options do `pipeline`
  presente e NENHUM `INSERT … ON CONFLICT` em `field_definitions` = lote
  falhando antes de gravar (comando com erro não entra na view); o erro real
  fica nos logs do Postgres na hora do prepare. O conserto dirigido é pelo
  field_key logado; o upsert seguinte reescreve label/type/options de
  qualquer linha inserida à mão como paliativo.
- [ ] O sync **nunca** toca linhas mock (`source_system='manual'`,
  `source_id='mock_reuniao_*'`).
- [ ] Fuso (0079): o mapper converte valores **datetime** do fuso da fonte
  (`data_sources.timezone`, portal Bitrix = `Europe/Moscow`) para Brasília via
  `lib/date/normalize.ts` (`dateOrNull`/`resolveCustom`). Campo tipo `date`
  NUNCA converte. Após ligar/mudar o fuso de uma fonte já populada, rode um
  **Backfill** para reescrever os valores antigos (a 0080 só cobre as chaves
  datetime conhecidas: Data Reunião lead/negócio e `bitrix_moved_time`).
- [ ] Linhas core (0086): `syncFieldCatalog` NÃO upserta as linhas
  `source_system='core'` (chaves distintas), mas reescreve as `options` do
  `pipeline` (quando `data_type='selecao'`) com `lookups.categoryNames()` —
  rótulo/olho/ordem do admin ficam intactos. "Coluna núcleo sumiu dos
  seletores" = olho desligado na aba **Núcleo** do /campos (a linha core
  oculta remove o campo de todos os dropdowns; religue o olho). "Options do
  pipeline erradas" = conferir `crm.dealcategory.list` e rodar um sync.
- [ ] **Processos Inteligentes (0155).** Funil criado no Bitrix como Processo
  Inteligente entra pela triagem: Registros → **Novas bases de Sync** (admin)
  → "Avaliar" (amostra ao vivo, nada gravado) → "Solicitar como Base" →
  ajustar campos/rótulos/período/fuso/espelho/funis → "Aprovar e importar".
  A aprovação cria a Base e um job só dela; se outro job estiver rodando, a
  carga completa entra no próximo (enquanto `bitrix_spa_loaded_at` for NULL a
  fase lê o processo inteiro). Para RELER um processo inteiro depois (ex.:
  campo novo incluído), zere a coluna:
  `update data_sources set bitrix_spa_loaded_at = null where key = '<chave>';`
  e rode um Reconciliar. Incluir/renomear campos de uma Base JÁ aprovada é
  editar `bitrix_spa_config` (mesmo formato do rascunho: `{v:1, fields:[{id,
  key, label}], categoryIds:[]}`) — o próximo job cataloga. **Webhook**: o
  usuário do `BITRIX_WEBHOOK_URL` precisa de acesso ao CRM dos processos
  (`crm.type.list`/`crm.item.*`); sem isso a triagem mostra o erro do portal.
  Nunca grave `source_id` de item SPA sem o prefixo `<tipo>:` — colidiria com
  lead/negócio de mesmo número (invariante 47).
- [ ] **Atividades dos LEADS.** O código já cobre leads; o que liga é a Base:
  Registros → Bases → Leads → "Espelhar tarefas no Bitrix" = "Como atividade
  do lead" (ou `supabase/apply/enable-lead-activities.sql`). A descoberta
  percebe o tipo novo e recomeça a varredura (pendentes de qualquer idade +
  concluídas de 90 dias, somente leitura) — acompanhe em
  `sync_config.bitrix_activity_discovery`.

### 4.7 Dias não úteis, métricas de meta e presets (20/07/2026)

**Cadastrar/importar feriados** (afeta meta ideal/ritmo, alinhamento "mesmo dia
útil" e a comparação "mesmo dia útil"):

- Configurações → Metas → seção **Dias não úteis**: cadastro manual (data +
  rótulo), edição do rótulo inline e exclusão.
- **Importar CSV**: 1ª coluna = data (`dd/mm/aaaa` ou `aaaa-mm-dd`), 2ª coluna
  opcional = rótulo; linha de cabeçalho é detectada e ignorada; linhas sem data
  válida são reportadas e puladas. Reimportar o mesmo arquivo é seguro (upsert
  por dia). Teto de 500 datas por importação.
- Sem nenhum cadastro, dia útil = seg–sex (a feature degrada, não quebra).
- O viewer público de snapshots lê o calendário AO VIVO — não precisa refresh.

**Criar métrica de meta** (ex.: SQL): Configurações → Metas → combobox de
métrica → "+ Nova métrica…". Isso só registra a CHAVE (rótulo → slug) no
`sync_config` `goal_metrics` — o realizado de um KPI meta é sempre a consulta
do próprio widget (ex.: contagem sobre a sub-fonte de SQLs). A meta em si é
cadastrada normalmente por período/escopo.

**Gerar/atualizar presets**: **Configurações → Presets** — botão por preset
("Gerar" vira "Atualizar" com link p/ o dashboard) e "Gerar/atualizar todos".
As actions (`applyPreset`/`generatePresets`, `app/(app)/dashboards/actions.ts`)
são idempotentes: rodar de novo ATUALIZA os widgets do preset (identidade
`settings.presetKey`, ids preservados) sem tocar widgets adicionados à mão;
sub-fontes/campos/correspondências já existentes nunca são sobrescritos.
Dashboard homônimo sem marcador é ADOTADO (carimbado) em vez de duplicado.

**Gerar o preset "Inbound"** (`lib/presets/inbound.ts`) — pré-requisitos de
DADO antes de gerar (o preset cria estrutura, não dados):

1. **Rótulos dos predicados**: as sub-fontes usam os rótulos legíveis do
   Bitrix — `custom:fonte` ∈ {"Formulário de CRM", "Site"}, etapas
   ("Lead Qualificado", "Clientes Lite", "Contrato assinado", "Inacessível",
   "Desqualificado Marketing", "Novos Leads", "1º contato", "Em
   qualificação"), motivos ("Monitoramento pessoal", "Sem resposta",
   "Outros") e "DSQ" no Estudo. Se os rótulos do portal divergirem
   (caixa/acento), ajuste as sub-fontes geradas em Registros → Bases
   (o preset nunca sobrescreve subs existentes).
2. **Metas**: métrica `sql` é registrada automaticamente; cadastre as metas
   MENSAIS em Configurações → Metas (a linha "Meta SQL" do Mês x Mês usa o
   modo ritmo/pace por dia útil).
3. **Feriados**: Configurações → Metas → Dias não úteis (alimenta o
   alinhamento "mesmo dia útil" e o pace).
4. **Operações BR/INTL**: cadastre as operações e vincule os responsáveis.
   O widget "Operação (todas as abas)" filtra o dashboard inteiro pelo
   VÍNCULO vivo (responsáveis da subárvore) + o PERFIL da operação
   (Configurações → Operações → botão "Perfil": condições de
   inclusão/exclusão com fonte-alvo opcional) — não pela coluna derivada
   `records.operation_id`. Para dimensões "por Operação" e restrições de
   snapshot, rode `supabase/apply/backfill-operation-id.sql` após
   criar/alterar vínculos. Renomear operação: direto no nome, na tabela.
5. **Match rules** (widget "Evolução por Criação do Lead"): crie em /campos →
   Matching as regras lead↔negócio e lead↔venda do site (par primário
   `custom:email` dos dois lados) e rode o auto-match. Sem elas o widget
   mostra o bucket "—" (degrada, não quebra).
6. **Campos do deal**: o MRR usa o campo calculado `mrr_contrato` = "Valor
   por licença do contrato (R$)" × "Número de licenças contratadas"
   (UF_CRM_1715111926953 × UF_CRM_1715258133683) — confira que esse par está
   preenchido nos deals assinados; a geração dispara o recálculo global.

Conferências pós-geração: mocks de Data Reunião aparecendo no SQL (período
que referencia a Data Reunião), moedas no MRR (BRL/USD via `currency` do
deal), linha de meta no Mês x Mês, e comparação dos números com o dashboard
antigo no MESMO período.

> **Preset v3 (20/07/2026):** o Mês x Mês trocou a janela fixa
> (`windowMonths: 6`) pelo **dropdown de janela no card** (`periodWindow` —
> "3 meses" … "Este ano", padrão 6 meses, com o toggle dia útil × dia
> cheio). Rode **Configurações → Presets → Atualizar** para o widget do
> banco receber a config nova; sem isso o card segue no comportamento
> antigo.

> **Preset v4 + migração 0084 (20/07/2026) — mocks no SQL:** aplique a
> migração `0084_mock_fonte_inbound.sql` (SQL editor) — ela dá
> `custom:fonte = "Formulário de CRM"` aos 270 mocks Inbound, exigido pelo
> predicado da sub-fonte `sqls` (predicados de sub valem em AND para mocks;
> a regra 0052 só remove o gate `not is_mock`). Conferência:
> `select count(*) from public.records where is_mock and custom_fields ? 'fonte';`
> → 270 (os 32 Outbound ficam sem, de propósito). Depois rode
> **Configurações → Presets → Atualizar**: o v4 abre o Mês x Mês em **"dia
> cheio"** (mês corrente inteiro — reuniões AGENDADAS, mocks inclusive,
> visíveis já; o toggle do card alterna para "dia útil"). Quem já tocou o
> toggle no card não é afetado (a escolha compartilhada vence o default).
> Regra geral ao criar NOVOS mocks ou NOVAS sub-fontes: o mock precisa
> carregar os campos usados na segmentação da sub que deve contá-lo.

> **Preset v5 (21/07/2026) — sem SAL, comparação em todos os cards, cores da
> marca:** rode **Configurações → Presets → Atualizar**. O GC do aplicador
> DELETA os cards "SAL" e "Conv. MQL → SAL" dos dashboards já aplicados (a
> sub-fonte `sals` e os dados ficam; links/atalhos de nota apontando p/ esses
> dois widgets ficam órfãos — baixa probabilidade, revise se houver). Todos
> os cards passam a exibir o badge "vs. período anterior (mesmo dia útil)" —
> os de fórmula (SQL total e conversões) dependem do deploy desta entrega
> (comparação no `runCardWidget`). A identidade visual (canvas cinza, faixa
> roxa nos cards, séries roxo/verde/âmbar, paleta "inbound" nas barras por
> categoria e na pizza) entra como DADOS de aparência. ATENÇÃO: o update por
> `presetKey` sobrescreve o `settings` inteiro dos widgets do preset —
> ajustes manuais de aparência feitos neles se perdem no re-apply (widgets
> criados à mão não são tocados).

**Habilitar um recurso SOB DEMANDA para uma organização** (org_features,
0114 — hoje só "Remuneração variável", construído sob demanda para a
Zapper): entrar como OWNER em `/owner` → card da organização → seção
"Recursos sob demanda" → marcar o toggle. Só o owner habilita (a escrita de
`org_features` é service-role-only; org_admin não se auto-habilita). Com o
recurso DESLIGADO a org não vê o card/sub-aba Operação → Remuneração
(`/operacao/remuneracao`, no hub Workspace — ex-aba de Configurações até
05/08/2026), a linha na
matriz de Acessos nem o preset "Remuneração Variável" (aplicar/gerar também
barram); os DADOS de quem já usou nunca são apagados/escondidos — religar
restaura tudo. A Zapper já nasce ligada pela própria migração 0114.

**Gerar o preset "Remuneração Variável"**
(`lib/presets/remuneracao-variavel.ts`, v3 31/07/2026; exige o recurso sob
demanda "Remuneração variável" LIGADO para a org — bloco acima) — monta o
controle de remuneração do comercial: árvore de operações AEs/SDR-BDR JÁ COM
os vínculos das pessoas (Gabriella Salles, Daniela Drielsma, Paulo Vitor
Santos, Marcus Barcelos, Marcos Hernandes — re-garantidos a cada Atualizar;
vínculo manual nunca é tocado; remover permanentemente = tirar do preset), 5
planos de remuneração (Operação → Remuneração, card do hub Workspace), campos
`adicional_ao_mrr` e `sdr_reuniao` (dropdown vivo de responsáveis), sub-base
`reunioes_qualificadas`, a base espelho "Remuneração" e um dashboard de
CONFERÊNCIA em 5 abas (Visão geral — resumo da remuneração sobre o espelho;
AEs — valor gerado + cards por pessoa; SDRs; Atribuição — tabela editável
que liga a reunião ao SDR; Remuneração — detalhe do espelho).
Ensure-only: nada já existente é sobrescrito. Runbook PÓS-geração:

1. **Conferir o resultado do apply** (mensagem da tela de Presets): vínculos
   e cards por pessoa resolvem por NOME EXATO — typo vira erro visível na
   mensagem (nunca silêncio) e se corrige ajustando a grafia em
   Configurações → Responsáveis e reaplicando.
2. **Cotação USD do trimestre** (meta do AE Full Cycle é digitada em
   dólares): Configurações → Campos → aba Moedas — PTAX ou manual. Sem a
   cotação, o atingimento do fator fica em erro visível (nunca converte 1:1).
3. **Preencher `SDR da Reunião` nos leads qualificados** (inclusive backfill
   do mês corrente): o realizado de reuniões dos SDRs conta APENAS leads com
   o campo preenchido — a aba **Atribuição** do dashboard (v3) é o lugar:
   dropdown por linha + KPI de pendências ("Sem SDR"). As options do dropdown
   se mantêm sozinhas (responsáveis ativos; refresh no sync e nas actions de
   Responsáveis).
4. **Preencher `Adicional ao MRR` nos negócios** (manual/import) — compõe o
   "Valor gerado" junto de MRR do contrato, Implementação e Vendas do site.
5. **20% dos SDRs**: os planos SDR Full Cycle nascem com 20% sobre o valor
   para TODOS os membros; personalize exceções por membro (qualquer taxa,
   inclusive zerar) na aba Plano → bloco "% sobre o valor" → "Faixas por
   membro".
6. **Metas**: AE Closer 35.000 (R$), AE Full Cycle 10.000 (US$), reuniões 10
   (Outbound FC) e 20 (Outbound Simples) já entram como ALVO PADRÃO do plano
   (itálico na grade); digitar na célula fixa a meta do mês (vira linha de
   `goals`), limpar volta ao padrão. Inbound FC não tem meta de reuniões —
   o prêmio é por VOLUME (R$/reunião por faixa).
7. **Publicar todo mês**: a aba "Remuneração" do dashboard exibe o ESPELHO —
   só popula depois de Recalcular + Publicar na grade (Configurações →
   Remuneração). Até lá fica vazia (esperado).
8. **Limitações documentadas**: a perna "Vendas do site" contribui 0 para os
   fatores de valor dos SDRs (o Estudo não tem o campo `sdr_responsavel`);
   o match de membro por campo é por NOME EXATO — divergência de grafia
   entre o campo e `responsibles.display_name` zera o realizado (o
   agrupamento de apelidos é honrado); pessoa NOVA no time = editar os
   `responsibleNames`/cards do preset (o resto do dashboard acompanha
   sozinho pelas dimensões). Os campos `ganho_sdr_*` criados à mão seguem
   intocados (viram material de widget; os planos calculam pelos blocos de
   comissão, dirigidos por meta).

**Um registro não deve contar na remuneração do mês, ou deve contar em outro
mês** (22/12/2026; só admin). Por padrão todo registro conta no mês da data
dele. A exceção é por pessoa e pode valer só para a comissão, só para um
indicador ou para os dois:

1. Operação → Remuneração, com o mês certo no seletor: vale a Visão geral ou a
   aba Lançamentos do plano. Em plano que apura o mês anterior, os registros de
   novembro estão na remuneração de DEZEMBRO — a tela diz isso na abertura.
2. **Registros**, ao lado do nome da pessoa. A coluna "Conta em" diz onde cada
   registro conta; clique nela para escolher outro mês ou "Não contar".
   "Mudar todos" vale para os que estão na lista (a busca filtra).
3. No rodapé, **marque onde isso vale**. Aparecem só as comissões e os
   indicadores que os registros escolhidos afetam. As comissões já vêm
   marcadas e os indicadores não: assim muda o que a pessoa recebe, e a meta e
   o atingimento ficam como estão. Marque um indicador se a venda também deve
   sair (ou mudar de mês) na meta. Embaixo das listas a tela diz a consequência
   do que está marcado.
4. **Aplicar e recalcular**. Nada é gravado antes disso.

Duas regras que explicam o valor:

- Comissão com faixa pela **meta** usa sempre o atingimento do indicador. Tirar
  uma venda só da comissão não muda a faixa, só a base.
- Comissão levada para **outro mês** é paga com a faixa que a pessoa atingir
  naquele mês.

Quando a comissão conta um registro diferente do indicador, a linha dele traz a
etiqueta ("Comissão: janeiro/2027", "Comissão: não conta"). Para voltar ao
normal, escolha de novo o mês do registro: aí tudo vem marcado.

O caminho inverso (um registro de outro mês que deve contar neste) é o botão
**Trazer registro de outro mês**, na mesma tela: ele abre o mês anterior e já
oferece o mês em que você estava.

**Pagar um registro à parte, como adicional.** Use quando o valor não deve
parecer mais uma venda do mês. Em "Conta em", escolha **Adicional da comissão em
<mês>** (ou, com o mês já escolhido, marque **Pagar como adicional** no rodapé).
Depois:

- Escreva o **motivo**: ele aparece ao lado do valor na grade, no cartão da
  pessoa, no PDF, no CSV e na planilha.
- Deixe a **porcentagem** (ou o valor por unidade) vazia para usar a faixa que a
  pessoa atingir no mês do pagamento, ou digite uma só para esse registro.

O registro sai da conta padrão da comissão e vira uma linha "Adicional", logo
antes do bônus, com o cálculo dele. O total soma os dois. Para voltar ao normal,
escolha "Contar em <mês>" na linha do registro. A opção não aparece em comissão
de valor fixo nem sobre a base variável, porque nelas o registro não tem um valor
próprio para multiplicar.

Depois de aplicar, a tela diz quais meses foram recalculados, quais ainda não
têm cálculo (a escolha está guardada e entra no próximo Recalcular) e quais já
estavam publicados: esses seguem com o valor antigo nos dashboards até
**Publicar** de novo. Para desfazer, abra o mês de origem ou o de destino — o
registro segue listado nos dois. Mês fora da vigência do plano não pode ser
destino, e valor digitado à mão (ponto âmbar) vence os registros: mexer neles
não muda o que foi digitado.

**Usar a janela de períodos em NOVOS acompanhamentos** (receita curta —
qualquer widget de barra/linha/tabela agregada com dimensão de data mensal,
ex.: "Mês/ano"):

1. Editar o widget → seção **"Comparação e meta"** → bloco **"Meses e dia
   útil"** → marcar **"Janela de meses
   no card (períodos equivalentes)"**.
2. Escolher quais opções aparecem no dropdown ("3 meses", "Este trimestre",
   "6 meses", "Este semestre", "Últimos 12 meses", "Este ano"), a **janela
   padrão** e se o card expõe o seletor **"dia útil × dia cheio"**.
3. Opcional: marcar **"Alinhar meses pelo mesmo dia útil"** para o corte por
   estágio ser o modo inicial (o toggle do card alterna depois).
4. Salvar. O dropdown aparece no topo do card; a seleção é COMPARTILHADA
   entre os usuários do dashboard (como os filtros rápidos) e cada mês da
   janela mostra o recorte EQUIVALENTE ao período da barra global — a barra
   continua mandando no mês final. Em snapshots, vale a janela padrão
   congelada.

Limitação estrutural: os meses (barras) vêm das FONTES DO WIDGET — mês com
registro só em fonte de perna (`Metric.sources`) não vira barra; inclua a
fonte no widget se precisar do mês.

### 4.9 Multi-organização, Owner e acessos (0088–0094)

- **Ordem de aplicação**: 0088→0094 na MESMA janela, imediatamente antes do
  deploy (runbook em `supabase/README.md`, com as queries de conferência e os
  testes das proteções). Depois do deploy, configure a env `OWNER_USER_ID`
  (User UID da conta do Owner) na Vercel — sem ela o modo Owner nega
  sempre (fail-closed, proposital).
- **Criar uma organização**: login como Owner → tela "Como você quer entrar?"
  → Owner → "Nova organização" (admin = o próprio Owner ou conta nova
  email/senha). A org nasce VAZIA (só as core defs de `seed_org_defaults`);
  o admin loga e cria bases/campos/dashboards do zero. Excluir exige digitar
  o nome exato; a org inicial (Zapper) só sai via SQL direto.
- **Trocar o org_admin de uma org** (só via banco, por design):
  `select set_config('app.allow_protected_change','on',true);` na MESMA
  transação de um UPDATE que demova o atual e promova o novo (o índice
  parcial exige demover antes de promover).
- **Bitrix/planilha/pg_cron são da Zapper**: as tabelas de encanamento
  (`bitrix_*`, `sync_jobs`, fila de write-back) têm `organization_id` default
  Zapper — org nova usa criação manual/CSV/API de ingestão. Conectar um CRM
  de outra org é trabalho futuro (credenciais por org).
- **Acessos**: por board no ⋮ → Acesso (funções + pessoas Ver/Editar/
  Bloqueado); matriz central em Configurações → Acessos (áreas allow/deny,
  bases deny, boards). Semântica: allow de ÁREA concede só a TELA; a escrita
  dentro dela segue o papel (RLS + gate da action). Deny de área esconde
  aba/page E barra a escrita das server actions (`isSettingsAreaDenied` nos
  guards de metas/operacoes/responsaveis/moedas/integracoes/fontes/usuarios) —
  um admin negado não escreve nem chamando a action direto. Desde 27/07/2026
  as áreas `fontes`/`log`/`moedas` vivem FORA do hub (Registros → Bases/Log;
  Campos → aba Moedas) com as MESMAS chaves (rótulos da matriz indicam a nova
  casa); o deny de `fontes`/`log` esconde os botões do header de Registros e
  barra as pages, o de `moedas` esconde a aba de Campos e barra a escrita.
  Moedas estreitou de propósito: só quem tem `manage_field_definitions`
  chega a `/campos` para ver as taxas.
- **Escopo de bases do board** (⋮ → Bases) é OFERTA (listas menores), não
  autorização — para PRIVAR use o deny de base por usuário.

### 4.10 Mexeu no agrupamento de responsáveis (canonical_id, 0101)

- [ ] A resolução é 100% engine/loaders (invariante 20 da arquitetura;
      `lib/config/responsible-canon.ts`). Caminho NOVO que filtre ou agrupe
      por `responsible_id` deve passar pelos choke points
      (`expandResponsibleFilters` / merge de dims / `fetchFkLabels`) — senão o
      grupo aparece RACHADO em silêncio. Nunca recrie as RPCs para isso.
- [ ] `records.responsible_id` NUNCA é repontado — o desfazer
      (`canonical_id = null`) deve restaurar tudo. Grupo sempre PLANO: só a
      action `setResponsibleCanonical` escreve a coluna (repontea filhos ao
      mesclar um principal).
- [ ] `auth_responsible_ids()` devolve o GRUPO — mudou a semântica do grupo?
      Confira a visibilidade do vendedor também em tasks/comments/registros
      manuais (as policies reusam a função). Ampliar o grupo AMPLIA o que o
      vendedor vê — comportamento desejado (apelido = mesma pessoa).
- [ ] Snapshot grava `allowed_responsible_ids` JÁ EXPANDIDO. Mudou um grupo
      DEPOIS de criar o snapshot? Re-salve a restrição (o conjunto gravado não
      se atualiza sozinho).
- [ ] Selects de write-back (atribuir responsável — tabela editável,
      /registros) NÃO colapsam apelidos: gravam o responsável real.
- [ ] Rede de segurança: `lib/config/responsible-canon.test.ts` +
      os blocos "agrupamento de responsáveis" em `lib/widgets/engine.test.ts`
      e `lib/widgets/record-list.test.ts` (`npm test`).

### 4.11 Parcerias: base de parceiros ligada aos leads (0104–0106, 26/07/2026)

Runbook de CONFIGURAÇÃO (o código já está pronto; nada disto exige deploy):

1. **Base Parceiros**: crie via wizard de CSV (`/registros/importar` — o passo
   de Base cria a fonte e os campos custom) ou Registros → Bases. Key
   sugerida `parceiros`; ligue "criação manual" se quiserem cadastrar à mão.
   Colunas mínimas: nome (`title`) e o identificador que o lead carrega —
   ex.: `custom:email`.
2. **Campo do lead**: crie o campo no Bitrix (ex.: `UF_CRM_1784828550`,
   "Email parceiro"). O próximo sync o cataloga como
   `custom:bitrix_uf_crm_1784828550` (nasce OCULTO) — em `/campos`, renomeie e
   ligue o olho. Rode um sync **backfill** para popular o histórico (o
   reconcile incremental só toca registros modificados). Opcional (1 linha de
   código): entrada em `FIELD_LABELS` (`lib/config/bitrix-field-map.ts`) para
   rótulo/visibilidade default.
3. **Conexão lead↔parceiro**: `/campos` → aba Conexões → nova regra com
   Base A = Leads, campo `custom:bitrix_uf_crm_1784828550` ↔ Base B =
   Parceiros, campo `custom:email` (par 2 opcional como fallback). A
   comparação normaliza caixa/acentos/espaços (`matchKey`). Salvar a regra já
   roda o auto-match; dali em diante o SYNC conecta sozinho (auto-match
   incremental pós-job — procure `[sync] auto-match pós-job falhou` nos logs
   se suspeitar). Declare a regra com Leads no lado A (custo O(tocados)).
4. **Atualização recorrente da base**: re-upload de CSV com "casar com
   existentes" (por e-mail/código, `updateExisting`) ou `POST
   /api/ingest/parceiros` com chave `dck_...` (Configurações → Integrações).
5. **Análises**: dimensão `custom:bitrix_uf_crm_1784828550` (leads por
   parceiro, funciona até sem conexão) ou `match:parceiros:title` (nome
   canônico da base); campos do parceiro em fórmulas/métricas via
   `match:parceiros:custom:*` (tier, comissão…). A IA de dashboards enxerga
   tudo isso pelo catálogo vivo.
6. **Caminho por OPERAÇÕES (opcional)**: crie a operação-pai "Parceiro" em
   Configurações → Operações; em Registros → Bases → "Sub-operações
   automáticas", configure a base Parceiros (pai, campo do nome, campo do
   identificador, campo comparado no lead) e clique "Gerar agora". Cada
   parceiro vira uma sub-operação com perfil gerado; multi-seleção no filtro
   rápido de Operação e a seleção do PAI funcionam (fusão de perfis). O
   perfil gerado é reescrito a cada rodada — personalize a CONFIG, não o
   perfil da operação.
7. **Limitações** (documentadas em `docs/arquitetura.md` §4.14): dimensão
   "por Operação" e restrição de snapshot por operação NÃO enxergam
   parcerias (`operation_id` derivado fica NULL — para snapshot restrito a
   parceria use filtro fixo do dashboard); filtro de parceria em widget de
   LISTA não recorta pelo perfil (`in_ci` sem tradução no modo lista, como o
   `eq_ci`); `match:` não é campo de período e filtro `match:` no modo lista
   é ignorado.

### 4.12 Automações do kanban (0109, 27/07/2026)

Regras que movem cards ou DEFINEM CAMPOS automaticamente
(`docs/arquitetura.md` §4.15). Onde mexer e como operar:

- **Configurar**: botão "Automações" (⚡) no cabeçalho do kanban dedicado, na
  página cheia do widget e na toolbar do widget no dashboard — só p/ quem
  configura o quadro (dono/admin/acesso 'edit'), modo registros, sem colunas
  por data. As condições mesclam campo do registro, registros conectados
  (parcerias), tarefas e tempo na MESMA regra (E lógico); a primeira regra
  que casar vence. Ações: "Mover para a coluna" e "Definir campo"
  (31/07/2026 — grava um valor fixo num campo gravável; o picker só oferece
  alvos válidos e o save explica os proibidos: data, calculado, relação,
  campo casado/unificado, coluna core não-editável e o campo-espelho da
  alocação do quadro).
- **Execução**: tick por minuto (`pg-cron-kanban-automations.sql`, job
  `kanban-automations-tick`) + reavaliação pós-sync + "Executar agora". Roda
  com service role e escopo explícito de org; teto ÚNICO de 200 AÇÕES
  (movimentos + definições de campo) por quadro por rodada (o resto fica pro
  próximo tick). "Definir campo" é idempotente: registro já com o valor não
  gera escrita/audit/webhook nenhum tick.
- **Estender**: ação nova entra na união `AutomationAction`
  (`lib/kanban/automations/types.ts`, parse fail-closed estrutural) +
  decisão em `evaluate.ts` (guardas de alvo na AVALIAÇÃO — o catálogo muda
  depois da regra criada) + execução reaproveitando `executeFieldWrites`
  (`move.ts` — carimbos/recalc/audit/write-back/webhook num lugar só) +
  validação no save (`actions.ts`) e picker derivado do catálogo
  (`settableFields`) — nunca listas paralelas. Testes:
  `evaluate.test.ts`/`engine.test.ts`.
- **Diagnóstico**: cada regra guarda `last_run_at`/`last_error`/
  `last_moved_count` (contagem de AÇÕES; visíveis na própria lista de
  regras). Regra parada =
  confira `last_error` (alvo removido/oculto, campo proibido, quadro fora do
  escopo, regra malformada), o job no `cron.job` e os logs
  `[kanban-automations]`/
  `[kanban-automations/tick]`. "Executar agora" é o teste manual.
- **Comportamentos por design**: card arrastado de volta pelo usuário será
  re-movido no próximo tick se a condição ainda valer (desative a regra ou
  ajuste as condições); campo editado à mão volta ao valor da regra no
  próximo tick enquanto a condição valer (é uma regra CONTÍNUA — para
  correção pontual use "Atualizar com IA" em /registros); `wipLimit` segue
  consultivo (a automação não o
  respeita); mocks nunca movem nem recebem escrita; automação não escreve em
  quadros de bucket de data. Regras NÃO acompanham export/duplicação/IA de
  dashboards.
- **Ações em massa** (mesma entrega): seleção por checkbox no quadro + barra
  flutuante (Mover para / Gerar tarefa / Concluir tarefas / Excluir).
  Excluir REGISTROS é só admin (RLS `records_delete`) e emite
  `record.deleted`; falhas parciais aparecem num painel no topo do quadro
  com "Tentar novamente" — os cards falhos voltam sozinhos à coluna de
  origem.

#### Automação sem quadro (0127, 08/09/2026)

Aplicar `0127_automation_source_scope.sql`. A regra passa a poder ter uma BASE
como universo: `automation_rules.source_key` em vez de `widget_id`/`board_id`.

O que muda na prática:

- **Quem configura**: admin da org (as de quadro seguem em "editor do board").
  É mais restrito de propósito — a regra alcança a base inteira.
- **O que ela pode fazer**: "Definir campo". Mover de coluna exige quadro e é
  recusado no save.
- **Condições**: todas, menos "parado na coluna há N dias" (não há coluna).
  "Campo alterado há N dias" e "criado há N dias" funcionam igual.
- **Write-back**: automação de Base escreve LOCAL. O toggle "devolver ao
  Bitrix" é do quadro, e sem quadro ele não existe.

**Onde ver todas as regras.** Operação → Workflow → aba **Automações** lista as
da organização inteira (de quadro e de base), com o dono, o resumo da regra e o
último erro. Ligar/desligar e "Executar agora" funcionam dali. O painel dentro
do quadro continua existindo e é o lugar de criar regra de coluna — as duas
telas chamam as mesmas actions.

**A tabela mudou de nome (0128).** `kanban_automations` virou
`automation_rules`. A ROTA do tick NÃO mudou (`/api/kanban-automations/tick`):
o pg_cron já agendado aponta para ela, e trocar o caminho derrubaria o
agendamento até alguém reaplicar `supabase/apply/pg-cron-kanban-automations.sql`.
Aplique a 0127 e a 0128 juntas.

**Ação "Abrir tarefa" (0129).** Aplicar `0129_task_automation_link.sql`. A
regra abre UMA tarefa por registro e não repete enquanto ela estiver aberta —
concluída, a regra cobra de novo se a condição voltar a valer. O responsável
padrão é o do registro; o prazo é em dias a partir da execução (vazio = sem
prazo).

**Tarefa duplicada.** Não deveria acontecer: o índice
`uq_tasks_open_per_automation` impede duas ABERTAS da mesma regra para o mesmo
registro. Se aparecer, confira se a 0129 foi aplicada (`\d tasks` deve mostrar
`automation_rule_id`) — sem o índice, as duas camadas de proteção viram uma só,
e a que sobra não cobre corrida entre o tick e o "Executar agora".

**Regra de Base não roda.** Confira, nesta ordem: a base existe (`source_key`
tem que casar com `data_sources.key` — base renomeada vira fatal legível no
`last_error`); a regra está habilitada; e o tick está de pé
(`pg-cron-kanban-automations.sql`). O tick enumera os três tipos de dono no
mesmo round-robin.

### 4.13 Atualização em massa por IA (registros-update, 31/07/2026)

Botão "Atualizar com IA" em /registros (qualquer base/sub, p/ quem tem
`edit_record_values`; funciona SEM IA configurada via copiar-prompt →
colar-JSON). Pedidos como "todo SDR da reunião cuja fonte seja Formulário de
CRM vira Paulo Vitor Santos" viram UMA operação filtros + alterações
(`docs/arquitetura.md` §4.17). Operação:

- **Prévia é a muralha de produto**: a contagem/amostra é resolvida no
  SERVIDOR (`runRecordListWindow`) e o Aplicar exige o checkbox de
  confirmação. Recorte acima de 200 (`MAX_AI_UPDATE_RECORDS`) bloqueia —
  oriente o usuário a refinar os filtros (não há fatiamento automático, por
  desenho).
- **Mocks** são pulados e reportados; **campos de Sync** (Bitrix) são alvos
  válidos com escrita LOCAL (carimbos protegem do reconcile; nada é enviado
  ao Bitrix no v1). Auditoria: `audit_log` origin 'app' com o usuário real —
  a trilha responde "quem mandou a IA fazer isso".
- **Estender o contrato**: tipos/validador/SPEC em
  `lib/import/records/update-{types,validate,instructions}.ts` (SPEC derivado
  de constantes reais — op de filtro novo só existe se entrar em
  `FILTER_OPS`, que o modo lista traduz; teste de paridade
  `update-instructions.test.ts` quebra se faltar cobertura); core em
  `lib/ai/update-records.ts`; escrita SÓ por `updateRecordValuesBulk`
  (`lib/records/bulk-update.ts` — client RLS, nunca service role). Testes:
  `update-validate.test.ts` + `bulk-update.test.ts`.

### 4.14 Mapeamentos de valores e o preset Outbound (0117, 07/08/2026)

**Mapeamentos (de-para)** — Workspace → Operação → Mapeamentos
(`/operacao/mapeamentos`; feature de org `mapeamentos`, ligada só pelo
console `/owner`; a Zapper já nasce ON):

- **Seed inicial por org**: rodar `supabase/apply/seed-value-mappings.sql`
  (idempotente; `on conflict do nothing` — nunca sobrescreve edições feitas
  na página). A Zapper foi semeada em 07/08/2026 (1.683 cargos + 273
  segmentos dos caches do Apps Script).
- **Reaplicar aos registros**: botão "Aplicar agora" da página (ou qualquer
  edição de mapeamento — a action reaplica o domínio tocado). O import
  CSV/API da base Meetime reaplica sozinho na cauda
  (`maybeApplyMappingsAfterImport`).
- **Salvar não trava a tela (08/08/2026)**: "Mapear"/editar/excluir rodam em
  background — a linha some/atualiza na hora e as demais seguem editáveis;
  saves em sequência são JUNTADOS numa única gravação + reaplicação (fila por
  domínio), e falha reverte a linha com toast. O botão **"Mapear preenchidos
  (N)"** (cabeçalho das pendências) salva de uma vez todas as pendências com
  classificação digitada — também com uma única reaplicação.
- **Classificação automática**: valor novo passa pelo classificador
  heurístico (port do V5 do Apps Script) e pelo **banco de palavras
  aprendido** das próprias entradas (retroalimentado: cada correção
  manual/IA ensina a próxima rodada) — o classificável vira entrada com
  badge **auto** (revisável/editável na página); só o resto fica pendente.
  Erro do automático? Corrija a entrada na página — a reaplicação nunca
  sobrescreve entradas existentes.
- **Domínio novo (qualquer correlação futura)**: o caminho SEM código é a
  aba **Campos → Reclassificações** (0119) — o admin escolhe base(s), campo
  cru, campo(s) classificado(s) e categorias, e o salvar já aplica; o motor
  aprendido é o classificador (sugere a partir do que for classificado à
  mão/por IA/importado). Excluir uma reclassificação dinâmica remove o
  de-para mas PRESERVA os campos e valores já gravados. Entrada em
  `lib/mappings/domains.ts` fica reservada a domínio que precise de
  classificador CODIFICADO próprio (padrão V5) — colisão de chave com um
  dinâmico: o código vence.
- **Assistente de IA**: botão "Classificar com IA" (por domínio) propõe
  classificações para os pendentes com prévia EDITÁVEL; funciona também SEM
  IA configurada via copiar-prompt → colar-JSON de IA externa (contrato
  `mapeamentos-classify` v1). Entradas aplicadas ganham badge **IA**.
- **Pendências**: valores sem classificação viram UMA tarefa aberta por
  domínio no sino do org_admin (atualizada in-place; auto-completa quando
  zera). A lista completa está na própria página.
- **Export para trabalhar fora**: cada domínio exporta CSV (template das
  pendências — preenchido, cola de volta no assistente) e JSON (dump com
  categorias + exemplos) pelo gestor de mapeamentos (na página de
  Mapeamentos e na aba Reclassificações). Os campos alvo são
  criados pelo `ensureMappingFields` no primeiro apply, em código ou
  dinâmico.

**Preset "Outbound — Pré-Vendas"** (Configurações → Presets → Gerar) —
pré-requisitos de DADO:

- Base `meetime_outbound` criada e com o CSV do Meetime importado (campos
  `custom:cargo`, `custom:segmento`, `custom:status`, `custom:cadencia`,
  atividades etc.). O funil RR/RQ usa os LEADS do Bitrix com
  `custom:fonte = "Outro"` e Data Reunião ≥ 01/07/2026 (regra jul/2026+ do
  dashboard legado; subs `ob_rr`/`ob_rq`/`ob_noshow`).
- Mapeamentos aplicados (aba Perfil usa `custom:cargo_area`,
  `custom:cargo_nivel`, `custom:segmento_classificado`) e recalc dos campos
  calculados rodado (campo `tier_contas`).
- Regra de match "Meets Outbound" (leads ↔ meetime_outbound por e-mail) —
  alimenta "Origem das Reuniões" (`match:meetime_outbound:…`).
- Meta mensal na chave `rq_outbound` (área Metas) — alimenta o card "Meta de
  RQ" e a linha de meta da Evolução Histórica; sem meta o card mostra só o
  realizado.

### 4.15 Workflow: esquemas de automação (0125–0130, 09/09/2026)

**Onde as coisas ficam (0126).** O Workflow é a FÁBRICA: `/operacao/workflow`
cria e configura, e nada é executado ali. Cada formulário tem página própria em
`/operacao/f/<chave>` — é essa URL que se copia (o botão "Copiar link" está no
card do esquema, dentro da fábrica) e se manda ao time. O card em Operação é só
outra porta para a mesma página.

**Ligar numa organização** (na ordem):

1. Aplicar `supabase/migrations/0125_workflows.sql` (idempotente).
2. `/owner` → marcar **Workflow** na org. Sem isso o card não aparece:
   feature-off vence até um override `allow`.
3. Conferir que `BITRIX_WEBHOOK_URL` está nas Environment Variables do deploy.
   A tela de Esquemas mostra o estado (`BITRIX_WEBHOOK_URL ✓` ou `ausente`) —
   é o único lugar onde a credencial aparece, e só como presença.
4. Rodar um sync (ou `/api/sync/bitrix-reconcile`). É ele que materializa as
   opções de **Fonte** e **Etapa** e o cache `sync_config.bitrix_status_codes`.
5. Abrir `/operacao/workflow`. O esquema de fábrica é criado na primeira
   visita — ensure-if-absent por `key`, então revisitar nunca desfaz
   configuração do admin.

**O card do formulário não aparece no hub.** Três causas, nesta ordem: a
feature `workflow` está desligada para a org (`/owner`); o esquema está
desativado; ou "Aparece como card em Operação" está desmarcado no Workflow —
nesse caso o formulário existe e funciona, só é acessível pelo link direto. O
card também herda a área `workflow`: negar a área para um usuário esconde o
formulário junto.

**Dropdown de Fonte ou Etapa vazio.** O sync ainda não rodou desde a
atualização. As opções saem do catálogo (`fonte` custom e a linha core
`stage`), não de uma chamada ao CRM na hora de abrir a tela — de propósito, para
o formulário não depender do portal para renderizar. Rode um sync. Se `stage`
seguir vazio, confira em `/campos` se a coluna **Etapa** está como `selecao`
(voltada para texto, o refresh não a toca).

**Fonte gravou o rótulo em vez do código.** Sintoma: o lead vai para o CRM mas a
origem fica errada ou vazia. Causa: `sync_config.bitrix_status_codes` ausente —
sem o mapa, `toBitrixValue` degrada e manda o rótulo. Rode um sync; o cache é
regravado a cada `syncFieldCatalog`. (Mapa vazio nunca sobrescreve um cache bom,
então um sync que falhou no meio não piora a situação.)

**Criar um fluxo do zero.** Em `/operacao/workflow` → **Novo fluxo**: dê o nome
e diga o que dispara (uma pessoa preenche, ou uma automação). Ele nasce
DESLIGADO e vazio. Abra o card e monte:

1. **Campos** — o que o formulário pergunta. Em "Mais" ficam tipo,
   obrigatoriedade, lista de opções, valor padrão e "de onde vem numa
   automação" (o campo do registro que alimenta este quando quem dispara é uma
   regra).
2. **Passos** — o que o fluxo faz, em ordem. Escolha o tipo, clique em
   "Configurar" e preencha o destino de cada campo. O botão **+ ref** ao lado de
   cada valor insere as referências que existem (campos do formulário, id de um
   passo anterior, contexto do servidor) — não é para digitar `{{...}}` de
   cabeça. Nos passos do Bitrix, a lista de campos vem do próprio portal quando
   a conexão está configurada.
3. **Ligue** o fluxo. Um formulário ligado já fica acessível pelo link.

**"Rascunho não salvo" em amarelo.** Não é erro: algum passo ainda está
incompleto (base de destino não escolhida, id da entidade a alterar em branco,
nenhum campo selecionado). O editor segura a alteração na tela e grava sozinho
assim que o passo fecha. Sair da página nesse estado perde o rascunho — um passo
pela metade não vira configuração.

**Excluir um fluxo.** O botão está no rodapé do card, com confirmação. As
execuções já registradas continuam no histórico (a aba Execuções guarda a chave
do esquema). O esquema de FÁBRICA também pode ser excluído e **não volta**: o
seed roda uma vez por organização.

**Criar automação sem quadro.** Botão **Nova automação** na aba Esquemas:
escolha a Base e o painel de regras abre — o mesmo de dentro do quadro. "Mover
para a coluna" e a condição "parado na coluna" aparecem desabilitadas com o
motivo: sem quadro não há coluna nem posição para medir. Para automação DE
quadro, continue criando de dentro dele.

**Executar um esquema por AUTOMAÇÃO (0130).** No painel de automações (dentro
do quadro ou pela aba Automações do Workflow), a ação **Executar esquema** roda
os passos de um esquema com gatilho `automacao` para cada registro que a regra
selecionar. Os valores que uma pessoa digitaria saem do próprio registro: cada
campo do esquema declara de onde vem (`sourceRef`), e a regra pode sobrescrever
campo a campo.

Ligar, na ordem:

1. Aplicar `supabase/migrations/0130_workflow_run_triggers.sql` (idempotente).
2. Criar o esquema em `/operacao/workflow` com gatilho **automação** e
   preencher, campo a campo, de onde o valor vem.
3. Criar a regra. Ela **nasce em Simular** — nada sai para o destino.
4. "Executar agora" e conferir na aba **Execuções** o payload que *iria* para
   lá (o `#simulado:` marca onde entraria o id de um passo anterior).
5. Só então desmarcar "Apenas simular".

**Quantas vezes um registro é executado.** Depende do que o esquema FAZ, e isso
é derivado dos passos, não configurado:

- esquema com passo de **criação** (irreversível): cada registro é executado
  UMA vez por regra, para sempre;
- esquema só de **alteração** (repetível): reexecuta quando o que seria enviado
  MUDA — enviar de novo o mesmo payload é no-op.

Rodar o tick de novo não duplica: a trava é um índice único no banco, e a
corrida entre o tick e o "Executar agora" bate nele em silêncio (não vira erro
da regra). Teto de 5 execuções por rodada.

**Uma execução falhou.** Ela NÃO volta sozinha — de propósito. O que acontece:
o `last_error` da regra mostra o motivo, e uma tarefa é aberta em nome do
org_admin listando os registros afetados (a mesma tarefa é atualizada a cada
rodada e se completa sozinha quando não há mais falha). Depois de resolver a
causa, abra a aba **Execuções** e clique em **Tentar de novo** na execução: isso
devolve aquele registro à fila (a linha histórica permanece). Liberar não
reexecuta na hora — quem executa é o tick.

**Execução "Interrompido".** O processo morreu entre reivindicar e gravar o
desfecho. A trava continua segurando o registro de propósito: não se sabe o que
chegou ao destino. Confira no sistema externo e, se nada foi criado, use
"Tentar de novo".

**Execução `partial`.** Parte já foi criada no sistema externo e o resto não. A
mensagem aparece para quem executou, não só para o admin, justamente para
ninguém reenviar e duplicar. `workflow_runs` guarda o resultado por passo —
consulte a linha para saber o que existe lá antes de refazer.

**Acrescentar um PASSO novo** (quatro pontos, ou a UI oferece o que o executor
não sabe rodar):

1. Tipo em `lib/workflow/types.ts` + ramo no `parseStep` (fail-closed).
2. Entrada em `WORKFLOW_STEP_TYPES_CATALOG` (`lib/workflow/registry.ts`).
3. Handler em `lib/workflow/steps/`.
4. Ramo em `executeWorkflow`.

**Acrescentar uma CONEXÃO nova:** entrada em `WORKFLOW_CONNECTIONS`
(`lib/workflow/connections.ts`) + getter em `lib/env.ts`. **Nunca** faça o
executor ler `process.env` por um nome vindo do esquema — o jsonb é editável por
admin, e isso daria leitura arbitrária do ambiente do servidor
(`SUPABASE_SERVICE_ROLE_KEY`, `KEY_ENCRYPTION_KEY`). O teste
`lib/workflow/connections.test.ts` existe para travar essa porta.

**Editar uma automação (09/09/2026):** Workflow → Esquemas → clique na linha.
Vale para QUALQUER automação, inclusive as de Base, que não têm quadro para
abrir — antes esse era o único caminho, e por isso uma regra de Base era
ineditável pela fábrica. A tela é `/operacao/workflow/rule:<id>` e renderiza o
MESMO editor do painel do quadro (`automation-rule-editor.tsx`). Regra cujo
jsonb não passa no parse fail-closed aparece na lista marcada como inválida e
NÃO abre o construtor — salvar um formulário em branco por cima dela apagaria o
que está gravado.

**Automação nova no sistema (fora do motor):** acrescente uma linha em
`SYSTEM_FLOWS` (`lib/workflow/system-schemas.ts`). O teste confere que a rota de
`configuredAt` e o caminho de `code` existem — descrição desatualizada apodrece
calada, e essa lista é a única resposta para "o que este sistema roda sozinho?".

### 4.16 Acompanhamento periódico: a receita do caso "Nutrição" (0131–0134, 09/09/2026)

Esta seção é uma **receita**, não uma descrição de código semeado: nada do caso
"deals em Nutrição" existe hardcodado. O que existe é a infra (§4.24 da
arquitetura), e outra organização monta a dela com outras condições, outra
cadência e outro atributo — pela UI, sem migração e sem deploy.

**O que se quer:** todo deal que entra na etapa Nutrição passa a gerar uma
tarefa de acompanhamento a cada 15 dias, no nome do responsável dele, até uma
data; o gestor consegue mudar a cadência de um deal específico ou desligar a
série de um vendedor; e qualquer um consegue olhar a CONDUTA do vendedor
naquele lead numa linha do tempo.

**Passo 1 — a regra.** Workflow → Esquemas → **Nova automação**, escolhendo a
Base dos deals (é a porta do escopo de Base, 0127 — a regra não precisa de
quadro). Condição: `stage` = `Nutrição`. Essa condição é a **elegibilidade**: o
motor 0109 casa N condições em E, então "e o valor é maior que X" é só mais uma
linha.

**Passo 2 — a ação "Série de tarefas".**

| Campo | O que preencher no caso |
|---|---|
| Título da tarefa | ex.: `Acompanhar {{titulo}}` |
| Âncora (a data que conta) | **Mudança de campo** → `stage`. Sai do HISTÓRICO (`audit_log`), então funciona para campo que só o sync mexe |
| Cadência padrão | `15` dias |
| Quantas adiantar | `5` — além da devida hoje, quantas ficam abertas à frente |
| Sem data de início | **Não gerar nada** (padrão) ou **Contar da criação**, para o registro que já estava na etapa antes de a série existir |
| Precedência das exceções | `record` > `responsible` > `field:stage` |
| Começar em / Encerrar em | uma **data absoluta**, um campo de data, ou "quando um campo mudar" |
| Máximo por registro | vazio = sem teto |
| Responsável | do REGISTRO |
| **Conceder ao registro** | **Tree** — é este campo que faz a árvore existir |

A âncora é o **gatilho secundário** do desenho: a etapa diz QUEM entra, a
âncora diz a partir de QUANDO o relógio corre. Trocar a âncora para "criação do
registro" ou para um campo de data é troca de opção, não de código.

> **Se você montou esta regra antes de 09/09/2026, confira dois campos.** Até
> aquela data o construtor não tinha controle para "Conceder ao registro" —
> uma regra montada pela tela nascia sem o atributo `tree`, e a árvore nunca
> aparecia. E a âncora `field_changed` lia `records.field_modified_at`, que é o
> marcador de proteção do sync e fica VAZIO para campo vindo do Bitrix: a
> série rodava a cada minuto e não criava nada, sem erro nenhum para
> denunciar. Hoje a âncora lê o `audit_log` e os dois campos estão na tela.
> Abrir a regra e salvar de novo também recupera `Começar em`,
> `Descrição` e `Máximo por registro`, que a tela apagava a cada save.

**Passo 3 — a tabela com clique.** No dashboard, no widget de tabela dos deals:
construtor → **Opções avançadas** → "Ao clicar na linha" → **Atributo** →
**Tree**. Tabela sem essa opção continua exatamente como estava.

**Passo 4 — o widget Tree** (opcional): tipo `Tree`, modo histórico de um
registro. No modo livre ele vira mapa mental e não depende de automação nenhuma.

**Conferir que funcionou:**

1. Rode o tick (ou "Executar agora" na regra). Nascem a ocorrência devida hoje e
   as `Quantas adiantar` seguintes (5, por padrão), todas no nome do
   responsável do deal, com prazos espaçados pela cadência. **Nenhuma com
   prazo anterior ao ciclo em aberto**: ocorrência que venceu e ninguém fez não é
   criada retroativamente — ela aparece na Tree como galho vazio.
2. Rode o tick **de novo**. Nada nasce — a trava é por ocorrência, e o
   23505 é no-op silencioso (não vira `last_error`; se virar, é bug).
3. Avance a âncora ou reduza a cadência: nasce a próxima, com o número
   seguinte. A sequência é `floor((hoje − âncora) / cadência)`, então uma
   janela em que o tick não rodou **não** desloca as tarefas da série seguintes.

**Ajustes do dia a dia — sem abrir o construtor:**

- **Este deal é semanal:** na Tree do registro, mude a cadência no campo
  "a cada … dia(s)" **do nó da sequência**. Grava uma linha em
  `series_settings` escopo `record`; a regra não é tocada, e limpar o campo
  devolve o padrão do esquema.
- **João não participa:** exceção escopo `responsible` com `active = false`.
  Vale para ele e só para ele — e nenhuma exceção de registro o ressuscita,
  porque um "não" em qualquer escopo alcançado desliga.
- **Pausar este lead:** botão Pausar na Tree. O atributo **continua lá** e o
  histórico inteiro também; o que para é a produção de tarefas. Retomar é o
  mesmo botão. Pausar vale para o acompanhamento INTEIRO do registro.
- **Encerrar UMA sequência deste lead (10/09/2026):** conclua ou exclua uma
  ocorrência dela e responda **"e encerrar a sequência"**. Isso apaga as
  ocorrências ainda ABERTAS e grava `active = false` no escopo `record` — as
  duas metades, porque só a primeira o tick desfaz no minuto seguinte e só a
  segunda deixa a tela pedindo o que já foi abandonado. Concluídas ficam.
  **Retomar** no nó da sequência volta atrás (as apagadas não voltam).
  Desde 10/09/2026 o desligar por REGISTRO vale mesmo que a regra não declare o
  escopo `record` em "quem pode sobrescrever" — quem clica ali não abriu o
  construtor. A CADÊNCIA por registro continua exigindo a declaração.
- **Criar outra sequência para esta Base (admin, 10/09/2026):** botão **"Nova
  sequência"** no cabeçalho da Tree, ou a engrenagem no nó de um tronco para
  editar a regra existente. Abre o MESMO construtor de automação do quadro e do
  Workflow, com a Base do registro como dona. Regra nova nasce DESLIGADA.
  Um registro pode seguir várias — cada uma vira um tronco próprio na árvore.

**Mexer na tarefa pela árvore.** Clicar no lápis de um nó abre a tarefa
INTEIRA — título, descrição, vencimento, hora, hora-fim, responsável e registro
vinculado —, o mesmo painel de /tarefas, do kanban e do feed. A ocorrência
PREVISTA que ainda não virou tarefa abre esse painel já com o prazo dela
preenchido: é assim que se agenda a ocorrência do dia certo. Concluir marca o nó.
A barra lateral do clique na linha tem as mesmas ações.

**Concluir e excluir em LOTE (10/09/2026).** A aba **Tarefas** (visão lista), a
**Tree** e as tarefas **do registro** (tanto o painel do clique da linha quanto
a aba Tarefas do sheet de edição) têm caixinha de seleção por item e
"selecionar todas". Com algo marcado, a barra no rodapé oferece **Concluir** e
**Excluir**; **Esc** limpa.

Três coisas que valem saber quando alguém reportar comportamento estranho:

- **"Selecionar todas" alcança só o que está na tela**, depois dos filtros e
  da janela carregada — nunca a consulta inteira. É deliberado: a ação em
  massa tem teto de 200 por chamada, e seleção invisível é armadilha.
- **Item que sai da tela sai da seleção.** Se um filtro muda ou a lista
  recarrega, o contador cai — não é bug.
- **"Concluir" conta só as abertas.** Selecionar tarefas já concluídas junto
  não dá erro: a barra diz "N já concluída(s)" e o botão age no resto.
- **Falha é POR ITEM.** Tarefa travada, ou de outra pessoa, é recusada
  individualmente e a barra diz quantas ficaram — o lote não é abortado.
- **O espelho no Bitrix vale no lote também.** Concluir em massa fecha as
  atividades lá; excluir em massa as remove. Antes de 10/09/2026 não valia, e
  o efeito era ruim: a leitura de volta reabria tudo no minuto seguinte.

**Fazer as coisas pela árvore (10/09/2026).** Cada nó de tarefa tem o botão
**Concluir** e a lixeira, os mesmos de /tarefas. (Era uma caixinha até
10/09/2026; ao lado da caixinha de SELEÇÃO viravam duas caixas parecidas, e
quem queria selecionar concluía.) O comentário e o nó livre do mapa mental
também têm lixeira; o nó de **Alteração** não tem, de propósito — ele é um fato
do histórico do registro, não algo que alguém criou. Excluir pede confirmação, e
a tarefa excluída aqui some também da timeline do Bitrix quando o espelho está
ligado. Concluir ou excluir uma ocorrência de SÉRIE pergunta antes o que fazer
com as demais (ver "Encerrar UMA sequência deste lead", acima).

**Comentar, e deixar a IA sugerir o próximo passo (10/09/2026).** O botão
**Comentar** (ex-"Anotar") grava um comentário do registro; o botãozinho de um
nó pendura o comentário NAQUELE nó, em vez de na ocorrência de hoje.
**Salvar e analisar** grava o comentário e pede à IA que decida se ele pede um
próximo passo com data — se pedir, aparece um cartão "Agendar «título» para
dd/mm?" e o clique cria a tarefa ligada ao registro. Se não pedir, ela diz isso
e nada acontece: a maior parte dos comentários registra o que já foi feito. O
prazo sai do que a pessoa escreveu; sem prazo escrito, do intervalo usual de
follow-up (proposta enviada: 2 dias úteis; sem resposta: 3 a 5 dias; reunião
marcada: a véspera; nutrição: 14 dias). Exige IA configurada em
Configurações → Integrações — sem ela o comentário é salvo do mesmo jeito e a
tela avisa. **A IA nunca cria a tarefa sozinha**: o Agendar é de gente.

**O nome de cada ocorrência é configurável.** Na regra, o campo **"Como chamar
cada uma"** define o substantivo do tronco ("Tarefa" é o padrão; pode ser
"Follow-up", "Visita", o que a operação usar). Cada tarefa ainda pode trocar o
dela no próprio formulário — o campo **"Como chamar esta"** aparece nas tarefas
que vieram de uma série. O título da tarefa, quando existe, continua vencendo
os dois na árvore.

**Ler a árvore.** O tronco são as tarefas da série — inclusive a que **ninguém abriu**,
porque ela é derivada do calendário e não de uma linha de `tasks`. Um galho
vazio no meio é exatamente a informação que se quer: passou a quinzena e nada
aconteceu. Tarefas manuais, anotações e alterações penduram na ocorrência em cuja
janela caíram; um nó pode ser re-pendurado à mão, e só essa exceção é gravada.

### Espelhar as tarefas no Bitrix (0136)

A tarefa daqui pode virar uma **atividade** na timeline do negócio no Bitrix —
a mesma que o time lê no feed, junto dos comentários e das mudanças de etapa.
Concluir aqui fecha lá.

**Ligar (é em três níveis, do geral para o específico):**

1. **Base** — Configurações → Bases → a base (ex.: Deals) → **"Espelhar tarefas
   no Bitrix"** → *Como atividade do negócio*. Toda Base nasce DESLIGADA.
2. **Automação/série** — no editor da regra, **"Espelhar no Bitrix"**:
   `Como a Base define` (padrão), `Sempre` ou `Nunca`. Serve para desligar uma
   série ruidosa sem mexer na Base.
3. **Tarefa** — o mesmo seletor no formulário da tarefa, para o caso a caso.

`Como a Base define` **não** é "nunca": é ausência de decisão. Por isso ligar o
espelho na Base alcança as séries que já rodam, sem editar nenhuma.

**Conferir que funcionou:** crie uma tarefa com um registro vinculado que tenha
par no Bitrix, espere o tick (roda a cada minuto) e abra o negócio no portal —
a atividade está na timeline. Conclua a tarefa aqui e ela fecha lá.

**E de lá para cá (0137, 10/09/2026).** O espelho passou a valer nos dois
sentidos:

| No Bitrix | Aqui, na sincronização seguinte |
|---|---|
| atividade concluída | a tarefa fecha |
| atividade reaberta | a tarefa reabre |
| atividade apagada | a tarefa é **excluída**, de vez |
| TODO novo na timeline | vira tarefa do registro |
| comentário na timeline | vira **anotação** do registro (só nos registros com o atributo **Tree** ativo) |

E daqui para lá, além do que já havia: reabrir, remarcar, mover de fase e
**excluir** também chegam ao portal.

> **Por que isso não é "só mais um filtro do sync".** Concluir uma atividade
> **não mexe no `DATE_MODIFY` do negócio**. O reconcile inteiro busca por
> `>= DATE_MODIFY`, então o deal cuja única mudança foi "o vendedor fechou a
> tarefa" nunca voltaria na janela. O que se lê fora do período **não é o
> deal** — reler o deal não diz nada sobre as atividades dele —, é a **lista de
> atividades dos donos que têm tarefa espelhada em aberto aqui**. É a mesma
> leitura que descobre a EXCLUSÃO, porque ela não emite nada: a atividade
> apagada simplesmente não volta na lista.

**Quem manda em quê**, para não haver cabo de guerra: título, descrição, prazo
e responsável de uma tarefa já espelhada são **daqui** (a edição é levada ao
portal); a conclusão, a exclusão e a criação de um TODO novo são **de lá**. A
leitura de volta nunca sobrescreve o texto de uma tarefa que já tem par no CRM.

Só o TODO da timeline (`PROVIDER_ID = CRM_TODO`) vira tarefa — ligação, e-mail
e reunião também são "atividades" no CRM e ficariam de fora da lista de tarefas
de propósito.

**Armadilhas do espelho:**

- **Nada aparece no Bitrix:** o registro precisa ter par no CRM
  (`records.source_id`). Tarefa solta, ou registro criado só aqui, não tem onde
  pendurar a atividade — a tela diz isso em vez de falhar em silêncio.
- **Responsável errado no Bitrix:** o mapa é `responsibles.bitrix_user_id`.
  Responsável sem usuário do portal vai sem `RESPONSIBLE_ID`.
- **Ver o que falhou:** `bitrix_task_queue` guarda `status`, `attempts` e
  `last_error`. Cinco tentativas e vira `error`; o erro fica visível para o
  admin da org.
- **Não duplica:** `tasks.bitrix_activity_id` é a trava. Se uma tarefa aparecer
  duas vezes na timeline, a suspeita é aquela coluna ter sido limpa à mão.
- **Tarefa some sozinha:** é a leitura de volta funcionando — alguém apagou a
  atividade no Bitrix. A exclusão é definitiva dos dois lados (a lixeira de 30
  dias é de REGISTROS, não de tarefas).
- **Comentário não vira anotação:** só os registros com o atributo **Tree**
  ativo puxam a timeline. É uma chamada por registro, então o escopo é
  deliberadamente estreito.
- **Anotação repetida:** não deveria acontecer —
  `comments.bitrix_comment_id` marca o que já foi espelhado. Se acontecer, a
  suspeita é aquela coluna vazia.

**Armadilhas conhecidas:**

- Tarefa da série não nasce: confira a âncora (registro sem a data da âncora **nunca**
  gera — é de propósito, não silêncio de erro), a janela `from`/`until`, e se
  alguma exceção alcançada está com `active = false`. Desde 09/09/2026 a âncora
  `field_changed` lê o `audit_log`, então campo que só o sync mexe funciona;
  se a regra é antiga e nunca criou nada, é quase certo que era isso.
- Nasceu duplicado: não deveria ser possível (índice único). Se acontecer, a
  suspeita é `series_occurrence` nulo — tarefa manual da Tree não tem ocorrência
  de propósito, e é isso que distingue "o que o sistema pediu" de "o que o
  vendedor decidiu fazer".
- Excluir a regra não apaga o atributo nem a árvore
  (`granted_by_rule_id on delete set null`): o histórico do lead sobrevive à
  regra que o produziu.

### 4.17 Interface: padrão da organização, travas e tema (0141, 12/09/2026)

Tudo em **Configurações → Tema e interface**.

**Definir o padrão da organização** (org_admin): na seção "Interface padrão da
organização", escolha o valor de cada preferência. Vale para quem nunca mexeu
naquela preferência. "Sem padrão" devolve a chave ao padrão do app.

**Travar uma preferência**: marque "Travar" na linha dela e salve. Enquanto
travada, o valor da organização vence a escolha de todo mundo — e o controle
correspondente na tela aparece desabilitado, com "Definido pela organização" no
title. A escolha pessoal de cada um continua GUARDADA: destravar a devolve. Use
a trava quando quiser padronizar sem apagar nada.

**"Aplicar a todos"**: apaga o override dos membros nas preferências que a
organização define. Depois disso todo mundo passa a ver o padrão da org e pode
escolher de novo — mas o que estava escolhido **não volta**. Por isso tem
confirmação. Se o objetivo é só padronizar a visão atual, prefira a trava.

Para ajustar apenas a **própria** visão, o admin usa a **engrenagem** ao lado
do alternador cartão↔lista, no Workspace ou no painel de Operação — colunas,
altura do card, exibir descrição e exibir nível de acesso. Nada ali toca a
visão de outra pessoa. Vendedor e gestor veem só o alternador cartão↔lista; o
resto vem do padrão da organização.

Os controles valem **na hora**, sem recarregar: o que muda é estado da tela, e
a gravação vai em segundo plano. Se um controle aparecer desabilitado, a
organização travou aquela chave (o motivo está no title).

**Cores do sistema**: os dez tokens (fundo, texto, cartões, silenciado, bordas
e as três da barra lateral) têm colunas separadas para claro e escuro, porque
são cores diferentes para o mesmo papel. A preferência pessoal aplica ao vivo;
o padrão da organização tem botão de salvar. O ✕ ao lado de cada campo devolve
aquele token ao padrão. Se uma combinação ficar ilegível, "Restaurar padrão"
limpa modo, destaque, laser e todos os tokens de uma vez.

**Se uma cor não pegar depois de salvar**: o valor efetivo viaja em cookie
(`theme_tokens`). Um cookie defasado é reconciliado pelo `ThemeSync` no próximo
carregamento do app autenticado; forçar um F5 resolve. Valor que não é
`#RRGGBB` é descartado em silêncio pela whitelist — é proposital.

**Fixados na barra lateral**: o alfinete nos cards do Workspace e da Operação.
Item excluído, arquivado ou que a pessoa perdeu acesso simplesmente some da
barra — não há o que limpar à mão.

### 4.18 Metas e desdobramentos: indicadores, Tree operacional e rituais (0149, 01/10/2026)

**Aplicar o preset** "Comercial — Metas e desdobramentos 4T26" em
Configurações → Presets (admin). Ele cria, se ainda não existirem: os
indicadores (Configurações → Metas → Indicadores), as metas de out–dez/2026
(globais e por vendedor), os dados da Base manual (investimento por
componente, marketing, MRR de abertura/expansão/perda), o mapa `metas-4t26` da
Tree e o dashboard. Reaplicar não duplica nem desfaz ajustes. Responsável citado
por nome (Bruno, Felipe, Ricardo, vendedores) que não existir aparece no
relatório do apply — a meta dele é pulada e o indicador fica sem dono.

**Realizado.** Indicadores sem fórmula (empresas prospectadas, contatos,
vendas outbound…) mostram só a meta. Para ligar o realizado: Configurações →
Metas → Indicadores → editar → "Calcular realizado". Investimento, marketing e
abertura/expansão/perda de MRR vêm da Base manual — lance pela aba
"Investimento" do dashboard ou em Registros → Base manual.

**Editar metas**: na Tabela de metas com "Admin edita a meta na célula" ligado,
clique no valor. Apagar o valor exclui a meta (nunca grava 0).

**Rituais**: o nó de ritual mostra a próxima data e "Agendar próxima" (cria a
tarefa pendurada nele). Marcar "Gerar as tarefas sozinho" passa a criar pelo
tick das automações (`/api/kanban-automations/tick`, a cada minuto). Duas
tarefas para a mesma ocorrência não são possíveis (índice único) — se o botão
diz "já agendada", ela existe.

**Apresentar**: menu ⋮ do dashboard → "Apresentar" (abaixo de "Modo tela
cheia"). Antes de começar, todos os slides carregam de uma vez ("Preparando a
apresentação…" — teto de 45 s; "Começar agora" pula). ←/→ navegam, Esc sai.
Abas listadas em `settings.presentation.hiddenTabs` ficam fora (o preset deixa
a "Árvore completa" de fora). Slide aparecendo "carregando" na apresentação =
widget de fetch próprio que não avisa `useWarmupReady` (ver arquitetura §4.27).

**Preset de metas v2 (01/10/2026)**: reaplicar o preset em Configurações →
Presets traz o novo layout (slides em grade fina ocupando a tela, notas ao lado
das tabelas, meses fixos out–dez/2026, barra de período desligada). Só os
widgets do preset e as seções geridas mudam — metas, indicadores e nós
ajustados seguem intocados (ensure-if-absent).

## 5. Troubleshooting

| Sintoma | Causa provável | Ação |
|---|---|---|
| Dashboard lento/widgets com erro após Backfill ou Reconciliar em massa | O sync reescreveu todas as linhas de `records` → tuplas mortas + estatísticas defasadas; logs do Supabase mostram `57014 statement timeout` e RPC 500; a carga simultânea dos widgets realimenta o problema | Desde a 0102 o runner dispara `maintenance_analyze()` sozinho ao concluir job com >= 2.000 linhas escritas (best-effort — procure `[sync] maintenance_analyze falhou` nos logs se suspeitar que não rodou). Persistindo o sintoma, rode a **Parte A** de `supabase/apply/diagnostico-perf.sql` (`ANALYZE`, roda no SQL editor). `VACUUM` (Parte B) é secundário e NÃO roda no SQL editor (erro 25001): deixe ao autovacuum ou force via `psql` na conexão direta. Depois confira `[dashboard:timing]` nos logs da Vercel para achar widget dominante remanescente |
| Widget mostra dado de ~1 min atrás logo após editar registro/sync | Cache TTL de `run_widget_query` entre requisições (`lib/widgets/rpc-cache.ts`, default 45s) — comportamento esperado | Aguarde o TTL ou recarregue depois. Para depurar sem cache, defina `WIDGET_RPC_CACHE_TTL_MS=0` na Vercel (desliga) |
| Gráficos/KPIs ficam em "Atualizando…" e nunca carregam (estrutura abre, dados não) | Deferimento automático dos widgets de engine (26/07/2026): a page entrega a estrutura e o `DashboardClient` busca os dados via `runDeferredWidgets`; se essa action falha (sessão/erro de rede), os cards ficam pendentes | Veja o console do navegador e os logs da Vercel (`[deferred] widget … falhou`). Para isolar, defina `DEFER_ENGINE_WIDGETS=0` na Vercel — a page volta a computar tudo no RSC (rollback sem deploy) |
| UM dashboard específico segue lento (statement timeout em alguns widgets) mesmo após a correção global e após limitar o período | Widgets com colunas `match:` (registro casado): `_widget_match_expr` (0042) roda uma subconsulta correlacionada sobre `record_matches` POR LINHA do agregado; "todo o período" agrava (varre `records` inteira). As linhas de `record_matches` persistem após excluir a tabela que as gerou | 1) fixe um período padrão limitado na barra (`defaultPreset`); 2) aplique a migração `0077` (índices em `record_matches`); 3) se persistir, rode a **Parte C** de `supabase/apply/diagnostico-perf.sql` — o `[dashboard:timing]` aponta o widget e o `EXPLAIN` diz se falta a reescrita ESPELHADA de `_widget_match_expr`/`_widget_match_expr_snap` (nova migração recriando ambos os RPCs) |
| Widgets de uma base/sub-base com campo CUSTOM de período seguem lentos | Filtro de período em `custom_fields->>key` sem índice de expressão = seq scan da fonte inteira (a 0103 só cobre as 2 chaves de Data Reunião) | Rode `supabase/apply/indices-periodo-custom.sql` no SQL Editor (idempotente — cria índice parcial p/ cada `default_period_field` `custom:` configurado, de base 0110 e de sub 0082). Repita sempre que apontar uma base/sub-base nova p/ campo custom (config das duas em Registros → Bases) |
| Snapshot mostra números ≠ dashboard | RPCs divergiram (espelhamento esquecido) ou snapshot sem refresh após migração | Compare `pg_get_functiondef` das duas funções; refaça o espelhamento; "Atualizar agora" |
| Mocks sumiram de um widget/snapshot | A consulta deixou de referenciar Data Reunião (ex.: snapshot sem `default_period`, período "todo o período") | Confira o campo de período; para snapshots antigos, defina `default_period` (SQL de exemplo no `supabase/README.md`, seção 0059) |
| Mocks não contam no SQL (Mês x Mês, KPI SQL total, conversões) | (a) o predicado da sub-fonte (`sqls`: `custom:fonte in …`) vale em AND para mocks e o mock não carrega o campo (0084 corrige o lote Inbound); (b) modo "Dia útil" no card corta o mês corrente em hoje — reunião com data FUTURA fica fora até a data chegar | (a) aplique a 0084 e confira `custom_fields ? 'fonte'` nos mocks; ao criar novos mocks/subs, o mock precisa carregar os campos da segmentação; (b) alterne o toggle do card para "Dia cheio" (padrão do preset v4) |
| Vendedor não vê os próprios registros/mocks | `responsibles` sem `user_id` vinculado (ou duplicata sem vínculo) | Vincule na tela de Usuários; para mocks, ver migração 0058 |
| Sync "travado" | Job em `sync_jobs` com status `running` órfão | Reabra a página Registros (o job é detectado e retomável); em último caso, marque `status='canceled'` via SQL |
| Tick não roda (sync/snapshot/webhook/automações) | pg_cron não agendado, ou segredos ausentes no Vault | `select * from cron.job;` — confira os 8 jobs (ticks + purgas das Lixeiras + retenção do audit_log); recrie segredos conforme `pg-cron-tick.sql`; teste `POST` manual na rota com `SYNC_SECRET` |
| Banco crescendo sem explicação / `audit_log` ocupando a maior parte | Retenção não instalada — a tabela é write-only e o sync grava ~99% das linhas | `select origin, count(*) from audit_log group by 1;`. Rode `apply/sanitize-audit-log.sql` (uma vez, inclui `VACUUM FULL`) e instale `apply/pg-cron-purge-audit-log.sql`. Não acelera dashboards — o ganho é cache/backup |
| Board na Lixeira não some após 14 dias | Job `purge-dashboard-trash` não agendado (o hub esconde o card, mas a linha continua no banco) | Aplique `apply/pg-cron-purge-trash.sql`; para purgar já, rode o `DELETE` do arquivo à mão no SQL editor |
| Ruído no `audit_log` com Data Reunião | Trigger de congelamento descartando tentativas do sync (esperado) | Inofensivo — ver migração 0051 |
| Datas do Bitrix aparecem 1 dia depois (ex.: reunião do dia 17 no dia 18) | Valor datetime gravado no fuso do portal (Moscou, +03:00) sem normalização — reuniões 18h+ BRT viram o dia seguinte no prefixo | Confira `data_sources.timezone` da fonte (`Europe/Moscow`); aplique 0079+0080 e rode um Backfill (o mapper v1.4+ normaliza p/ Brasília na entrada) |
| Registros de planilha/CSV aparecem 1 dia ANTES (ex.: venda do dia 1 caindo no mês anterior — "15 vs 17 vendas do site") | Valor naive (`yyyy-MM-dd` ou hora de parede BRT) gravado em coluna core `timestamptz` SEM âncora de fuso — o Postgres assume UTC e o dia de Brasília recua (00:00 vira 21h da véspera) | Write side corrigido em 26/07/2026 (`anchorNaiveToBrasilia` no adapter de Sheets e no `ingestRows`); para o legado, rode `supabase/apply/backfill-naive-tz.sql` (bloco do Meetime roda UMA vez — ver comentários do arquivo). Snapshots congelados antes do backfill preservam o dia antigo: recapture/atualize |
| `audit_log` inchado com `source_created_at`/`source_modified_at` a cada sync (mesmo instante, formato diferente) | Reconcile comparava colunas core `timestamptz` por STRING (`valuesDiffer`): PostgREST devolve `+00:00`, mapper emite `-03:00` — toda linha "mudava" a cada sync | Corrigido em 26/07/2026 (`timestampValuesDiffer` em `lib/sync/shared.ts`, usado no sync Bitrix e no import CSV); entradas antigas do audit são inofensivas (mesmo instante) e podem ser purgadas via SQL se o volume incomodar |
| Dashboard abre com o grid esmaecido e "Carregando…" preso (só hard refresh resolve) | O widget "Filtro por campo" com valor salvo (`lastFieldFilters`) disparava uma navegação RSC na montagem só p/ sincronizar a URL; sob rajadas de `router.refresh()` do realtime (ex.: pós-recalc do preset, sync do Bitrix) a fila do router nunca drenava e o overlay nunca fechava | Corrigido em 20/07/2026 (`FieldFilterControls` v1.2: sync raso via `history.replaceState`, sem navegação). Se reaparecer, procure QUEM liga o overlay (`useNavPending().run`) na montagem — nenhum efeito de mount deve navegar |
| Webhook de saída parou | Auto-desativado após falhas consecutivas | Configurações → Integrações: ver `disabled_reason`, corrigir o endpoint e reativar |
| Tela de snapshots/listagens quebrou após deploy | Código selecionando coluna que a migração ainda não criou | Aplique o SQL pendente (regra "SQL antes do deploy") |
| CI falhou no teste de paridade RPC (`tests/rpc-parity.test.ts`) | Migração nova recriou `run_widget_query` sem espelhar `run_widget_query_snapshot` (ou vice-versa), recriou os dois em migrações DIFERENTES, ou introduziu divergência snapshot-only nova | Espelhe a mudança na função irmã NA MESMA migração (invariante 1 do AGENTS.md — inclui o par `_widget_match_expr`/`_snap`); se a divergência for snapshot-only intencional, adicione-a à allowlist do teste com comentário justificando |
| Erro de env em runtime | Variável ausente na Vercel | `lib/env.ts` diz qual; confira `.env.example` |
| Remover os mocks de vez | — | `supabase/apply/undo-mock-reuniao.sql` (única forma prevista) |
| Salvar chave de IA falha ("Não foi possível cifrar a chave") | `KEY_ENCRYPTION_KEY` ausente/inválida no ambiente (32 bytes base64) | Configure na Vercel (Production+Preview+Development, MESMO valor) e refaça o deploy; NUNCA troque o valor depois (invalida os ciphertexts já gravados) |
| Conversa de IA aborta com "resposta cortada pelo limite de tokens" | Dashboard grande demais para um turno (o modo Editar aceita resposta parcial, mas "Criar a partir de" ecoa o estado inteiro); na MESCLA do "Criar a partir de", cada referência adicional soma um JSON inteiro ao prompt | Peça mudanças menores/mais específicas por turno; na mescla, desmarque referências adicionais que não são necessárias; em último caso edite por partes (widget a widget) |
| Turno da IA demorou e estourou o tempo | Provedor lento + laço de correção (timeout 120s/chamada, orçamento ~240s; Home E a página do dashboard têm `maxDuration=300`) | Reenvie o pedido (turnos são idempotentes — a identidade canônica converge); se recorrente, troque o modelo em Configurações → Integrações |
| Edição da IA saiu errada | — | Botão "Desfazer edição da IA" (janela da Home ou painel do dashboard) restaura o snapshot pré-turno: widgets, settings e células; vale para o ÚLTIMO turno aplicado. No painel do dashboard o snapshot é PERSISTIDO (`dashboard_ai_sessions.undo_snapshot`) — sobrevive a F5; na Home continua só em memória |
| Conversa do painel "Editar com IA" sumiu/não carrega | A sessão é por USUÁRIO×dashboard (`dashboard_ai_sessions`, 0098) — outro usuário/board não vê a mesma conversa; RLS own-row + org | Confirme usuário e board; a linha é sobrescrita in place e some com o board (cascade) — não há job de limpeza para criar/monitorar |
| "Gerar presets" recriou um dashboard que eu editava por IA | Editar por IA re-identifica o board como `import:` — ele sai da gestão do preset de fábrica (comportamento esperado, avisado no seletor) | Use o board editado normalmente; o recriado é o preset de fábrica "puro" (pode arquivar/excluir um dos dois) |

## 6. Lacunas conhecidas e recomendações

Estado em 24/07/2026, fase 2 (itens 1–3 da lista original implementados — ver
§2.1 para operar os testes):

1. **Paridade das RPCs** — IMPLEMENTADA nas duas camadas: guarda ESTÁTICA
   (`tests/rpc-parity.test.ts`, diff textual módulo o bloco snapshot-only,
   roda em `npm test` sem banco) e paridade EXECUTADA
   (`tests/live/rpc-parity-live.test.ts`: a mesma config roda em
   `run_widget_query` e `run_widget_query_snapshot` sobre um snapshot SEM
   restrições recongelado e os RESULTADOS devem ser idênticos — matriz cobre
   dims, `@period` byType, unificados, operadores 0050 e o gate 0052 dos
   mocks; job `e2e` do CI, stack local).
2. **CI mínimo** — IMPLEMENTADO e ampliado: job `verify` (lint + typecheck +
   `npm test`) e job `e2e` (stack Supabase local + seed + Playwright +
   paridade executada) a cada push/PR.
3. **Testes de unidade/componente/engine** — IMPLEMENTADOS (Vitest): módulos
   puros (period/period-resolve, formulas, mock-reuniao, calc-metrics,
   sources/sub-fontes, normalize, business-days, core-defs, formula-validate,
   rewrite), componentes em jsdom (FormulaEditor/chips/preview, badges,
   Combobox, helpers puros) e os caminhos com IO do engine com cliente FAKE
   (pernas por métrica, correspondências por perna, businessDayAlign,
   comparação, top-up de mocks, aux @fonte, widget-scope). E2E (Playwright)
   cobre login, dashboard e viewer público. Lacunas honestas remanescentes:
   widgets de gráfico/grid/card (ResizeObserver/recharts), kanban/agenda no
   viewer e fluxos de escrita (builder/actions) no E2E.
4. Manter **este manual e o `banco-de-dados.md` atualizados a cada migração** — eles
   substituem a leitura das 75 migrações; desatualizados, viram armadilha.
