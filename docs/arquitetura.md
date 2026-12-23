<!-- Versão: 4.7 | Data: 22/12/2026 -->
<!-- v4.7 (22/12/2026): §4.18 — Remuneração: registro pago como ADICIONAL da comissão (`inputs.commissionExtras` → `computed.extras`), com conta e motivo próprios perto do bônus; invariante 26. -->
<!-- v4.6 (22/12/2026): §4.18 — Remuneração: a COMISSÃO pode contar registros à parte do indicador (`inputs.commissionRoutes`), sem mexer na meta; invariante 26. -->
<!-- v4.5 (22/12/2026): §4.18 — Remuneração: registro que conta em OUTRO mês (`inputs.moved`, `lib/comp/record-routing.ts`, `extraLegs`) e o caminho à vista (botão "Registros"); invariante 26. -->
<!-- v4.4 (09/12/2026): §4.8 — "Agrupar período" com sub-base: data da sub, escopo por busca própria, sem contagem dupla. -->
<!-- v4.3 (09/12/2026): §4.8 — campo Sim/Não em filtro é LISTA (true/false); aviso de literal na fórmula. -->
<!-- v4.2 (08/12/2026): §4.8 — operando com escopo de sub com grupo OU deixa de degradar (condição `or`). -->
<!-- v4.1 (08/12/2026): §4.8 — grupo OU no recorte da sub-base (0158). -->
<!-- v4.0 (08/12/2026): §4.1 — rótulo de campo repetido entre Bases resolve pela Base (forma `[Base · Rótulo]`); invariante 49. -->
<!-- v3.9 (08/12/2026): §4.1 — comparação com meta INTEGRADA ao catálogo de indicadores (rollup/direção) e grade única em 4 superfícies + evento "goal". -->
<!-- v3.8 (08/12/2026): §4.1 — base de comparação "goal" (Comparar com meta) + grade de metas mês a mês no construtor. -->
<!-- v3.7 (19/11/2026): §4.29 — tabela de registros usa rótulo e opções da Base (edição inline da Fase do negócio). -->
<!-- v3.6 (19/11/2026): §4.29 completo — fases 2–6 do esquema por Base (trigger, rótulo de UI do Bitrix, fases por pipeline, página da Base, CSV "é o mesmo dado?", FieldPicker, Métricas salvas). -->
<!-- v3.5 (19/11/2026): §4.29 Esquema por Base (0156) + invariante 48. -->
<!-- v3.4 (11/10/2026): §4.27 — Apresentar sem barras de rolagem no painel
     inteiro (não só na Tree); pan por arraste em qualquer ponto do slide. -->
<!-- v3.3 (11/10/2026): §4.27 Tree — cores, ajuste ao texto e números
     grandes dos cartões; Apresentar sem barras de rolagem. -->
<!-- v3.2 (11/10/2026): §4.27 Tree — tipografia dos cartões
     (`settings.tree.typography` + `tree_nodes.display.typography`). -->
<!-- v3.1 (11/10/2026): §4.5 "Processos inteligentes do Bitrix como Bases"
     (0155 — triagem "Novas bases de Sync", `crm.item.*`, source_id prefixado,
     write-back por `crm.item.update`, atividades `dynamic_<id>`); §4.24 nota
     da descoberta por tipos de dono; invariante 47. -->
<!-- v3.0 (11/10/2026): §4.24 "Atividades de TODOS os negócios" (0154 —
     descoberta incremental `activity-discovery.ts`, qualquer tipo, concluídas
     de 90 dias SOMENTE LEITURA) substitui o corte por Tree da 0152; §4.10 +
     invariantes 38/46 — filtro "Tem tarefa" com VÁRIOS estados. -->
<!-- v2.9 (10/10/2026): NOVA APARÊNCIA do shell (§4.7 — barra de local,
     barra lateral com Painéis/Operação, lista densa, Operação com número
     vivo, Configurações com menu vertical, EmptyState/PageSkeleton), paleta
     "Nova" da interface como opção do Tema e o estilo "Operacional" do
     dashboard (§4.28 Etapa 4 + invariante 43). -->
<!-- v2.8 (10/10/2026): §4.10 "Filtro Tem tarefa" + invariante 46 — filtro por
     estado/janela de prazo das tarefas, resolvido no ENGINE (id in / embutido);
     0153 só abre `id` no ramo de FILTRO dos dois RPCs. -->
<!-- v2.7 (09/10/2026): §4.25 "Atividades que nascem no Bitrix" + invariante
     38 — atividade desconhecida só entra com Tree ATIVO, concluída só de até
     30 dias antes da ativação (data de conclusão de lá), carga inicial ao
     ligar o Tree (0152) e série de regra desligada sem tronco na Tree. -->
<!-- v2.6 (03/10/2026): §4.15 "Portão de mudança dos ticks" + invariante 45 —
     redução do log ingestion do Supabase (0151): tick sem mudança custa UMA
     requisição; estado do sync, donos da leitura de volta e contexto de sessão
     consolidados em RPCs; getClaims no lugar de getUser; metas sem N+1. -->
<!-- v2.5 (03/10/2026): §4.26 "A tela v2" — gestor da Base manual em ABAS
     (Lançamentos · Métricas · Divisões), vocabulário de tela Métrica/Divisão/
     Opção (`lib/manual-base/vocabulary.ts`), estado otimista de todas as peças
     (`use-manual-base-store.ts`) + `onChanged` para o ⋮ e o widget,
     conferência contextual (`conferenceIssues`) e `reorderManualItems`. -->
<!-- v2.4 (02/10/2026): §4.11.4 + invariante 44 — ORQUESTRAÇÃO POR TÓPICOS dos
     assistentes de IA (roteador → recorte → escalonamento; o prompt externo é
     o MESMO texto inteiro) e os NÓS da Tree no contrato da IA de dashboards
     (seção `mapas`, `settings.tree` saneado, prévia "sem mudança"). -->
<!-- v2.3 (02/10/2026): §4.27 — "Etapa 2: peças editáveis" (a Tabela Livre
     absorve a Tabela de metas; fonte do realizado configurável; Tree com
     exibição ao apresentar, tamanho/prazo/exibição por nó (0150), cartão de
     indicador configurável, Multi-fatores, ritual multi-dia); §4.28 — barra
     da apresentação auto-oculta, PDF pelo menu ⋮ e fundo de aba fora da
     apresentação; invariante 42 ampliada. -->
<!-- v2.2 (02/10/2026): §4.28 — etapa 2 do deck: esqueleto de slide, anotação,
     rótulo direto, área, número-herói, aviso de transbordo, PDF dos slides e
     a escala tipográfica nomeada (guarda estática); invariante 43 ampliada. -->
<!-- v2.1 (02/10/2026): §4.28 + invariante 43 — ESTILO DO DASHBOARD (tokens
     semânticos por board, cascata board → org → Clássico), bloco de texto com
     markdown leve, tabela de metas de slide, palco 16:9 do modo Apresentar,
     fundo por aba, `hideInPresentation`, tema de gráfico e técnica do
     destaque, fundo do canvas da Tree. -->
<!-- v2.0 (01/10/2026): §4.27 — modo Apresentar v2: pré-render de todos os
     slides antes de começar, ajuste à altura da tela, sem barra de período nem
     ⋮ dos widgets; "Apresentar" no menu ⋮ do dashboard; meses fixos da Tree. -->
<!-- v1.99 (01/10/2026): §4.27 + invariante 42 — catálogo de Indicadores,
     Tabela de metas, Tree operacional (indicador/plano/ritual, galho por
     widget), rituais com ocorrência derivada, modo Apresentar e as seções de
     DADOS do preset (0149). -->
<!-- v1.98 (01/10/2026): §4.24 — Root v1.1: criação por RASCUNHO dentro do
     canvas (vai junto para a tela cheia), clique direito, conversão de
     anotação em comentário/tarefa pelos choke points (convertTreeNote),
     edição do texto no card, e o filtro showKinds nunca esconde anotação. -->
<!-- v1.97 (30/09/2026): §4.24 + invariante 34 — visualização ROOT da Tree
     (0148): canvas com galhos arrastáveis/colapsáveis, direção por galho,
     galho novo de qualquer nó, caminho até o Resultado; geometria como
     EXCEÇÃO relativa em tree_nodes; guarda de ciclo no deriveTree; fonte
     Livre ligada (loadMapTree). -->
<!-- v1.96 (28/09/2026): §4.18 — CRITÉRIO DE CRÉDITO POR MEMBRO
     (factor.memberCredit): "todo o recorte", "só sem responsável" e "próprio +
     sem responsável", por membro dentro do indicador. A união é resolvida no
     engine: memberScopeFor devolve alternativas DISJUNTAS e o
     runCalculatedWidget dobra a basis por alternativa (filterAlternatives) —
     RPCs intocados. -->
<!-- Versão: 1.95 | Data: 17/09/2026 -->
<!-- v1.95 (17/09/2026): §4.17 — o Gemini REBAIXA de modelo quando o degrau
     atual satura (escada cronológica em lib/ai/models.ts, até 3 modelos,
     política única em lib/ai/model-fallback.ts pendurada no getAiClient). O
     erro de transporte virou tipado (AiHttpError/AiOverloadError) — é ele que
     distingue "o modelo está lotado" de "a chave está errada" sem ler a frase
     de tela —, o aviso ganhou canal próprio (onNotice → evento NDJSON
     `notice`) e o catálogo de modelos foi atualizado (o 2.0-flash foi
     desligado pelo Google). -->
<!-- Versão: 1.94 | Data: 12/09/2026 -->
<!-- v1.94 (12/09/2026): §4.23 — a tela do formulário do Workflow ganha os
     lançamentos recentes ao lado (com link do CRM) e o "Preencher com IA"
     (contrato formulario-preencher v1, que NÃO escreve: preenche as caixas e
     quem lança é a pessoa). -->
<!-- v1.93 (12/09/2026): §4.15 — condição de automação sobre DATA compara por
     DIA de Brasília (`brasiliaDayOf`), não por string. Invariante 40: o dia sai
     da FORMA do valor, e a divergência com o SQL é deliberada porque estas
     condições nunca descem ao RPC. -->
<!-- Versão: 1.93 | Data: 12/09/2026 -->
<!-- v1.93 (12/09/2026): §4.7 — exibição do hub virou estado de cliente
     (respondia só após recarregar), engrenagem admin-only, abas de
     Configurações revertidas, "voltar" passou a levar à tela anterior e a cor
     externa do dashboard deixou de vazar para dentro dos widgets. -->
<!-- v1.92 (12/09/2026): §4.7 — preferências de INTERFACE em três camadas
     (padrão do app → org, com trava por chave → usuário; 0141), tokens de tema
     configuráveis (conjunto curado, por modo) e a superfície EXTERNA do
     dashboard, que passou a pintar o entorno além da caixa do grid. -->
<!-- v1.91 (11/09/2026): §4.5 (Sheets) — a identidade da linha da planilha
     deixou de ser só o hash de nome+data: renomear a empresa criava registro
     novo e deixava o antigo órfão somando nos dashboards. Adoção por
     impressão digital (e-mail + dia) no adapter + varredura do push (0140)
     para a linha realmente apagada. -->
<!-- v1.90 (11/09/2026): §4.24 — o turno da IA do comentário saiu da Server
     Action para /api/tree/ai-turn. Server Action é despachada uma de cada vez
     por cliente: um turno de 240s segurava loadRecordTree e a Tree não
     carregava outro registro durante a análise. -->
<!-- v1.89 (11/09/2026): §4.24 — o alvo da IA de tarefas ganhou `tarefa_data`
     (sem ela, ocorrência de série era inendereçável e a IA devolvia a pergunta),
     o verbo `adiar_sequencia` + `series_settings.snooze_until` (0139), e a
     análise virou conversa persistida num dock compartilhado do painel. -->
<!-- v1.88 (10/09/2026): §4.24 — o "Salvar e analisar" da Tree passou a propor
     criar/editar/concluir/excluir (até 3). `excluir` entra como MODO do mesmo
     validador (allowDelete), /operacao/tarefas segue sem; ocorrência de série
     não é alvo de exclusão (o tick a recria); e o executor por ação virou
     compartilhado em lib/ai/apply-task-action.ts. -->
<!-- v1.87 (10/09/2026): §4.17 — o adaptador do Gemini transmite SEMPRE (o
     `:generateContent` apanhava 503 sob carga enquanto o painel do dashboard,
     que transmite, passava no mesmo minuto) e falha de transporte passou a
     repetir em fetchProvider, com a linha entre 429/5xx e 4xx de contrato. -->
<!-- v1.86 (10/09/2026): §4.24 — a Tree passa a CONDUZIR: cria e edita a
     automação da sequência pelo MESMO AutomationRuleEditor (host novo, dono é
     a Base), desenha um tronco POR SÉRIE (com uma, saída byte-idêntica),
     pergunta o que fazer com as demais ao concluir/excluir uma ocorrência
     (apagar as abertas E desligar por registro), troca a caixa de concluir por
     um botão "Concluir" e o verbo do comentário por "Comentar" — com
     "Salvar e analisar", que reusa o contrato tarefas-edit inteiro para propor
     (nunca gravar) o próximo passo. Invariantes 33 e 34 atualizadas. -->
<!-- v1.85 (10/09/2026): §4.24/§4.25 — a leitura de volta estava pendurada num
     ramo INALCANÇÁVEL do runner e nunca rodou; passa a rodar no fim real do job
     e, sem a timeline, a cada minuto. A guarda de truncamento ("não vi" não é
     "não existe") antes do ramo de exclusão. Na série: janela reposta por
     CONCLUSÃO (occurrencesToOpen), revogação de quem sai do recorte,
     antecedência configurável do espelho (mirrorLeadDays) e a 0138, que tira
     as linhas de série do índice da 0129. Invariante 33 atualizada. -->
<!-- v1.84 (10/09/2026): §4.25 — seleção múltipla de tarefas e anotações (o
     hook único, a cascata tri-estado da Tree) e a correção do espelho nas
     ações em massa, que com a leitura de volta da 0137 virou regressão. -->
<!-- v1.83 (10/09/2026): §4.25 nova — o Bitrix nos DOIS sentidos (0137): o que
     se busca fora do período é a lista de ATIVIDADES dos donos com pendência,
     nunca o negócio (reler o deal não diz nada sobre as atividades dele), e é
     a mesma leitura que detecta exclusão (por ausência). Invariantes 38 e 39.
     Junto: a Tree passou a concluir e excluir, o nó de alteração nunca existiu
     (audit_log.created_at → changed_at) e o substantivo da ocorrência virou
     dado — a palavra que estava no fonte foi removida de todo o documento. -->
<!-- v1.82 (09/09/2026): §4.24 — a âncora `field_changed` lê o HISTÓRICO
     (audit_log), nunca `field_modified_at` (que é o marcador de proteção do
     sync e ficava vazio para campo do Bitrix); as ocorrências futuras
     (`lookahead`); pausar que realmente pausa; a tarefa editável na Tree e na
     barra lateral; e o espelho da tarefa como Atividade do CRM (0136).
     Invariantes 36 e 37 novas; 33 corrigida. -->
<!-- v1.81 (09/09/2026): §4.23 — a lista do Workflow leva a uma TELA de
     construção (/operacao/workflow/[item]) e o editor de regra virou
     componente único do sheet e da tela; seções no lugar do filtro por tipo
     e um "Novo esquema" só. §4.24 — a Tree troca de registro no mesmo frame
     do clique (payload com escopo; título vindo do foco) e o loader caiu de
     6 idas ao banco para 3. -->
<!-- v1.80 (09/09/2026): §4.24 — o foco de registro do painel (efêmero, com
     contagem de seguidores para decidir o destino do clique) e a janela da
     Tree por ocorrência; a seção de configuração do widget, que faltava.
     Invariante 34 ganha a regra do corte por ocorrência. -->
<!-- v1.79 (09/09/2026): §4.24 nova — atributos do registro (0131),
     série de tarefas periódicas com trava POR OCORRÊNCIA derivada
     (0132), a Tree derivada que só persiste a exceção (0133) e o
     visual_type tree (0134), mais o clique da linha da tabela.
     Invariantes 33 (ocorrência derivada + cascata de cadência),
     34 (árvore derivada com exceções) e 35 (registry de atributos em
     código; pausar não exclui). -->
<!-- Versão: 1.78 | Data: 08/09/2026 -->
<!-- v1.78 (08/09/2026): §4.5 — rotas de push sem cauda global: /api/sync/sheets
     (e /api/ingest) trocam runAutoMatch + recalcAllFormulaFields (O(N) na
     tabela toda, estourava o teto de 60s da Vercel — 504 em todo push) pela
     cauda INCREMENTAL única de lib/sync/post-ingest.ts (auto-match dos types
     tocados + recalc dos touched ∪ recém-casados ∪ parceiros, com orçamento
     de tempo); adapter da planilha reescrito em LOTE (responsáveis/existentes/
     leads por e-mail em chunks; UPDATE só quando algo muda — sem bump de
     last_synced_at em linha inalterada) e Apps Script v1.1 envia em chunks de
     ≤500 (o servidor segue aceitando o push inteiro legado, com guardas
     20k linhas/4 MB). Guarda: tests/sync-tails.test.ts. -->
<!-- Versão: 1.77 | Data: 29/08/2026 -->
<!-- v1.77 (29/08/2026): §4.18 — acabamento da planilha (Apps Script v3.5):
     (a) linhas de grade do Sheets desligadas por aba (setHiddenGridlines) —
     a grade nativa risca a planilha inteira, inclusive o vazio entre cards, e
     competia com as bordas desenhadas; (b) divisórias VERTICAIS dentro das
     tabelas de registros do detalhamento, a tabela mais densa da planilha (as
     horizontais seguem só sob o cabeçalho); (c) a coluna "Quanto gerou (R$)"
     passa a ser MOEDA nas duas variantes de linha (detailRow e
     detailRowMoney) — é sempre reais, mesmo em fator de contagem, e saía como
     número comum. Exige republicar o .gs. -->
<!-- Versão: 1.76 | Data: 29/08/2026 -->
<!-- v1.76 (29/08/2026): §4.18 — VAZAMENTO de plano entre pessoas no
     detalhamento do export. A matriz de lib/comp/detail.ts enumerava
     membro × plano pela presença de LANÇAMENTO; a Visão geral enumera pelos
     membros CONFIGURADOS (explicitMemberIds). Como estreitar memberIds não
     apaga os comp_entries já gravados, quem saiu do plano continuava levando
     os indicadores dele para a aba Det-<Nome> — duas metades do mesmo export
     discordando sobre quem está no plano. DetailPlan ganha `memberIds`
     (subárvore de operações resolvida viva, como no recompute; null = todos os
     ativos) e as duas passadas do loadCompDetail compartilham o gate único
     planAppliesToMember (configurado E com lançamento). -->
<!-- Versão: 1.75 | Data: 28/08/2026 -->
<!-- v1.75 (28/08/2026): §4.18 — duas adições. (a) BÔNUS no detalhamento: o
     bônus entra no total do mês (computeEntry) mas não tinha linha na aba
     Det-<Nome>, que fechava com um "Total" incluindo um valor ausente da aba
     inteira — justo o documento onde se vai conferir. CompDetailPlan.bonuses
     sai do MESMO `derived` do monthTotal (inputs.bonuses, sem consulta nova) e
     usa o kind `bonus` já existente (não exige republicar o .gs); rótulo único
     em bonusRowLabel, compartilhado com a aba do mês. (b) CRÉDITO DE EQUIPE:
     factor.memberTeams (id canônico do líder → ids dos liderados) faz o
     memberFilterFor somar a equipe ao próprio membro, para remunerar LÍDER
     cujas oportunidades ficam em nome do time. Vale nos dois modos de crédito;
     SEM equipe o filtro sai byte-idêntico ao de hoje (invariante pinada). O
     detalhamento avisa de quem são os registros de terceiros (detailTeamNote) e
     o save do plan-editor RE-EMITE memberTeams (regra do presetKey). -->
<!-- Versão: 1.74 | Data: 27/08/2026 -->
<!-- v1.74 (27/08/2026): §4.18 — a Remuneração passou por uma revisão de
     LEITURA: o demonstrativo tem dois públicos (colaborador e RH) e atendia
     só o primeiro. (a) Planilha ganha bloco de CONTEXTO no topo (competência,
     mês APURADO via apuracaoRef, situação publicado/prévia de published_at,
     data de geração), RESUMO da folha por pessoa com link p/ a aba de detalhe
     — que substitui o rodapé summaryTotal — e LEGENDA das colunas no fim;
     peso 0 emite "—" em vez de célula vazia. Kinds novos meta/roster*/legend*.
     (b) Apps Script v3.4: estilos dos kinds novos, TETO de largura (autoResize
     sem limite alargava a coluna de prosa e empurrava o resto para fora da
     tela) e percentual com 1 casa. (c) VOCABULÁRIO de leitor em todas as
     superfícies: fator→indicador, alvo→meta (some a frase-muleta "Alvos são
     metas"), Base→Origem no detalhe, "Vale (R$)"→"Quanto gerou (R$)", sem
     ⇒/≥/≠ nem jargão de modelo de dados. (d) O card do colaborador rotula o
     total (era o único elemento sem rótulo), separa a "Base variável" das
     linhas que somam e passa a mostrar a memória de cálculo EM TELA. (e) CSV
     e PDF adotam o MESMO registro — o CSV deixa de ser byte-idêntico
     (colunas/ordem seguem pinadas) e o PDF ganha a legenda impressa. -->
<!-- Versão: 1.73 | Data: 22/08/2026 -->
<!-- v1.73 (22/08/2026): §4.18 — saiu a linha "Cada X vale R$ Y" do
     detalhamento (repetia a fórmula do bloco de comissão logo abaixo; em fator
     de dinheiro era a taxa em outras palavras). Com ela saíram
     detailUnitValueNote e os campos unitValue/unitLabel do CompDetailFactor.
     A coluna "Vale (R$)" por registro FICA. -->
<!-- Versão: 1.72 | Data: 22/08/2026 -->
<!-- v1.72 (22/08/2026): §4.18 — comissão exibida UMA vez (no fator-gatilho;
     plano vira fallback), coluna "Descrição" com a composição da linha no
     bloco fundido, e CONSERTO dos hiperlinks do Apps Script: a fórmula
     =HYPERLINK escrita por setValues é parseada no LOCALE da planilha (pt-BR
     usa ';'), então toda célula de link virava #ERROR!; agora é rich text
     (setLinkUrl). Script v3.2 — REPUBLICAR. -->
<!-- Versão: 1.71 | Data: 19/08/2026 -->
<!-- v1.71 (19/08/2026): §4.18 — detalhamento: linhas do bloco fundido COLAPSAM
     por registro (a mesma empresa saía uma vez por operando; total passa a
     contar distintos e a coluna "Operando" saiu), operando sem registros não
     vira bloco (avisos sobem para o fator; fator todo vazio declara o vazio uma
     vez) e a escada por atingimento declara a META do gatilho (detailTargetNote
     + absoluto por degrau). Apps Script INTOCADO. -->
<!-- Versão: 1.70 | Data: 17/08/2026 -->
<!-- v1.70 (17/08/2026): §4.18 — CONSERTO do agrupamento do detalhamento: a
     config virou `byFactor[factorId] = { into, folded }` (bloco PRINCIPAL que
     RECEBE os dobrados). O shape anterior (separateByFactor) era inerte num
     fator de 2 operandos — um desmarcado sozinho seguia em bloco próprio e a
     lista vazia era descartada pelo save. Bloco fundido herda o rótulo do
     principal e marca mergedFrom; Σ só com unidades iguais (senão sumParts).
     Legado convertido em resolveFactorGrouping. Apps Script INTOCADO. -->
<!-- Versão: 1.69 | Data: 17/08/2026 -->
<!-- v1.69 (17/08/2026): §4.18 — MEMÓRIA DE CÁLCULO no detalhamento no lugar da
     prosa: módulo puro lib/comp/payout-math.ts (commissionRolesOf, tierLadder
     com as faixas não alcançadas visíveis, unitValue/resolvedUnitValue — null
     quando a relação não é linear), coluna "Vale (R$)" por registro, conta do
     payout no cabeçalho, escada de faixas e bloco de comissão do plano;
     conferência virou numérica (detailReconcileNote/DETAIL_COMBINED_NOTE
     saíram). Agrupamento dos blocos configurável POR PLANO
     (config.detailGrouping + groupOperands: fusão de APRESENTAÇÃO, recorte
     intocado) pela engrenagem do card da Visão geral. Apps Script v3.1 —
     REPUBLICAR. RPCs de widget INTOCADOS. -->
<!-- Versão: 1.68 | Data: 16/08/2026 -->
<!-- v1.68 (16/08/2026): §4.18 — CORREÇÃO do recorte do detalhamento: passa a
     ser por OPERANDO (factorOperands/operandRecordQuery espelham
     expandAggFormula → lowerSourceScopedOperands → basisKeysFor), com as
     condições de SOMASE, o escopo de fonte (universo + data própria) e o
     recorte de "campo preenchido" derivado do SQL da RPC. A conferência só
     compara quando há número único (listedForCompare); fórmula combinada não
     acusa mais divergência falsa. -->
<!-- Versão: 1.67 | Data: 16/08/2026 -->
<!-- v1.67 (16/08/2026): §4.18 — DETALHAMENTO por registro da Remuneração:
     núcleo único lib/comp/detail.ts (factorRecordQuery espelha o recorte do
     engine; runRecordListWindow; avisos de divergência estrutural) servindo
     o painel de conferência da tela (comp-detail-panel + detail-actions,
     admin) e as abas Det-<Nome> do export (payload v3: `details` + `links`,
     detailTabName puro, abas órfãs apagadas pelo script). Demonstrativo com
     início/fim de cada colaborador destacados (memberTotal sempre emitido,
     2 blanks, fundo/borda/altura no .gs v3.0 em duas passadas com
     =HYPERLINK("#gid=…")). Export do vendedor removido. RPCs de widget
     INTOCADOS; o realizado segue só do runCalculatedWidget. -->
<!-- Versão: 1.66 | Data: 12/08/2026 -->
<!-- v1.66 (12/08/2026): §4.10 — botão "+" de criação manual no widget de
     tabela modo lista (settings.showAddRecord, opt-in nas Opções avançadas;
     gate único manualEntryRootSource em lib/sources.ts: UMA Base raiz com
     manual_entry + edit_record_values; 3 slots de render no card; opções via
     listRecordCreateOptions lazy; refresh debounced pós-criação) e campos
     OCULTÁVEIS do RecordCreateSheet ("x" por campo opcional + lista "Campos
     ocultos (N)"; chrome de UI em localStorage
     registros:hiddenCreateFields:<fonte> — useHiddenCreateFields; prefill
     oculto vira input hidden p/ o quick-create do kanban não perder a
     coluna). RPCs e createRecord intocados. -->
<!-- Versão: 1.65 | Data: 08/08/2026 -->
<!-- v1.65 (08/08/2026): §4.19 — gestor de mapeamentos migrado ao save
     otimista em background (§4.10, useBackgroundSave; sem transition global):
     pending/revert por linha, action em LOTE saveMappings (UM upsert + UMA
     reaplicação) alimentada por fila COALESCEDORA por domínio (flushes
     encadeados — nunca duas reaplicações em paralelo) e botão "Mapear
     preenchidos (N)" p/ salvar todas as pendências preenchidas de uma vez.
     Opt-out { revalidate: false } nas actions da página. -->
<!-- Versão: 1.64 | Data: 07/08/2026 -->
<!-- v1.64 (07/08/2026): §4.21 — LIXEIRA de registros (soft delete 0121:
     records.deleted_at/deleted_by; trigger enforce_records_trash_guard —
     admin-only; leitores filtram deleted_at is null nos choke points; RPCs
     0121 com o predicado ESPELHADO — snapshot_records ganha deleted_at
     sempre-null; purga 30d por pg_cron; página /registros/lixeira;
     record.deleted no trash + record.restored no restore) e SELEÇÃO EM MASSA
     em /registros (checkboxes + RecordsBulkBar: edição manual de campos e IA
     sobre selecionados via MODO SELEÇÃO do contrato registros-update —
     validador { selection: true }, ids por argumento das actions; exclusão →
     lixeira; kanban trocou deleteRecordsBulk por trashRecordsBulk). Duplo
     clique na linha abre o painel (instância única içada) e a tabela ganhou
     hover-edge pan (useHoverEdgePan). Invariante 30 nova. -->
<!-- Versão: 1.63 | Data: 07/08/2026 -->
<!-- v1.63 (07/08/2026): §4.19 v4 — domínios DINÂMICOS de reclassificação
     (tabela mapping_domains 0119, criados pela aba Campos → Reclassificações;
     registry EFETIVO código ∪ banco em lib/mappings/registry.ts, parse
     fail-closed, colisão de key: código vence; export CSV/JSON do domínio em
     lib/mappings/export.ts — CSV template byte-compatível com o colar do
     assistente) e §4.20 — dimensão CONDICIONAL (Dimension.caseFormula:
     expressão SE/E/OU que reclassifica os valores da dim em rótulos, 100%
     engine via lib/widgets/case-dim.ts — fold simples no bucket-merge p/ refs
     do próprio campo, expansão/contração client-side p/ multi-campo; RPCs
     intocados). Invariantes 28 (dinâmicos) e 29 (case dim) atualizadas. -->
<!-- Versão: 1.62 | Data: 07/08/2026 -->
<!-- v1.62 (07/08/2026): §4.19 v3 — motor de classificação APRENDIDO genérico
     (banco de palavras auto-alimentado, lib/mappings/classify/learned.ts:
     buildWordBank/suggestFromBank sobre as entradas do próprio domínio,
     votos por token ponderados por pureza + thresholds de confiança; nunca
     chuta), composto ao classificador codificado por composeSuggester
     (lib/mappings/domains.ts — específico V5 primeiro, aprendido como
     fallback e ÚNICO motor de domínio novo sem código) e resposta da IA
     EXTERNA aceita também CSV (lib/import/mappings/csv.ts —
     csvToClassifyJson converte cabeçalho "valor,<fieldKey|rótulo>" ao
     contrato antes do validador; só no fluxo colado do preview). -->
<!-- Versão: 1.61 | Data: 07/08/2026 -->
<!-- v1.61 (07/08/2026): §4.19 v2 — classificação AUTOMÁTICA (port fiel do
     classificador V5 do Apps Script em lib/mappings/classify/*; valores sem
     entrada viram entradas origin='auto' na aplicação — 0118 adiciona a
     coluna origin manual/seed/auto/ai), dropdowns com categorias canônicas ∪
     usadas (datalist) e ASSISTENTE DE IA "Classificar com IA" (contrato
     mapeamentos-classify v1 em lib/import/mappings/*, core em
     lib/ai/classify-mappings.ts, padrão §4.17 com prévia EDITÁVEL e fluxo
     copiar-prompt → colar-JSON). Invariante 28 atualizada. -->
<!-- Versão: 1.60 | Data: 07/08/2026 -->
<!-- v1.60 (07/08/2026): §4.19 — MAPEAMENTOS DE VALORES (de-para, 0117):
     tabela value_mappings + domínios em código (lib/mappings/domains.ts:
     cargo → cargo_area/cargo_nivel; segmento → segmento_classificado, base
     Meetime), aplicação como ESPELHO DERIVADO (lib/mappings/apply.ts,
     service role + org explícita, carimbos fmod+locally_modified_at, sem
     audit/webhook), pendências notificadas por TAREFA do org_admin
     (lib/mappings/notify.ts), card de Operação org-específico
     /operacao/mapeamentos (feature "mapeamentos") e hooks nas caudas de
     import CSV/API. Preset novo "Outbound — Pré-Vendas"
     (lib/presets/outbound.ts — regras jul/2026+ do dashboard legado: subs
     ob_rr/ob_rq/ob_noshow sobre leads fonte "Outro" por Data Reunião;
     perfil/esforço sobre a base meetime_outbound; meta rq_outbound). RPCs
     intocados; invariante 28. -->
<!-- Versão: 1.59 | Data: 06/08/2026 -->
<!-- v1.59 (06/08/2026): §4.8 — sub-base que IGNORA o filtro de período
     (sub_sources.ignore_period, 0116): applyPeriodToFilters particiona as
     fontes cobertas (record_type todo-isento sai do byType; misto força o
     sintético com record_types = quem respeita — pass-through do wrapper
     _widget_wrap_record_types de 0054, espelhado no modo lista),
     planSourceLegs nunca absorve a sub-ignorante (vira perna extra; demovida
     da principal quando há candidata do mesmo record_type que respeite) e os
     scopedAuxInputs removem o sentinela pré-sintetizado p/ escopo isento.
     RPCs intocados; invariante 10 atualizada. -->
<!-- Versão: 1.58 | Data: 05/08/2026 -->
<!-- v1.58 (05/08/2026): hub Workspace com abas internas Painéis/Operação
     (?aba=) e CARDS DE OPERAÇÃO (lib/operacao/cards.ts — catálogo em código,
     sem UI de exclusão): Agenda/Tarefas viraram cards padrão (saíram do nav
     lateral; páginas movidas p/ /operacao/agenda|tarefas com stubs de
     redirect) e Remuneração virou card org-específico em
     /operacao/remuneracao (ex-aba de Configurações; chave de área histórica
     "remuneracao" intocada). §4.18, bullets do hub/agenda e overrides. -->
<!-- Versão: 1.57 | Data: 03/08/2026 -->
<!-- v1.57 (03/08/2026): §4.2 — listas "Aplicar a" dos filtros ofertam widgets
     de TODAS as abas, agrupados por aba com check-all tri-state (mudança SÓ
     de UI — o runtime sempre foi global; prop boardWidgets ao lado de
     siblings, que segue só-da-aba p/ Páginas). A migração legada
     targets→excludedTargets computa sobre o pool global (antes o re-save
     re-incluía em silêncio widgets de outras abas fora da whitelist). -->
<!-- Versão: 1.56 | Data: 02/08/2026 -->
<!-- v1.56 (02/08/2026): §4.18 — demonstrativo do export p/ Google Planilhas
     reorganizado por COLABORADOR: sem quadro-resumo no topo — seção única por
     pessoa (nome 1×, total consolidado + composição sheetSummaryNote no
     cabeçalho), planHeader por plano, memberTotal com 2+ planos e Total geral
     só no rodapé (2+ pessoas). Omissões: rótulo "Peso" sai sem fator com peso;
     linha "Base variável" segue baseParticipates corrigido (flat não usa a
     base; totalFormula com comp:base usa). Kinds novos planHeader/memberTotal
     na whitelist (summaryHeader/summary reservados); Apps Script v2.1 com os
     estilos (script 2.0 degrada p/ texto puro até republicar). -->
<!-- Versão: 1.55 | Data: 02/08/2026 -->
<!-- v1.55 (02/08/2026): §4.18 — payload v2 do export p/ Google Planilhas:
     DEMONSTRATIVO (resumo + detalhe na aba do mês) gerado por compSheetReport
     (lib/export/comp-sheet.ts; 7 colunas fixas, título em headers, kinds por
     linha — whitelist COMP_SHEET_KINDS em lib/comp/sheets-export.ts) e
     renderizado POR KIND no Apps Script (moeda/%/bold/larguras fixas; sem
     autoResize/merge; degradação bidirecional script v1 × payload v2). Frases
     do demonstrativo SÓ em commission-label.ts (sem jargão interno — pinado);
     compReportValues REMOVIDO (CSV segue byte-idêntico via
     statementBreakdown). -->
<!-- Versão: 1.54 | Data: 02/08/2026 -->
<!-- v1.54 (02/08/2026): §4.18 — export p/ GOOGLE PLANILHAS (0115): Apps
     Script Web App "executar como usuário que acessa" cria/atualiza a
     planilha no Drive do PRÓPRIO usuário (aba por mês; sem credencial Google
     no app). Handshake por TICKET single-use (token sha256 at rest, TTL 15
     min, GET consome/POST completa, 404 uniforme) em
     /api/sheets-export/[token]; vínculo durável em comp_sheet_links; URL do
     Web App por org em sync_config 'comp_sheets_webapp' (UI no toolbar da
     Visão geral). -->
<!-- Versão: 1.53 | Data: 02/08/2026 -->
<!-- v1.53 (02/08/2026): §4.18 — EXPORTAÇÃO CSV/PDF da Remuneração (Visão
     geral do admin + my-comp-view do vendedor): 100% client-derived das
     mesmas props (nenhuma action/RPC nova). CSV pelo builder puro
     lib/export/comp.ts (mesmo computeEntry; memória via commissionMemory;
     convenções de lib/export/csv.ts) e "PDF" = impressão do navegador
     (comp-report-print.tsx: portal [data-print-root] + @media print de
     globals.css; CompPlanCard reutilizado + entryMemoryLines por card). -->
<!-- v1.52 (01/08/2026): §4.18 + invariante 26 — CONDIÇÕES DO RECORTE POR FATOR
     (factor.filters com UI no plan-editor): recorte configurável do realizado
     aplicado ANTES do filtro de membro na mesma consulta; parse restrito aos
     10 ops de FILTER_OPS, `in` → array, sources por-filtro descartado,
     operation_id proibido no savePlan; o save RE-EMITE os filtros (antes o
     round-trip do editor os destruía) e a prévia da fórmula os aplica. -->
<!-- v1.51 (31/07/2026): §4.18 + invariante 26 — APURAÇÃO SOBRE O MÊS ANTERIOR
     (comp_plans.config.apuracao: "mes_anterior"; padrão da Zapper/preset):
     lançamento M apura realizado/metas/taxas de M-1 via apuracaoRef, com o
     deslocamento DENTRO dos loaders (contrato anti-dupla-conversão);
     entry/espelho ficam no mês de pagamento; computed.ref carimba a janela.
     UI da Remuneração: navegação de mês leve (rascunho + commit debounced,
     picker mês/ano + "Hoje", replace + useNavPending, grade travada durante a
     troca), aba via ?aba=plano com catálogo do editor condicional
     (editorCatalog), piso de ano 2020 na page (URLs presas em 2000). -->
<!-- v1.50 (31/07/2026): (a) §4.17 + invariante 25 — assistente "Atualizar com
     IA" (contrato registros-update v1): atualização em MASSA por filtros +
     alterações; prévia server-side OBRIGATÓRIA via runRecordListWindow
     (contagem exata + amostra; IA nunca emite ids; sub-fontes aceitas), apply
     re-resolve ids e escreve SÓ pelo novo choke point updateRecordValuesBulk
     (client RLS; teto 200 = MAX_AI_UPDATE_RECORDS; mocks pulados; sync-field
     local-only); ops de filtro = FILTER_OPS estrito. (b) §4.15 + invariante
     23 — ação set_field nas automações do kanban: idempotente no snapshot
     (decideActions), alvos proibidos por setFieldTargetError (avaliação +
     save + picker), executor único executeFieldWrites (moves + sets), teto
     único MAX_ACTIONS_PER_RUN. RPCs intocados; sem migração. -->
<!-- v1.49 (31/07/2026): recursos SOB DEMANDA por org (0114) — org_features
     (linha por org; escrita service-role-only) + lib/config/org-features
     (parse fail-closed) + AREA_FEATURES em access.ts (feature-off vence até
     override allow; barra page/aba/escrita/matriz) + requiresFeature no
     PresetDashboard (lista/applyPreset/generatePresets) + toggle no console
     /owner. Remuneração vira config custom da Zapper; §4.18 atualizado.
     UI: seletor de plano da Remuneração vira pills visíveis (nome + nº de
     membros) — o combobox escondia os demais planos. -->
<!-- v1.48 (31/07/2026): §4.7 preset Remuneração Variável v3 — dashboard de
     CONFERÊNCIA em 5 abas: Visão geral vira resumo da remuneração sobre o
     espelho (KPIs + tabela records-mode de conferência + total por
     rem_plano), valor gerado migra p/ a aba AEs e nasce a aba Atribuição
     (1ª records-table de preset: coluna custom:sdr_reuniao editable:true —
     dropdown vivo; colunas custom read-only exigem editable:false explícito
     pelo legado do modo registros). Zero mudança de engine/RPC. -->
<!-- v1.47 (31/07/2026): §4.10 + invariante 27 — filtros de relação por NOME:
     resolveFkFilterNames no ENGINE (nome→id→canon; strings e arrays; UUID
     passthrough; FK_NO_MATCH p/ desconhecido) nos choke points runWidget/
     pernas por métrica/record-list/espelhos de operação; FilterValuePicker
     nos 6 editores (builder/tf_ gravam NOME; sub-base/perfil/automações
     gravam ID com rótulo); validador de import checa nomes (erro amigável;
     sub-base exige UUID), SPEC atualizado e export emite nome
     (loadExportFkNames). §4.7: sentinela @responsible removida do preset
     (nome puro). RPCs intocados. -->
<!-- v1.46 (31/07/2026): §4.9 — operando de META (`meta:<chave>`) nas fórmulas
     agregadas: valor de goals.target ABAIXADO p/ const nos choke points
     (lowerGoalOperands; nunca basis/RPC), período pela regra do card
     (goalPeriodScope extraída byte-idêntica), registry obrigatório no
     AggCatalogInput (10 sítios), meta ausente ⇒ "—". RPCs intocados. -->
<!-- v1.45 (31/07/2026): fix §4.10/invariante 12 — o fingerprint dos widgets
     DEFERIDOS (deferredScopeById) ganha a CONFIG do widget
     (lib/widgets/deferred-fingerprint.ts; posição/ordem fora do hash):
     editar widget deferido re-busca sem F5 (antes o payload velho do lote
     ficava na tela — regressão do deferimento automático de engine). -->
<!-- v1.46 (31/07/2026): §4.7 preset v2 — vínculos automáticos
     (PresetOperation.responsibleNames, ensure-if-absent), sentinela
     @responsible:<Nome> em filtro de widget (resolvida no apply de fábrica),
     ensureCompMirror (base espelho no apply) e preset Remuneração Variável
     com 4 abas (cards por pessoa, métrica calculada de valor gerado, aba do
     espelho). §4.18: rem_atingimento cai em média simples com pesos 0. -->
<!-- v1.45 (31/07/2026): (a) §4.18 — comissão MULTI-BLOCO (commissions[];
     legado normalizado no parse; kinds pct/flat/per_unit; tierBy realized),
     memberField (match de membro por CONJUNTO DE NOMES via memberFilterFor),
     defaultTarget (alvo fallback de leitura) e targetCurrency (alvo em moeda
     convertido na leitura via targetRates dos callers; taxa ausente =
     fail-closed); (b) §4.7 — seções de ORG do preset (operations/compPlans,
     ensure-only, SÓ caminho de fábrica via allowOrgSections) +
     options_source 'responsibles' (dropdown vivo, 0113) + preset
     "Remuneração Variável" (árvore AEs/SDR-BDR, 5 planos, dashboard de
     insumos). Invariante 26 estendida. RPCs intocados. -->
<!-- v1.44 (31/07/2026): (a) §4.18 — membros do plano por OPERAÇÃO
     (config.memberOperationIds: subárvore viva via loadOperationScopes +
     canonicalização nos callers; helpers puros resolveOperationMembers/
     explicitMemberIds no model; presença ⇒ nunca fallback "todos");
     (b) §4.17 — 4ª superfície: assistente de IA de OPERAÇÕES (contrato
     operacoes-edit v1 por NOME, sem delete, automáticas intocáveis,
     PROFILE_OPS extraído p/ lib/config/operation-profile.ts, apply pelos
     choke points; fluxo copiar-prompt/colar-JSON de IA externa no MESMO
     contrato). Invariantes 25/26 estendidas. RPCs intocados. -->
<!-- v1.43 (31/07/2026): §4.18 — comissão por FAIXAS de atingimento
     (config.commission, sem migração): gatilho + base + tabela de faixas
     (maior limiar >= vence sobre o atingimento EFETIVO), tabela por membro
     (memberTiers) substitui a do plano inteira, cálculo NATIVO em
     computeEntry (nunca fórmula gerada), ref comp:comissao na fórmula livre
     (sem soma automática), override overrides.commission por célula e campo
     rem_comissao no espelho. Invariante 26 estendida. RPCs intocados. -->
<!-- v1.42 (30/07/2026): §4.18 Remuneração variável (0112) — comp_plans/
     comp_entries (config jsonb fail-closed; efetivo = manual ?? calculado
     derivado por computeEntry na leitura; recompute nunca toca inputs),
     realizado por fator SÓ via runCalculatedWidget, alvos como linhas de
     goals (id canônico, lib/metas/upsert.ts), fórmula livre de total via
     evaluateFormula sobre o mapa comp:*, espelho "Publicar" via
     createRecord/updateRecord (dedup mirror_record_id) e visão do vendedor
     por auth_responsible_ids(). Invariante 26. RPCs intocados. -->
<!-- v1.41 (30/07/2026): §4.11.2 — MESCLA no modo "Criar a partir de"
     (multi-referência): além da base (copiada fielmente), até 4 referências
     ADICIONAIS entram SÓ na geração — fuseExtraReferences (multi-ref.ts)
     prefixa as keys (rN_), une as bases e emite uma section de prompt por
     extra; o rewrite ganha refWidgets (origem de copy_of fora do merge por
     key e do bottomByTab). Apply/duplicateBoard/RPCs intocados. -->
<!-- v1.40 (30/07/2026): §4.17 Assistentes de IA de registros e campos —
     inserir até 10 registros em bases manuais (prévia interativa só com
     colunas preenchidas, edição inline + troca de coluna, duplicados por
     título como aviso, apply via createRecord), sugestão de mapeamento de CSV
     no wizard (preenche `plans`; revisão obrigatória) e criação de campos
     (inclusive calculados — fórmula validada pelos módulos únicos extraídos
     p/ lib/records/formula-server.ts; apply via createField). Laço de
     autocorreção compartilhado (lib/ai/json-loop.ts); sampleForBase movido p/
     lib/import/sample-db.ts; coerceCore passa a ancorar data core em Brasília
     (invariante 11, write side — fix do form manual). Invariante 25.
     RPCs intocados. -->
<!-- v1.39 (29/07/2026): §4.10 — camada de feedback de FALHA fora de form:
     Toaster global (sonner) no layout autenticado + notifyOnError
     (lib/feedback/notify.ts) nos escritores que descartavam resultado;
     actions void→ActionState (operações/responsáveis/metas/moedas/
     deleteWidget); ConfirmDialog padronizado nas exclusões desprotegidas;
     boundaries error/not-found (app + /s/[token]) e loading.tsx nas rotas
     lentas — no viewer público o skeleton é <Suspense> IN-PAGE (validação do
     token antes do streaming preserva o STATUS 404 real do 404 uniforme;
     loading.tsx de segmento responderia 200); títulos de aba por página
     (template no layout (app)); botão de menu acessível na sidebar
     desafixada. RPCs intocados. -->
<!-- v1.38 (28/07/2026): Redesign da AGENDA (0111): célula com altura fixa por
     densidade + scroll por dia + ordem cronológica (lib/agenda/day-items.ts);
     tasks.due_time_end (hora final); agenda_notes (anotação do dia — post-it;
     org-scoped raiz, SELECT org-wide, escrita autor/admin/gestor; realtime);
     drag & drop de tarefas/anotações entre dias (rescheduleTask/moveAgendaNote
     — otimista, mime application/x-agenda-item); quick-create por dia;
     CardDetailSheet no clique do chip; aparência em
     settings.agenda.appearance (canStyle inclui agenda); página /agenda do
     Workspace (fetchWorkspaceAgenda — mistura de agendas com Operação
     traduzida via operation-scope; prefs em user_settings.agendaHub).
     RPCs intocados. -->
<!-- v1.37 (26/07/2026): §4.8 — Pastas de bases (0107): source_folders +
     folder_id/sort_order (exibição pura; groupSourcesByFolder único;
     navegação Pasta → Base → Sub-base em /registros e /campos; headings nos
     pickers; ↑/↓ em Registros → Bases). RPCs intocados. -->
<!-- v1.36 (26/07/2026): §4.11.3 — raciocínio AO VIVO no painel "Editar com
     IA": turno via rota de streaming /api/dashboards/<id>/ai-turn (NDJSON;
     runAiEditTurnCore em lib/ai/edit-session.ts — mesmo gate/persistência das
     actions, que viraram wrappers) + onThought no contrato dos adaptadores
     (Gemini streamGenerateContent + includeThoughts; sem custo extra — nunca
     ligar thinking onde está desligado). Título do painel = MODELO
     configurado (1ª letra maiúscula). -->
<!-- v1.35 (26/07/2026): §4.14 Parcerias (0104–0106) — match de bases
     dinâmicas (helpers com lookup em data_sources), auto-match INCREMENTAL
     pós-sync do Bitrix + recalc direcionado, fusão de perfis de operação
     (in_ci; operation-scope batelado com roll-up do pai) e sub-operações
     automáticas por registro (source_auto_operations +
     operations.auto_source_record_id); invariantes 21/22. -->
<!-- v1.34 (26/07/2026): §4.10 — deferimento AUTOMÁTICO dos widgets de engine
     (runDeferredWidgets em lote via widget-scope em bundle; page entrega só
     fingerprints; env de escape DEFER_ENGINE_WIDGETS=0) e §4.1 — janela
     incremental do modo lista full-fetch (runRecordListWindow +
     fetchWidgetRecordsWindow; env RECORD_LIST_WINDOW, default 1000). -->
<!-- v1.33 (26/07/2026): §4.1 — cache TTL de run_widget_query ENTRE
     requisições (lib/widgets/rpc-cache.ts, sob o withRpcMemo; chave por
     escopo de autorização u:<userId>/s:<snapshotId>; env
     WIDGET_RPC_CACHE_TTL_MS, default 45s, 0 desliga; erro nunca em cache). -->
<!-- v1.32 (26/07/2026): §4.13 — agrupamento de responsáveis por exibição
     (responsibles.canonical_id, 0101): apelido → principal ("nome usado"),
     resolvido 100% no engine/loaders (lib/config/responsible-canon.ts) —
     dropdowns colapsam, filtros expandem p/ o grupo, dimensões fundem no
     merge client-side, restrição de snapshot grava expandida e
     auth_responsible_ids devolve o grupo. Invariante 20. RPCs intocados. -->

<!-- v1.31 (26/07/2026): §4.2 — alvos do "Filtro de período" DINÂMICOS
     (settings.excludedTargets, espelho do filtro_campo; widget novo entra
     sozinho; whitelist legada `targets` honrada sem excludedTargets — ramo
     permanente; runbook backfill-filter-targets.sql) e Aparência ganha
     "Ocultar barra de título" (appearance.title.hidden — só a barra some;
     grip flutuante + ⋮ em hover no modo edição). RPCs intocados. -->

<!-- v1.30 (25/07/2026): §4.12 — espaço de grid v2 (grade FINA: base 120 sem
     margens, linha quadrada default, controle "Largura da coluna"; conversão
     runtime normalizeGridSpace keyed em canvas.gridVersion + migração lazy
     ensureFineGrid no write-path + runbook backfill-grid-v2.sql) e PÁGINAS de
     widget (mescla settings.pages: host renderiza a página ativa, pager acima
     do card, diálogo "Adicionar página?" no drop quase-em-cima, ⋮ Adicionar
     página/Desfazer mescla). Invariantes 18 e 19. RPCs intocados. -->

<!-- v1.29 (25/07/2026): §4.7 — "Linha divisória" vira visual_type próprio
     (linha_divisoria, 0100 — CHECK + backfill; settings.shape inalterado);
     identidade SÓ por isLineShapeWidget (braço legado forma+kind linha é
     permanente: snapshots congelados/clipboard antigos). Rótulos de barra
     horizontal: reserva de margem medida p/ rótulo externo + auto-flip do
     "Dentro" que não cabe; appearance barFillPct/chartInset/filter (aparência
     dos widgets de filtro) — tudo client-side, RPCs intocados. -->
<!-- v1.28 (24/07/2026): §4.8 — pernas de sub-base EXIBÍVEIS: (a) operando
<!-- v1.28 (24/07/2026): §4.8 — pernas de sub-base EXIBÍVEIS: (a) operando
     escopado em fonte-IRMÃ é ZERADO por perna no branch multi-perna
     (zeroSiblingScopedOperands; cada perna mostra a própria contribuição —
     antes toda perna repetia o total global) + backfill 0 na basis p/ o
     re-eval client-side; (b) settings.subSeriesMode (stacked default | total |
     grouped): stacked/grouped mantêm a Base como dim líder e o CHART pivota as
     pernas em séries (lib/widgets/sub-series.ts + WidgetData.subSeries);
     total funde por tupla no ENGINE (foldRowGroup) sem a dim Base; pizza/funil
     com dim e KPI/card fundem SEMPRE (antes: KPI mostrava só a 1ª perna);
     goalLine/businessDayRef propagados pelo branch. limitCategories ganha
     rankKey (top-N pelo total da categoria no pivot). Fix: export/paginação
     de registros passavam sem o catálogo (predicado de sub nunca aplicado).
     RPCs intocados. -->
<!-- v1.27 (24/07/2026): §4.11.2 — a IA LÊ melhor o estado: `copy_of` (cópia de
     widget por delta, resolvida em normalizeImportRaw — key nova + key da
     origem; grid ausente empilha abaixo do fundo da aba), `baseWidgets` também
     no modo from (validação do laço = semântica do apply) e a prévia pendente
     não aplicada entra no system do turno seguinte (a resposta SUBSTITUI a
     prévia inteira). -->
<!-- v1.26 (24/07/2026): §4.11.3 — painel "Editar com IA" DENTRO do dashboard
     (AiEditPanel, não-modal/recolhível) com sessão PERSISTIDA por usuário×board
     (dashboard_ai_sessions, 0098): turnos server-owned (cliente envia só a
     mensagem nova), prévia pendente no banco, snapshot pré-turno persistido
     como "Desfazer edição da IA" (sobrevive a F5), Recomeçar preserva o undo.
     ai-session-actions.ts embrulha generateDashboardWithAi/applyGenerated-
     Dashboard sem tocá-los; fluxo da Home inalterado. -->
<!-- v1.25 (24/07/2026): §4.11.2 — PRESERVAR conteúdo na edição/cópia por IA.
     Modo Editar: merge por widget no estágio bruto (normalizeImportRaw ganha
     baseWidgets do export; deep-merge por key — settings mescla, arrays
     substituem, null limpa) ⇒ a IA manda só o delta do widget e o resto é
     preservado. Modo Criar a partir de: applyFromReference = cópia fiel via
     duplicateBoard + delta aditivo aplicado como Edição (FROM_RULES reescrito),
     no lugar de importDashboardJson que recriava tudo. RPCs de widget
     intocados; sem migração. -->
<!-- v1.24 (23/07/2026): §4.1 — merge por bucket client-side p/ dimensão
     custom:+transform (bucket-merge.ts em computeRows; RPC agrupava pelo
     valor cru; canônico estilo-núcleo; avg simples aproximado). Import (IA):
     validador remove dateAgg fora de lista, remapeia Sub-base de recorte
     idêntico p/ a existente e avisa sobre resultCurrency/escopo≠sources;
     spec ganha as regras 12-14 (valem também p/ a geração direta, que reusa
     o mesmo prompt/validador). -->
<!-- v1.24 (23/07/2026): §4.11.2 — export de estrutura (lib/import/dashboard/
     export.ts + "Exportar JSON" no ⋮) e CONVERSA de IA com 3 modos (novo/a
     partir de/editar): identidade forçada no servidor (rewrite.ts), modo
     Editar sem GC com adoção de presetKey + snapshot p/ Desfazer
     (applyDashboardEditJson; applyPresetDefinition ganha targetDashboardId e
     fontScale gerida), truncamento tipado nos adapters de IA. -->
<!-- v1.23 (23/07/2026): §4.11.1 — geração DIRETA de dashboard por IA via API:
     adaptadores multi-provedor em lib/ai/* (Gemini/Claude/OpenAI, fetch), chave
     cifrada por org (ai_provider_config, 0096), action generateDashboardWithAi
     com laço de autocorreção, reuso de buildImportPrompt + validate +
     importDashboardJson; contexto extraído p/ lib/import/dashboard/context.ts. -->
<!-- v1.22 (23/07/2026): §4.11 — REGRA: nunca `.insert(...).select()` em
     `dashboards` (a policy de SELECT auth_board_visible/0088 é função STABLE
     sobre a própria tabela e não vê a linha do próprio comando → 42501);
     padrão = id gerado no app + insert sem RETURNING (duplicateBoard);
     createBoard/applyPresetDefinition corrigidos; erro real do banco passa a
     ser propagado pelos chamadores do applyPresetDefinition. -->
<!-- v1.21 (23/07/2026): §4.11 — Importar aceita VÁRIAS Bases (modelo/amostra
     por Base + Conexões no prompt; envelope `bases: []`). -->
<!-- v1.20 (23/07/2026): §4.11 — Importar dashboard via JSON gerado por IA
     (botão Importar na Home; validador puro em lib/import/dashboard/*;
     aplicação pelo applyPresetDefinition com identidade import:<chave>;
     prompt com modelo da Base + amostra com cobertura de colunas). -->
<!-- v1.19 (23/07/2026): escopo do VALOR do "Filtro por campo" configurável
     (§4.7/§4.10; invariante 12) — settings.valueScope 'all' compartilha a
     seleção entre todos os usuários via célula __ff__/sel de
     dashboard_table_cells (mesma semântica do __qf__; saveSharedFieldFilter;
     fora do Desfazer/Refazer); no modo shared o cliente NÃO escreve a URL
     (transporte = banco, padrão QuickFiltersBar) e ressincroniza do seed;
     ausente/'user' = por usuário (lastFieldFilters), como antes. -->

<!-- v1.18 (23/07/2026): MULTI-ORGANIZAÇÃO + acessos (0088–0094; §4.6
     reescrito; invariantes 15–17): organizations/members/app_owner com
     triggers de proteção; organization_id nas raízes + RLS org-scoped;
     fluxo Owner (/owner, env OWNER_USER_ID, seed_org_defaults/
     delete_organization); acesso por pessoa aos boards (board_access,
     ⋮ → Acesso); escopo de BASES por board (settings.sourceScope, ⋮ →
     Bases — catálogo efetivo via applySourceScope, page/widget-scope/
     viewer); overrides individuais (user_access_overrides, Configurações →
     Acessos); branding editável (organizations.name/app_name no sidebar). -->

<!-- v1.17 (22/07/2026): ciclo de vida de boards no hub (0087 — §4.7 +
     invariante 14): menu ⋮ com Duplicar/Arquivar/Excluir (soft → Lixeira,
     purga 14d via pg-cron-purge-trash; trashed não abre em rota nenhuma),
     duplicateBoard com remap de ids + strip de preset. Grid: allowOverlap —
     nada se move durante o gesto; resolveDropCollisions abre espaço MÍNIMO só
     no drop (dashboard-grid v2.12). -->
<!-- v1.16 (22/07/2026): (a) comparação nos Cards de FÓRMULA (§4.9) — o
     runCardWidget roda a mesma fórmula no range deslocado (comparisonSpec,
     inclusive previous_period_bd com feriados; bases de janela ficam de fora
     — escalar único) e anexa WidgetData.comparison + card.value/cmpValue p/ o
     VariationBadge; RPCs intocados; snapshot herda (mesmo runCardWidget +
     PASSTHROUGH de feriados). (b) ordenação DINÂMICA por valor
     (categorySort.by/metric — barra/pizza/funil; helper único orderCategories;
     eixo cronológico não oferece; "Outros" fica no fim) e colorByCategory
     (barra de série única colore por índice da paleta; off por padrão).
     (c) Preset Inbound v5: cards de SAL removidos (sub `sals` fica),
     comparação em TODOS os cards, cores da marca como dados de aparência +
     paleta nomeada "inbound" (validada p/ contraste/CVD). -->
<!-- v1.15 (22/07/2026): linhas core de field_definitions (0086 — invariante 13:
     overrides das colunas núcleo, split em lib/records/core-defs.ts) e nota de
     terminologia "Base" (= fonte de dados do sistema, na UI). -->
<!-- v1.14 (21/07/2026): sincronia filtros → widgets deferidos + rascunho do
     período personalizado (§4.10; invariante 12) — (a) intervalo
     personalizado (barra global e filtro rápido do card) vira RASCUNHO com
     commit (completo auto-debounced / aberto via "Aplicar"): digitar não
     dispara mais consulta com período parcial; (b) escopo das actions
     deferidas (runQuickTable/runKanbanWidget) sai da assembly ÚNICA do
     widget-scope (resolveWidgetViewScope) — quick-table e kanban passam a
     aplicar __qf__/ff_ (com lastFieldFilters)/operação traduzida; (c)
     re-fetch dos deferidos por FINGERPRINT de escopo da page
     (deferredScopeById → prop scopeKey), cobrindo filtros persistidos no
     banco que não mudam a URL; (d) feedback: estado "Atualizando…" (dim +
     spinner) nos deferidos, period-window/nota no transition compartilhado;
     (e) guards de resposta obsoleta (agenda, pager server-side). -->
<!-- v1.13 (21/07/2026): dia de BRASÍLIA no read side dos widgets (0085, §4.1/
     §4.2/§4.5; invariantes 7/11) — colunas timestamptz do núcleo comparavam/
     bucketizavam na sessão UTC do banco (limites de dia deslocados 3h; registro
     21h+ BRT caía no dia/mês seguinte). RPCs recriados (par espelhado):
     bounds do @period ancorados com -03:00 SÓ p/ colunas do núcleo, bucketing
     via _widget_local_ts (núcleo = wall time BRT; custom = prefixo de 10
     chars, casando com o parseYmd do client), coalesce de unificados idem;
     client ancora bounds core em period.ts/engine.ts/record-list.ts. Campos
     custom (texto) seguem byte-idênticos. Badge "Nº dia útil" (§4.9):
     WidgetData.businessDayRef expõe o N de corte do businessDayAlign
     (compartilhado entre os meses) e o card exibe ao lado do toggle
     (BusinessDayBadge; funciona também no viewer de snapshot). -->
<!-- v1.12 (20/07/2026): sync inicial do "Filtro por campo" é RASO (§4.7) —
     seed lastFieldFilters sem parâmetro na URL espelha a URL com
     history.replaceState, sem navegação RSC (o servidor já aplicou o seed);
     overlay/persistência só em mudança do usuário. Corrige o dashboard de
     preset preso em "Carregando…" na montagem sob refreshes do realtime. -->
<!-- v1.11 (20/07/2026): mocks × predicados de sub-fonte (§4.4) — a regra 0052
     não isenta os mocks dos predicados (AND puro); 0084 dá custom:fonte aos
     mocks Inbound p/ contarem na sub sqls. Preset Inbound v4: Mês x Mês abre
     em "dia cheio" (reuniões agendadas visíveis; toggle p/ dia útil). -->
<!-- v1.10 (20/07/2026): (a) periodWindow (§4.9) — janela de períodos
     equivalentes com dropdown no card ("3 meses"/"Este trimestre"…), corte
     por dia útil OU dia cheio, seleção compartilhada na célula __pw__;
     windowMonths vira alias legado; (b) persistência por usuário do widget
     "Filtro por campo" (user_preferences.lastFieldFilters, §4.7 — URL vence). -->
<!-- v1.9 (20/07/2026): correções pós-preset — (a) coalesce dos unificados
     ordena refs `custom:` (esparsos) antes das colunas do núcleo (densas;
     §4.8 — coluna densa sombreava o membro custom de outro record_type);
     (b) businessDayAlign.windowMonths = janela própria "últimos N meses" do
     card (§4.9); (c) filtro de OPERAÇÃO da visualização resolve vínculo +
     PERFIL no server (operations.filter, 0083; lib/config/operation-scope.ts)
     — nunca a coluna derivada records.operation_id (§4.7). -->
<!-- v1.8 (20/07/2026): operandos escopados estendidos (§4.7 — predicado de sub
     com in/is_null/*_ci; aux como perna da fonte do escopo: período pela data
     DELA + correspondências DELA; chave aggif com 4º elemento scope) + preset
     Inbound (lib/presets/inbound.ts) e deps novas do aplicador (campos
     calculados com fórmula, correspondências). RPCs intocados. -->
<!-- v1.7 (20/07/2026): dias úteis e metas (§4.9) — non_working_days (0081) +
     utilitários de dia útil; businessDayAlign (pernas por mês no engine);
     base de comparação previous_period_bd; goalLine (meta/ritmo como série);
     metas por métrica arbitrária (registry goal_metrics); preset engine v2
     (§4.7 — aplicação idempotente por presetKey); sub-fonte com campo de
     período custom (0082, §4.8). RPCs intocados em tudo. -->
<!-- v1.6 (20/07/2026): unificados SEMPRE por perna — o mapa p_correspondences
     de TODA consulta sai de correspondenceMapForSources (fallback perna →
     raízes → todos); buildCorrespondenceMap fica só p/ opções de bucket;
     unifiedMembers é raiz-primeiro (§4.8; invariante 10). Corrige o membro de
     sub-fonte vazando no coalesce de widget só-pai. -->
<!-- v1.5 (20/07/2026): top-up de mocks das pernas COBERTAS — fontes da métrica
     dentro das do widget (inclusive "todas as fontes") recebem os mocks de
     Data Reunião via fetch is_mock=true no engine (§4.1; invariante 9). -->
<!-- v1.4 (19/07/2026): fuso da fonte (0079/0080) — data_sources.timezone;
     datetimes ingeridos normalizam p/ Brasília na entrada (§4.5); nova
     invariante 11. -->
<!-- v1.3 (19/07/2026): sub-fontes (0078) — fonte derivada de uma pai, recortada
     por um filtro, com data própria; resolvida no engine (§4.8) sem tocar nas
     RPCs; nova invariante 10. -->
<!-- v1.2 (18/07/2026): fontes por métrica (Metric.sources) — universo de
     cálculo próprio por métrica via "pernas" no engine (§4.1); nova invariante
     em §5 (nunca resolver fonte por métrica no RPC). -->
<!-- v1.1 (18/07/2026): edição inline reconcilia no cliente (célula otimista +
     refresh debounced + realtime) em vez de revalidatePath por edição; badge
     de write-backs pendentes em /registros. -->


# Arquitetura do sistema

Visão geral para quem vai **manter o sistema manualmente** (sem IA). Este documento
explica o que o sistema é, como as peças se encaixam e — mais importante — as
**invariantes que não podem ser quebradas**. Leia junto com:

- [`banco-de-dados.md`](./banco-de-dados.md) — schema consolidado, funções e RLS.
- [`manual-de-manutencao.md`](./manual-de-manutencao.md) — setup do zero, rotina de
  mudanças seguras e troubleshooting.
- [`../supabase/README.md`](../supabase/README.md) — runbook de aplicação das migrações.
- [`webhooks.md`](./webhooks.md) — referência da API de webhooks (entrada e saída).

## 1. O que é o sistema

Um **construtor de dashboards comerciais** (não um dashboard fixo) para gestão de
leads e negócios de vendas. O usuário monta dashboards por configuração
(fonte → dimensões → métricas → filtros → visual); nenhum widget novo exige código.

O núcleo é a tabela genérica **`records`** — a única fonte de verdade da UI. As fontes
externas apenas a alimentam:

- **Bitrix24** (leads e deals) — sync incremental/retomável via API REST;
- **Planilha "Estudo de Fechamentos"** — push horário via Google Apps Script;
- **CSV** — wizard de importação na página Registros;
- **API de ingestão** (`/api/ingest/<fonte>` + chaves de API) — webhooks de entrada.

> **Terminologia (21/07/2026):** na **UI**, o conceito de fonte de dados do
> sistema (`data_sources`/`sub_sources`) chama-se **"Base"** ("Sub-base",
> "todas as bases") — renomeado para desfazer a ambiguidade com o campo CRM
> **"Fonte"** (SOURCE_ID do Bitrix → `custom_fields.fonte`, que mantém o nome).
> No código, no schema e nesta documentação o termo interno segue sendo
> "fonte"/"sub-fonte" — só os rótulos visíveis mudaram.

## 2. Stack e infraestrutura

| Camada | Tecnologia | Onde |
|---|---|---|
| Framework | Next.js 16 (App Router, RSC, TypeScript 5, React 19) | `app/`, `next.config.ts` |
| Banco/Auth | Supabase (Postgres + Auth + RLS) | `lib/supabase/{browser,server,service}.ts` |
| UI | Tailwind CSS v4 + shadcn/ui (Radix) + lucide-react | `components/ui/` |
| Gráficos/Grid | Recharts 3 + react-grid-layout 2 | `components/dashboards/charts/`, `dashboard-grid.tsx` |
| CSV | papaparse | `lib/import/csv.ts` |
| Deploy | Vercel (plano Hobby — rotas com teto de 60s, `maxDuration = 60`) | push → deploy automático; CI versionado em `.github/workflows/ci.yml` (lint + typecheck + testes) |
| Testes | Vitest (unidades puras + componentes jsdom + engine com cliente fake + guarda estática de paridade RPC) · Playwright (`e2e/`) · paridade RPC EXECUTADA (`tests/live/`, stack Supabase local) | `npm test` sem banco; `test:e2e`/`test:live` com o stack local (manual §2.1) |
| Agendamento | `pg_cron` + `pg_net` **dentro do Postgres**, chamando rotas da Vercel | `supabase/apply/pg-cron-*.sql` |

Pontos não-óbvios (conhecimento tribal — não descubra do jeito difícil):

- **No Next 16 o "middleware" chama-se `proxy`** — o arquivo é `proxy.ts` na raiz,
  não `middleware.ts`.
- **Não existe `.env.local`.** As variáveis vivem nas Environment Variables da
  Vercel e no painel do Supabase. `.env.example` é o checklist comentado;
  `lib/env.ts` falha com erro claro em runtime se faltar variável.
- **O código nunca conecta ao banco em build/deploy.** Toda migração é SQL aplicado
  manualmente no SQL Editor do Supabase (ver `supabase/README.md`).
- **Testes e CI (24/07/2026).** `npm test` roda o Vitest SEM banco: unidades
  dos módulos puros (colocated `lib/**/*.test.ts` — datas/fuso, dias úteis,
  período, fórmulas, calc-metrics, sub-fontes, regra 0052, import de IA), a
  **guarda estática de paridade das RPCs** (`tests/rpc-parity.test.ts`,
  espelho executável da invariante 1), **componentes** em jsdom (opt-in por
  arquivo — FormulaEditor/preview, badges, Combobox) e o **engine com
  cliente Supabase FAKE** (`tests/helpers/fake-supabase.ts`, mesmo shape do
  snapshotClient — pernas por métrica, correspondências por perna,
  businessDayAlign, comparação, top-up de mocks, aux de operando @fonte). O CI
  (`.github/workflows/ci.yml`) tem dois jobs: `verify` (lint + typecheck +
  `npm test`) e `e2e` — sobe um **stack Supabase LOCAL** (CLI pinado; as
  migrações dependem só de pgcrypto), semeia dados determinísticos
  (`scripts/e2e-seed.ts`), roda os smokes SSR do Playwright (`e2e/`: login,
  dashboard, viewer público `/s/[token]`) e a **paridade EXECUTADA das RPCs**
  (`tests/live/rpc-parity-live.test.ts`: mesma config nos dois lados, snapshot
  sem restrições → resultados devem ser IDÊNTICOS). Segue SEM cobertura:
  widgets de gráfico/grid (ResizeObserver), kanban/agenda no viewer. As
  queries de conferência do `supabase/README.md` continuam valendo.

## 3. Mapa de pastas

```
app/
  (auth)/login/          Login email/senha (não há signup público)
  (app)/                 Área autenticada
    page.tsx             Home = lista de dashboards
    dashboards/[id]/     Página do dashboard (orquestra a leitura dos widgets)
    kanbans/[id]/        Kanbans dedicados (reusam dashboards com kind='kanban')
    kanbans/w/[widgetId] Página cheia de um WIDGET kanban (mesma config/placements
                         do widget; barra de período própria — ignora o pai)
    registros/           Grid de dados por fonte + importação CSV + painel de sync
                         + bases/ (config das bases, ex-/configuracoes/fontes)
                         + log/ (sincronizações/write-back, ex-/configuracoes/log)
    tarefas/             Tarefas standalone
    campos/              Colunas dinâmicas + correspondências (admin) + aba
                         Moedas (ex-/configuracoes/moedas)
    configuracoes/       acessos, conta, integracoes, metas, operacoes,
                         organizacao, presets, responsaveis, snapshots, tema,
                         usuarios
  s/[token]/             Viewer PÚBLICO de snapshots (única rota sem auth além do login)
  api/
    ingest/[source]/     Webhook de entrada (chaves de API)
    sync/                tick, bitrix-backfill, bitrix-reconcile, recalc-daily, sheets
    snapshots/tick/      Refresh agendado de snapshots
    webhooks/tick/       Drenagem do outbox de webhooks de saída
lib/
  widgets/               O CORAÇÃO: engine.ts, types.ts, period.ts, period-resolve.ts,
                         calc-metrics.ts, currency.ts, mock-reuniao.ts, widget-scope.ts, ...
  records/               formulas.ts (motor de fórmulas), recalc.ts, matching-engine.ts
  sync/bitrix/           Adaptador Bitrix: sync.ts, mapper, catalog, writeback, runner
  snapshots/             db-adapter.ts (client fail-closed), refresh.ts, token.ts, schedule.ts
  import/                ingest.ts (motor único de ingestão), csv.ts
  webhooks/              Eventos de saída, assinatura HMAC, retenção
  auth/, config/, metas/, kanban/, tasks/, agenda/, comments/, export/, crypto/
components/
  dashboards/            widget-builder.tsx, charts/widget-chart.tsx, widget-card.tsx,
                         dashboard-grid.tsx, dashboard-client.tsx, ...
  registros/, kanban/, snapshots/, configuracoes/, campos/, importacao/, ui/ (shadcn)
supabase/
  migrations/            0001–0074 (SQL manual, idempotente)
  apply/                 Blocos consolidados por fase + scripts pg-cron + undo
integrations/apps-script/  push_estudo_fechamentos.gs (setup no cabeçalho do arquivo)
docs/                    Este documento e os demais
```

Server Actions ficam colocalizadas com as páginas (`actions.ts` por pasta).

## 4. Fluxos principais

### 4.1 Widgets e o RPC `run_widget_query`

O subsistema mais crítico. A config do widget (JSONB: `p_source`, `p_dimensions`,
`p_metrics`, `p_filters`, `p_correspondences`) é enviada à função PL/pgSQL
`run_widget_query`, que **monta SQL dinâmico** (SELECT/GROUP BY/WHERE) contra
`records`, com:

- whitelist de colunas (nada de injeção via config);
- campos custom (`custom:<key>` em `records.custom_fields`) e **unificados**
  (`unified:<key>` = coalesce das colunas correspondidas entre fontes);
- buckets de data (dia/semana/mês/`month_name`/`weekday`...) — a chave canônica
  do bucket **DEVE bater com `canonicalBucketKey`** no cliente;
- filtros sintéticos `@period` (barra de período) e `@rate_date`;
- agregações (sum/avg/count/count não-vazio/min/max) e conversão de moeda.

O lado TypeScript é `lib/widgets/engine.ts` (chama o RPC, resolve rótulos de FK,
pós-processa). A função foi **recriada 18 vezes** ao longo das migrações — a versão
vigente é a da migração `0085_widget_rpc_brasilia_day.sql`.

**Duas camadas de client em volta do RPC (26/07/2026):** toda page que computa
widgets envolve o client em `withRpcMemo(withRpcTtlCache(...))`
(`lib/widgets/rpc-memo.ts` + `lib/widgets/rpc-cache.ts`). O memo dedupa args
idênticos dentro de UM render; o cache TTL (default 45s, env
`WIDGET_RPC_CACHE_TTL_MS`, `0` desliga) reusa resultados ENTRE requisições da
mesma instância serverless — F5/navegação/segundo viewer do mesmo dashboard
custam ~0 ao banco dentro da janela. A chave é prefixada pelo ESCOPO DE
AUTORIZAÇÃO (`u:<userId>` na page — o RPC é SECURITY INVOKER e a tradução de
operação é por usuário; `s:<snapshotId>` no viewer público) — entradas nunca
cruzam escopos. Erros não ficam em cache; `structuredClone` na leitura (o
engine muta rows in place). É melhor esforço (instâncias não compartilham o
store) e implica staleness de até o TTL após sync/edição — aceitável, o
reconcile é horário.

**Teto de concorrência do RPC (09/12/2026):** a execução REAL (cache miss)
de `run_widget_query` passa por um semáforo de MÓDULO em `rpc-cache.ts`
(env `WIDGET_RPC_CONCURRENCY`, default 4 por instância) e um
`statement timeout` repete UMA vez, de volta à fila. O `task-limiter` (8
widgets por lote) não conta as RPCs internas de um widget (pernas, comparação,
operandos) nem lotes de abas/usuários diferentes: um painel com campos
unificados chegava a 8–12 RPCs no mesmo segundo, cada uma varrendo `records`
e descomprimindo `custom_fields` por linha, e todas estouravam juntas os 8s do
papel `authenticated` na instância pequena. Esperar na fila do app não conta
para o timeout do banco.

**Merge por bucket p/ dimensão `custom:` + transform (23/07/2026):** o ramo
`custom:` da DIMENSÃO no RPC agrupa pelo VALOR CRU de `custom_fields->>key`
(o transform é só rótulo) — valores com hora viravam um grupo POR REGISTRO
(barras/chips duplicados, incl. snapshots). O engine funde as linhas pelo
bucket no retorno de `computeRows` (`lib/widgets/bucket-merge.ts` — choke
point único: principal/comparação/pernas do align/card/quick-table/snapshot),
com a semântica do Total geral: sum/count somam, min/max reduzem, calculadas
reavaliam sobre `foldBasis`, monetárias fundem `__money` e replotam (exato
até p/ média — o breakdown carrega count). A dim fundida grava o valor
CANÔNICO estilo-núcleo (`bucketCanonicalValue`, byte-compatível com o
`date_trunc`/`extract` das colunas core), o que alinha ordenação
cronológica, casamento ordinal da comparação e a regex mensal do goalLine.
ÚNICA aproximação: média SIMPLES não-monetária = média das médias (a linha
do RPC não carrega peso — mesma limitação do Total geral). RPCs INTOCADAS
(não aciona a invariante 1).

**Semana Fechada (`Dimension.closedWeek`, 03/08/2026):** widgets semanais
(`week_year`/`week_month`) podem exibir semanas COMPLETAS mesmo com o período
cortando as bordas — "seg_dom" ou "sab_sex". 100% engine
(`lib/widgets/closed-week.ts`; RPCs INTOCADAS): (a) o período da RODADA é
SNAPADO pela regra da EXPANSÃO (12/08/2026; era a regra da maioria de 4+
dias): TODA semana que o período toca entra inteira — o `from` abre p/ trás
até o início da semana e o `to` p/ frente até o fim dela (agosto/26 seg–dom
exibe de 27/07–02/08 até 31/08–06/09). Consequência: semanas de borda
aparecem nos períodos dos DOIS meses vizinhos (dupla contagem consciente em
comparações mês a mês); o RÓTULO/dono de mês do bucket segue a convenção do
4º dia (date-buckets, intocado) — a 1ª barra de agosto/26 sai como "5ª
semana de julho". O snap roda em
`runWidget`, DEPOIS de `comparisonSpec` (que nasce do período ORIGINAL p/
preservar a semântica do preset; previous_period/previous_year são snapados
em seguida — previous_period_bd/window_* não) e de `lowerCalcGoalOperands`
(período original — o expandido cruzaria o mês e degradaria a meta p/ anual);
o snap é idempotente (pernas de sub-fonte recursam e re-snapam sem efeito) e
nunca produz `from > to` (período curto vira a semana inteira que o contém);
(b) a bucketização:
seg–dom reusa o bucket de segunda do servidor (week_month desce com weekMode
"full" no payload — `rpcDimForClosedWeek`); sáb–sex desce como transform
'day' (legal em todos os ramos do RPC) e o `bucket-merge` acima funde as
linhas diárias em semanas de SÁBADO client-side (`dimNeedsClientBucket`
também ativa p/ ref core/`unified:`/`match:` nesse caso; a aproximação da
média simples passa a valer aqui também). `weekMode`/âncora efetivos saem de
`effectiveWeekMode`/`dimWeekStart` (closedWeek força "full"). `bdAlignCtx`
ativo VENCE (pernas mensais; snap desligado). Fora do escopo: KPI/card,
"Agrupar período" (dateAgg), modo lista, quick-table e chips de filtro
rápido semanais (`@bucket` segue segunda-feira).

**Dia de Brasília no read side (0085):** a sessão do banco é UTC, então colunas
`timestamptz` do núcleo (`source_created_at`…) comparadas a literais naive
deslocavam o limite do dia em 3h, e o `date_trunc` bucketizava registros de
21h+ BRT no dia/mês seguinte — divergindo do cliente (prefix-based). Desde a
0085: bounds do `@period` em coluna do núcleo ganham offset explícito
(`-03:00`) DENTRO do RPC (e no client — ver §4.2); todo transform de data passa
por `_widget_local_ts` (overload timestamptz → wall time de
America/Sao_Paulo; overload text → prefixo de 10 chars, byte-igual ao
`parseYmd`); e o coalesce textual dos unificados serializa coluna de data do
núcleo via o mesmo helper. Comparações de campos **custom seguem textuais e
byte-idênticas** (valores já normalizados p/ `-03:00` na entrada — invariante
11). `transform: none` em coluna crua do núcleo/match ainda serializa em UTC
(agrupamento por instante é bijetivo; só o rótulo cru — follow-up conhecido).

**Fontes por métrica (`Metric.sources`, 18/07/2026):** o universo de LINHAS/
dimensões/registros de um widget é sempre `widgets.sources`; cada métrica pode
opcionalmente declarar as próprias fontes (`sources` no jsonb `widgets.metrics`)
e passa a ser calculada sobre elas — super/subconjunto ou disjunto do widget
(ex.: linhas só de Deals + conversão contando Leads E Deals). Implementação
inteira no engine (`lib/widgets/metric-sources.ts`): a métrica vira uma "perna"
— chamada RPC separada com o pipeline de filtros (segmentação por fonte,
`@period` byType e `record_type in (...)`) reconstruído para as fontes DELA —
mesclada às linhas da principal por tupla de dims. Grupos que só existem nas
fontes extras não viram linha; grupo ausente na perna: contagem 0, demais "—".
A basis das calculadas de perna vai em `WidgetRow.__calcOpsBy` (por métrica;
os renderizadores leem `__calcOpsBy[key] ?? __calcOps`). No modo registros, o
fetch extra (`runRecordListWithExtras`) traz os registros das fontes que
faltam SÓ para a basis dos subtotais (nunca como linha; a regra dos mocks do
fetch extra inspeciona as métricas das pernas). Pernas com fontes JÁ COBERTAS
pelo widget (subconjunto das fontes dele, inclusive widget em "todas as
fontes") reusam os registros de exibição — cuja regra dos mocks nunca vê as
métricas das pernas — e recebem um **top-up de mocks** (20/07/2026,
`runCoveredLegMockTopUp` em `lib/widgets/record-list.ts`): fetch só de
`is_mock = true` com o mesmo pipeline, mesclado ao stream de extras nos dois
caminhos client-side (`runWidgetByPeriod` e `runRecordListWithExtras`), com
gates que exigem que a config das pernas referencie Data Reunião
(`recordListIncludesMocks`) e que a exibição NÃO tenha servido os mocks (senão
duplicaria). Assim "fonte na métrica" = "fonte no widget" também nos caminhos
sem RPC — mocks na basis sem virar linha. Restrições `allowed_sources`
de snapshot podem excluir fontes de uma métrica — ela degrada para "—"
(comportamento documentado, não é bug). KPI razão ignora
`numerator/denominator.sources` no v1.

**Janela incremental do modo lista full-fetch (26/07/2026):** listas
inelegíveis à paginação server-side (`serverPaginatedList` false — agrupadas/
ordem manual/sort exótico) e sem `settings.limit` não buscam mais o conjunto
inteiro: a page carrega a 1ª janela (default 1000, env `RECORD_LIST_WINDOW`,
`0` = teto desligado) via `runRecordListWindow` (`record-list.ts` v2.0 —
offset + count exato, desempate estável por `id`) e o WidgetCard anexa as
próximas com "Carregar mais" (`fetchWidgetRecordsWindow`, mesmo recorte via
widget-scope — invariante 12). Grupos/subtotais/busca client-side valem sobre
o CARREGADO (rodapé avisa "grupos e totais parciais"). Exceções que mantêm o
full fetch: pernas de `Metric.sources` (basis dos subtotais precisa do
conjunto completo), filtro `@bucket` (pós-fetch — offset/count do servidor
não valem) e o viewer de snapshot (dataset congelado + pós-filtro de
`partner_only` quebraria o total; payload já limitado na captura). Export CSV
do widget = janelas carregadas; export server-side segue completo.

### 4.2 Filtros de período

`lib/widgets/period.ts` + `lib/widgets/period-resolve.ts`. O período efetivo de cada
widget combina: **barra global** (URL > preferência do usuário > config do dashboard),
escopo por aba e **widgets de filtro de período** que sobrescrevem alvos vinculados.
A mesma lógica roda na página do dashboard, na action da Tabela Rápida e no viewer de
snapshot — foi extraída para um módulo puro justamente para não divergir. O escopo
do widget é **reconstruído no servidor** (`lib/widgets/widget-scope.ts`) — nunca se
confia em config vinda do client.

**Alvos do filtro de período (26/07/2026):** o vínculo é DINÂMICO, espelho do
filtro_campo — `settings.excludedTargets` guarda os widgets DESMARCADOS na
edição e o alvo efetivo é "todos os widgets de dados menos estes" (widget novo
entra sozinho). A whitelist LEGADA `settings.targets` (ids congelados no save)
segue honrada quando `excludedTargets` está ausente — snapshots congelados a
guardam; ramo permanente em `computeWidgetPeriods`. Re-save no editor migra
(grava `excludedTargets` e apaga `targets`); runbook p/ migrar em massa:
`supabase/apply/backfill-filter-targets.sql` (rodar só APÓS o deploy).

**Lista "Aplicar a" global ao board (03/08/2026):** o builder oferta os alvos
de TODAS as abas, agrupados por aba com check-all tri-state
(`TargetTabChecklist`, `components/dashboards/target-tab-checklist.tsx`) —
mudança SÓ de UI: o runtime sempre foi global (nenhum choke point compara
abas). A prop nova `boardWidgets` (dashboard-client → grid → card/line-layer →
builder) carrega o board inteiro; `siblings` segue sendo os widgets da ABA
(AddPageDialog/posicionamento dependem disso — não alargar). Desmarcar uma aba
é bulk-toggle dos ids ATUAIS dela (persistência inalterada: `excludedTargets`
por id; widget futuro entra marcado). A migração legada computa a blacklist
sobre o pool global — fiel à whitelist, que sempre valeu para o board inteiro
(antes o re-save re-incluía em silêncio os widgets das outras abas). Vale
igualmente para o "Aplicar a" do filtro_campo (recorte por sobreposição de
bases roda antes do agrupamento).

**Padrão POR ABA e barra oculta (19/08/2026):** com `periodBar.scope = "tab"`, o
escopo por aba separava só a *seleção do usuário* (`lastPeriodByTab`, uma linha
de `user_preferences` por usuário) — o padrão (`defaultPreset`), o campo e o
`fieldBySource` seguiam únicos do board, então abas com janelas diferentes
brigavam pelo mesmo default. `periodBar.byTab[<tabId>]` passa a guardar os
**overrides da aba** (`enabled`/`defaultPreset`/`field`/`fieldBySource`);
sub-chave ausente **herda** a global (`fieldBySource` é herdado inteiro, nunca
merge parcial) e board sem `byTab` se comporta como antes. A herança tem um
**choke point único**, `effectivePeriodBar` (`lib/widgets/period.ts`), usado por
servidor e cliente — nenhum outro módulo lê `byTab` direto. Fora do escopo
`"tab"` (ou sem bucket) o `byTab` é ignorado por completo, o que mantém o viewer
de snapshot — que sintetiza `scope: "global"` — alheio à chave.

A **visibilidade também é por bucket**, e `enabled: false` mudou de significado:
antes zerava o período de todos os widgets ("todo o período"); agora **fixa o
padrão daquele bucket**, ignorando URL e preferência do usuário
(`resolvePinnedPeriodForBucket`) — é assim que se trava a mesma janela para
todos, e é o que o manual de construção sempre prometeu. Sem controle na tela,
honrar a preferência salva prenderia cada usuário a uma janela divergente e
invisível. "Todo o período" com a barra oculta se declara com
`defaultPreset: PERIOD_ALL`. A origem continua `"bar"` nos dois modos — o
espelho "barra → filtro rápido" da page depende disso. Boards já ocultos **com**
um `defaultPreset` esquecido mudam de janela no deploy; runbook opcional para
preservar o comportamento antigo:
`supabase/apply/backfill-hidden-period-bar.sql`. A page entrega ao cliente
`periodBarByTab` (config efetiva por bucket) ao lado de
`periodDefaultsByTab`/`periodDefaultFieldByTab`, e num bucket oculto esses
defaults também descartam a preferência — UI e dados não podem divergir.
Quem varre `periodBar.fieldBySource` para descobrir as Bases do board
(`collectBoardSourceKeys`, export da IA) precisa varrer também os overrides,
senão uma Base usada só numa aba some do catálogo efetivo.

Fontes dinâmicas (`data_sources`, criáveis via UI sem migração) precisam estar
cobertas no mapa `fieldBySource` do resolver — o `@period` do RPC **exclui**
`record_types` fora do mapa.

**Bounds ancorados no dia de Brasília (0085):** quando o campo de período é
coluna do núcleo (`CORE_DATE_COLS`, espelho do `v_date_cols` do RPC), os bounds
saem com offset explícito (`anchorCoreDateBound`: from → `T00:00:00-03:00`,
to → `T23:59:59-03:00`; idempotente) em TRÊS pontos: caminho uniforme do
`applyPeriodToFilters` (period.ts), filtros salvos gt/gte/lt/lte em
`resolveFilters` (engine.ts — choke point do RPC E do modo lista) e o ramo
`@period` do PostgREST (record-list.ts). Campos custom ficam NAIVE de
propósito: a comparação é textual e um offset no lower bound excluiria valores
date-only. O sentinel `@period` (caminho misto) viaja naive — RPC e record-list
ancoram POR COLUNA ao expandir o byType.

### 4.3 Snapshots públicos (`app/s/[token]`)

Congela uma aba de dashboard num link público:

- token de 256 bits vive **só na URL**; o banco guarda apenas o sha256
  (`snapshots.token_hash`);
- `proxy.ts` isola `/s/*` (sem `getUser`, com `Referrer-Policy: no-referrer` e
  `X-Robots-Tag: noindex`);
- a página valida o token via **service role** e lê exclusivamente por
  `lib/snapshots/db-adapter.ts` — client **fail-closed** que bloqueia qualquer
  tabela/RPC fora do conjunto do snapshot;
- os dados congelados vivem em `snapshot_records` (cópia atômica via
  `snapshot_refresh_copy`), consultados pela RPC gêmea `run_widget_query_snapshot`;
- `snapshots.default_period` (0059) reaplica no viewer o período que o dashboard
  tinha na criação — é filtro de **consulta**, não restrição;
- refresh agendado via `POST /api/snapshots/tick` (pg_cron a cada 5min).

### 4.4 Mocks de "Data Reunião"

302 leads fictícios (270 Inbound + 32 Outbound; `records.is_mock`, migrações
0051/0053) com uma regra peculiar: **só contam em consultas que referenciam o campo
Data Reunião** (chaves `bitrix_uf_crm_1743441331` — Lead — e
`bitrix_uf_crm_67eacefcccd98` — Negócio), direto ou via campo unificado. Qualquer
outra consulta os ignora por construção.

A detecção é **textual por substring** e existe em **três lugares que precisam ficar
idênticos**:

1. `run_widget_query` (SQL, 0052+);
2. `run_widget_query_snapshot` (SQL, 0057+);
3. `lib/widgets/mock-reuniao.ts` (TypeScript, client-side).

**A regra só remove o gate `not is_mock`** — ela NÃO isenta os mocks dos
demais predicados do WHERE (filtros do widget, predicado de sub-fonte via
`_widget_wrap_record_types`, tudo em AND puro). Consequência prática: um mock
precisa CARREGAR os campos usados na segmentação das sub-fontes que devem
contá-lo. A 0084 dá `custom:fonte = "Formulário de CRM"` aos 270 mocks
Inbound (lote 0051) para satisfazerem a sub `sqls` do preset
(`custom:fonte in (…)`); os 32 Outbound (0053) ficam SEM fonte de propósito —
não podem vazar no SQL Inbound — e receberão a deles com o preset Outbound.
(As subs mqls/sals não passam a contá-los: consultam por `source_created_at`,
NULL nos mocks, e sem referência a Data Reunião o gate `not is_mock` segue
ativo.)

Um trigger no banco (`enforce_reuniao_freeze`) **congela o campo**: sync, recálculo e
edição não conseguem gravar Data Reunião anterior a 01/06/2026 (tentativas são
descartadas em silêncio; pode gerar ruído inofensivo no `audit_log`). Undo previsto:
`supabase/apply/undo-mock-reuniao.sql`.

### 4.5 Sincronização e ingestão

Todos os caminhos de entrada convergem no motor único `lib/import/ingest.ts`
(`ingestRows`): upsert idempotente por `(source_system, source_id)`, dedup por hash e
**conflito por campo** — `records.field_modified_at` guarda o timestamp de cada edição
manual, e o sync **não sobrescreve** campos editados manualmente (campos calculados são
exceção: sempre recomputados).

- **Bitrix**: backfill/reconcile resumíveis por cursor (`sync_jobs`, uma página por
  requisição — cabe nos 60s da Vercel). O tick por minuto (`/api/sync/tick`, via
  pg_cron) drena a fila de write-back (`bitrix_writeback_queue`), avança o job ativo
  e dispara um reconcile automático a cada ≥1h. IDs viram nomes em
  `lib/sync/bitrix/lookups.ts` (etapas, enums, usuários, empresas e — desde a 0075 —
  origens: `SOURCE_ID` → campo `fonte`, resolvido via `crm.status.list`
  `ENTITY_ID='SOURCE'`). "Implementação" (`implementacao`) é sincronizado de
  `UF_CRM_1778094396888` desde a 0075 (antes era campo local dos presets).
- **Fuso da fonte (0079)**: `data_sources.timezone` (IANA, ex. `Europe/Moscow`;
  editável em Registros → Bases) declara o fuso em que a ORIGEM expressa
  datas/horas. O mapper do Bitrix normaliza valores **datetime** para
  America/Sao_Paulo na entrada (`lib/date/normalize.ts`) — o read side inteiro é
  prefix-based (lê o `YYYY-MM-DD` literal), então sem a conversão uma reunião às
  18h+ BRT cai no dia seguinte (Moscou = BRT+6). Campo Bitrix tipo `date`
  (calendário puro, ex. `data_assinatura`) NUNCA converte — recuaria um dia.
  Date-only e fontes sem `timezone` passam inalterados. Backfill dos valores
  antigos: 0080 (chaves datetime explícitas; o resto normaliza no próximo
  Backfill do sync). CSV/API não carregam offset (`coerceDate` emite naive) —
  não são afetados. Desde a 0085, as colunas `timestamptz` do NÚCLEO também
  leem no dia de Brasília (bounds ancorados + `_widget_local_ts`, §4.1) — os
  dois regimes (texto custom e instante do núcleo) finalmente concordam no
  mesmo dia.
- **Processos inteligentes do Bitrix como Bases (0155, 11/10/2026).** Os
  funis criados como Processo Inteligente (Smart Process Automation) são uma
  terceira família de entidade, ABERTA — um `entityTypeId` por processo — e
  usam outra API (`crm.item.*`: camelCase, `entityTypeId` em todo método, lista
  em `result.items`). Nada vira Base sem passar pela **triagem**
  (Registros → **Novas bases de Sync**, `/registros/bases/sync`, admin):
  1. os processos do portal aparecem pelo NOME (`crm.type.list`) com a
     contagem e a situação (não solicitado / solicitado / aprovado / recusado);
  2. "Avaliar" monta uma AMOSTRA ao vivo (`buildSpaPreview`,
     `lib/sync/bitrix/spa-preview.ts`) — os 20 itens mais recentes passados
     pelo MESMO `mapSpaItem` do sync + as atividades de alguns deles; nada é
     gravado;
  3. "Solicitar como Base" grava o rascunho em `sync_source_requests`; os
     ajustes (nome, chave, campos incluídos e rótulos, período, fuso, espelho
     de atividades, funis) re-renderizam a amostra SEM nova ida ao Bitrix (a
     amostra traz todos os campos e a tela escolhe);
  4. "Aprovar e importar" salva o rascunho, a action RE-VALIDA o que está
     gravado (`parseSpaRequestConfig`/`requestConfigError`,
     `lib/sync/bitrix/spa-config.ts` — o MESMO parse da tela) e cria a
     `data_sources` com `bitrix_entity_type_id` + `bitrix_spa_config`
     (só a parte aprovável: campos e funis), cataloga os campos escolhidos e
     dispara um job só daquela Base (`createJob(..., { sourceKeys })`).

  **Identidade.** O ID de item recomeça em 1 em CADA processo, e
  `uq_records_source (source_system, source_id)` faria o item 5 sobrescrever o
  lead/negócio 5. O `source_id` de item SPA é PREFIXADO (`"<tipo>:<id>"`) e o
  ID cru só existe na fronteira com o Bitrix. O vocabulário é ÚNICO em
  `lib/sync/bitrix/entities.ts` (`BitrixEntity = lead | deal | dynamic_<id>`;
  `ownerTypeIdOf`, `nativeIdOf`/`sourceIdOf`, `detailsPath`,
  `timelineEntityType`) — nenhum módulo monta `OWNER_TYPE_ID: 2` ou
  `crm.deal.update` à mão. Lead/negócio seguem byte-idênticos.

  **Sync.** Cada Base SPA aprovada é uma fase `crm.item.list` do plano
  (`runner.ts` v1.9): reconcile por `>=updatedTime`; enquanto
  `bitrix_spa_loaded_at` é nulo a fase lê o processo INTEIRO, e o job que
  termina carimba. O schema (`crm.item.fields`) e os funis
  (`crm.category.list`) são lidos no passo "preparar" e serializados no job;
  falha num processo tira SÓ ele do job. As etapas `DYNAMIC_<tipo>_STAGE_*` do
  `crm.status.list` (antes descartadas) viram nome + semântica
  (`stage_semantic`/`closed`) nos lookups. Campos entram com chave prefixada
  pela Base e `source_field_id = "<tipo>:<campo>"`, pelo MESMO upsert
  preservador do catálogo (`upsertCatalogRows`, org da Base explícita), com
  write-back ligado nos campos que o Bitrix deixa escrever.

  **Write-back.** O dono da pergunta "para onde grava este registro?" é
  `resolveRecordEntity(ies)` (`lib/sync/bitrix/record-entity.ts`) — os
  ternários `negocio→deal` saíram de `updateRecord`, das ações em massa do
  kanban e das automações. O dreno grava SPA por
  `crm.item.update {entityTypeId, id, fields}`; a etapa vira código pela
  família do PRÓPRIO processo (`spaStageCodes`, rótulos se repetem entre
  processos). Criar item SPA a partir do app fica fora desta entrega.

  **Atividades (ida e volta).** A Base SPA nasce com
  `bitrix_activity_owner = dynamic_<tipo>` quando a triagem pede (padrão
  ligado). Espelho, leitura de volta e descoberta (§4.24) usam os helpers de
  `entities.ts`; a descoberta lembra os TIPOS de dono que já varreu
  (`typeIds` no cursor) e recomeça a fase 1 quando entra um novo — é o que faz
  a Base de LEADS (ligar "Como atividade do lead" em Bases, ou o runbook
  `supabase/apply/enable-lead-activities.sql`) e um processo recém-aprovado
  trazerem as pendentes antigas.
- **Sheets**: o Apps Script (`integrations/apps-script/push_estudo_fechamentos.gs`)
  faz POST horário em `/api/sync/sheets`, protegido por `SYNC_SECRET` — desde
  o v1.1 (03/08/2026) em chunks de ≤500 linhas (o servidor segue aceitando o
  push inteiro legado; guardas de 20k linhas/4 MB só falham rápido).
  **Identidade da linha (11/09/2026).** A chave natural é
  `sha256(normalizeName(nome)|data)` — derivada de conteúdo MUTÁVEL. Editar o
  "Name" na aba Site mintava um `source_id` novo: o adapter INSERIA e o
  registro antigo ficava órfão somando nos dashboards, levando junto a
  curadoria manual (responsável, lead vinculado, `field_modified_at`). Foram 3
  casos em agosto/2026, todos por sufixo entre parênteses. A correção NÃO foi
  mudar a chave (re-chavear a base faria todo registro parecer novo) nem
  carimbar um id na planilha: quando o hash não encontra existente,
  `lib/sync/sheets/adoptions.ts` procura o registro pela impressão digital que
  o payload JÁ carrega — **e-mail + dia** — e o ADOTA, re-chaveando o
  `source_id` para o hash de hoje. Renomear virou UPDATE, sem migração e sem
  backfill. O dia faz parte da impressão digital de propósito: sem ele, a 2ª
  venda de um cliente recorrente seria adotada pelo registro da 1ª e as duas
  virariam uma só — estrago pior que a duplicata. O preço é que correção de
  DATA não é adotada (cria registro novo, e quem aposenta o antigo é a
  varredura). Fail-closed em toda dúvida: sem e-mail não adota, 2+ candidatos
  não adota (reporta ambiguidade), registro já casado pelo hash com outra
  linha do push não é adotável, e registro na Lixeira nunca é ressuscitado —
  ao contrário da busca PRIMÁRIA, que segue sem filtro de `deleted_at`
  (invariante 30). Junto veio `title` em `CORE_SYNC_FIELDS`: sem ele a adoção
  gravaria tudo MENOS o nome.
  **Varredura do push (0140).** O adapter é upsert puro — sabe o que chegou,
  nunca o que sumiu. O `.gs` v1.2 enquadra a rodada (`push_id` + `chunk`/
  `chunks`), cada chunk deposita em `sync_push_seen` as chaves que viu e o
  ÚLTIMO dispara `sheet_push_sweep`, que manda à Lixeira o que não veio. O
  conjunto visto sai de `SheetSyncOutcome.seenSourceIds` — **toda linha
  recebida, inclusive a `skipped` por inalterada**; derivá-lo dos registros
  TOCADOS mandaria a base inteira para a Lixeira, já que em regime estável
  quase nada é escrito. Fail-closed em três camadas: push sem enquadramento
  (script legado) nunca varre; rodada com erro marca o push `poisoned`, e push
  envenenado não varre; falha ao REGISTRAR o que o chunk viu (infra) responde
  não-2xx e o `.gs` aborta os seguintes, então o quadro não fecha sem aquele
  chunk. Erro de LINHA fica fora dessa lista de propósito — segue 200, como
  sempre foi: derrubar o push por uma linha ruim pararia a integração enquanto
  ela existisse na planilha, e o `poisoned` já cobre o risco. Mais o teto de
  10% e o `SHEET_SWEEP_MODE`, que é `dry` por padrão. O adapter
  (`lib/sync/sheets/adapter.ts` v1.4) trabalha em LOTE, na forma do
  `ingestRows`: responsáveis via `resolveResponsiblesByName` (1 leitura por
  push), existentes por `.in("source_id")`, leads por e-mail via `ilikeAnyOf`
  com pós-filtro de igualdade (o índice `lower()` de 0013 não é usado — 1
  varredura por chunk, não por linha), insert em lote e **UPDATE só quando
  algo muda** (linha inalterada não ganha bump de `last_synced_at` — o push
  horário em regime estável é ~todo `skipped`). A cauda pós-push é a
  INCREMENTAL de `lib/sync/post-ingest.ts` (`runIncrementalPostSync`):
  auto-match dos record_types tocados (`runAutoMatchIncremental`, `since` =
  início do push) + recalc direcionado de touched ∪ recém-casados ∪ PARCEIROS
  já casados (repõe o reparo de fórmulas `match:` de registros antigos que a
  cauda global fazia), com orçamento de tempo e best-effort. NUNCA reintroduza
  `runAutoMatch`/`recalcAllFormulaFields` nas rotas de push — O(N) na tabela
  inteira estourava o teto de 60s da Vercel (504 em todo push); fiscalizado
  por `tests/sync-tails.test.ts` + `lib/sync/sheets/adapter.test.ts`.
- **API/webhooks de entrada**: `/api/ingest/<fonte>` com chaves de API
  (`api_keys`, hash sha256) — ver `docs/webhooks.md`.
- **Write-back**: campos com `field_definitions.write_back = true` editados no app
  entram na fila e são gravados de volta no Bitrix pelo tick. A edição nunca
  espera o Bitrix; /registros mostra um badge "N aguardando envio"
  (`components/sync/writeback-pending-badge.tsx`) com link para o Log.

### 4.6 Papéis, permissões, RLS e MULTI-ORGANIZAÇÃO (0088–0094)

**Organizações (tenants):** o sistema atende N empresas isoladas no MESMO
banco/deploy. `organizations` guarda o branding editável (`app_name`/`name`,
exibidos no sidebar/título — Configurações → Organização);
`organization_members` vincula usuários (flag `is_org_admin` = Administrador
de Organização, ÚNICO por org e protegido por trigger); `app_owner` é o Owner
do sistema (1 linha; + env `OWNER_USER_ID`; guard fail-closed em
`lib/auth/owner.ts`). Isolamento: `organization_id` nas tabelas-raiz (default
Zapper; triggers de stamp cobrem sync/CSV/API) + RLS org-gated em TUDO
(`auth_org_ids()` prefixado, inclusive nos ramos admin) — as RPCs de widget
são SECURITY INVOKER e herdam sem serem tocadas (invariante 15). A org ATIVA
é um cookie httpOnly SEMPRE revalidado contra membership (`lib/auth/org.ts`);
pós-login, usuário comum entra direto e Owner/multi-org escolhe em
`/escolher-organizacao`. O console `/owner` (só o Owner) cria org (admin = o
próprio ou conta nova; `seed_org_defaults` — org nasce VAZIA) e exclui
(`delete_organization`; a org inicial só via SQL direto).

Três papéis de APP (`roles` + `user_roles`, POR org desde a 0092): **admin**
(tudo NA org), **gestor** (vê tudo, edita), **vendedor** (só os próprios
registros). Permissões-chave: `view_all_records`, `edit_record_values`,
`manage_field_definitions`, `view_forecast`. Só o org_admin concede/remove o
papel `admin` (`auth_can_grant_admin`). org_admin/Owner NÃO são linhas de
`roles` (`SPECIAL_ROLE_LABELS` é só rótulo).

**Acesso por pessoa aos boards (⋮ → Acesso, 0088):** `board_access` guarda
`view`/`edit`/`blocked` por usuário×board — override vence o papel
(`visible_to_roles` segue como camada por função); dono/admin nunca
bloqueáveis. Resolução ÚNICA nos helpers `auth_board_visible/editable/
manageable` (policies de dashboards/widgets/células/placements); as pages só
refletem (`canEdit`/`canConfig`).

**Overrides individuais (Configurações → Acessos, 0094):**
`user_access_overrides` concede (allow) ou revoga (deny) por usuário — áreas
de Configurações (deny esconde a aba/page E barra a ESCRITA das server actions
via `isSettingsAreaDenied`; allow concede só a VISUALIZAÇÃO além do papel, nunca
a escrita, que segue o papel) e bases (deny some dos pickers via RLS de
`data_sources` e dos DADOS via `records_select`). Fonte única dos gates por
área: `AREA_GATES` (`lib/auth/access.ts`); guard `requireSettingsArea` nas
sub-pages, `isSettingsAreaDenied` nos guards de escrita das actions;
`checkSettingsArea` é a variante sem redirect (condiciona LINKS, ex.:
botões Bases/Log no header de Registros). **As chaves de área são HISTÓRICAS
e desacopladas da rota** (27/07/2026): `fontes` vive em `/registros/bases`,
`log` em `/registros/log`, `moedas` na aba Moedas de `/campos` e
`remuneracao` em `/operacao/remuneracao` (05/08/2026 — card de Operação do
hub; deny esconde card + sub-aba) — NUNCA
renomear uma chave (os overrides gravados a referenciam); a matriz de Acessos
mostra a nova casa no rótulo ("Bases (Registros)" etc.). Estreitamento aceito
em Moedas: as taxas eram visíveis a qualquer autenticado; hoje só quem chega
a `/campos` (`manage_field_definitions`) as vê — o deny de `moedas` esconde a
aba e segue barrando a escrita.

**Escopo de BASES por board (⋮ → Bases, Fase 1 desta entrega):**
`DashboardSettings.sourceScope` define o catálogo EFETIVO do board —
`applySourceScope`/`collectBoardSourceKeys` (`lib/config/source-scope.ts`)
recortam as ofertas dos pickers E o universo dos widgets em "todas as bases",
preservando fontes já referenciadas (config antiga nunca quebra). Aplicado na
page do dashboard (re-provê `<SourcesProvider>` escopado), page do kanban,
`loadWidgetScope` (invariante 12), kanban-actions, snapshot-form e viewer
público. É restrição de OFERTA por board, não autorização (autorização é o
deny por usuário da 0094).

Helpers SQL (`auth_roles`, `auth_has_role`, `auth_has_permission`,
`auth_responsible_ids`) são SECURITY DEFINER e, desde a 0068, **sempre chamados como
`(select ...)`** nas policies (InitPlan — uma avaliação por statement, não por linha).

**A visibilidade de `records` segue o vínculo vivo** `records.responsible_id →
responsibles.user_id` (0037) — não o `owner_user_id` histórico, que é legado e não
deve ser usado para autorização. Reatribuir um registro ou vincular usuário a
responsável muda a visibilidade na hora, sem re-sync.

Tabelas de segredos (`api_keys`, `webhook_endpoints`, `snapshots`, `sync_jobs`) têm
RLS ligado com **zero políticas de escrita** — escrita só via service role.

### 4.7 Outros subsistemas

- **Nova aparência do shell (10/10/2026).** Quatro mudanças de ESTRUTURA que
  valem para todos (a paleta é opção — ver tema abaixo):
  (1) **Barra de local** (`components/layout/location-bar.tsx`): faixa sticky
  de 38px no topo do conteúdo com o botão de menu (só com a barra lateral
  solta), as MIGALHAS e o sino. Substituiu os dois controles `fixed` (o ⋮ do
  canto esquerdo e o sino do direito) que obrigavam `pl-12` no `<main>` e
  `pr-8` em 8 cabeçalhos — NÃO os reintroduza. As migalhas saem SÓ de
  `breadcrumbsFor` (`lib/nav/breadcrumbs.ts`, PURO e testado): rótulo de topo
  fixo, último nível sem link, e o nome do objeto chega por
  `usePublishLocationTitle` (dashboard, kanban, formulário) — a barra nunca
  mostra um id. As migalhas SOBEM um nível; o `BackLink` segue sendo o
  "voltar à tela anterior". Some em tela cheia, no Apresentar e na prévia.
  (2) **Barra lateral**: Painéis (`/`, acende também em `/dashboards` e
  `/kanbans`) e **Operação** (`/operacao`) viraram itens — eram abas do hub, e
  aba só serve a vistas irmãs do mesmo objeto; `/?aba=operacao` REDIRECIONA
  para `/operacao`. Itens com ícone (chave serializável `NavIconKey`) e a
  contagem de Operação é o MESMO `dueCount` do sino — o layout roda em toda
  navegação e não ganha consulta nova.
  (3) **Painéis em lista = linha densa** (`BoardListRow`, hub-cards): pontinhos
  com as cores das abas (só hex válido, máx. 5), nº de abas, nº de widgets
  (do join `widgets(updated_at)` que já existia), última abertura
  (`relativeTimeLabel`, `lib/format/relative-time.ts`) e dono (nome do
  responsável VINCULADO ao usuário — uma consulta RLS; nunca
  `auth.admin.listUsers` no hub). Fixados agrupados no topo; recorte EFÊMERO
  Todos | Meus | Compartilhados no `HubDisplayProvider` (não é preferência
  gravada). Cartão e prévia ficaram intocados.
  (4) **Operação com número vivo** (`lib/operacao/metrics.ts`, server-only):
  client RLS do usuário, org explícita, best-effort por card e SÓ nas páginas
  que exibem os cards; frases e tons em `metric-format.ts` (puro).
  Configurações trocou a tira de abas por um **menu vertical agrupado**
  (`settings-nav.tsx`; catálogo único em `lib/nav/settings-tabs.ts`, também
  lido pelas migalhas) — todos os itens seguem visíveis e a um clique, então
  não é a navegação focada revertida em 12/09. Vazios usam `EmptyState` e os
  `loading.tsx` usam `PageSkeleton` (`components/ui/`).
- **Preferências de INTERFACE em três camadas (0141, 12/09/2026):** padrão do
  app → padrão da ORGANIZAÇÃO (`organizations.ui_prefs`, com `locked` por
  chave) → escolha do USUÁRIO (`user_settings.settings.uiPrefs`). A resolução
  vive SÓ em `resolveUiPrefs` (`lib/config/ui-prefs.ts`, módulo PURO e
  client-safe — os controles são Client Components e precisam do mesmo
  resolver que o servidor usa). Cobre a disposição do hub e do painel de
  Operação (grade↔lista, número de colunas, exibir descrição, exibir nível de
  acesso), a barra lateral (fixada, abrir ao aproximar da borda) e o painel de
  detalhe do registro (exibir campos vazios). Três operações distintas, que a
  tela mantém distintas: DEFINIR o padrão vale para quem nunca escolheu;
  TRAVAR faz o valor da org vencer sem apagar nada (destravar devolve cada um
  à sua escolha); "APLICAR A TODOS" apaga o override dos membros — é a única
  irreversível, e roda com service role e escopo EXPLÍCITO por
  `organization_members`, porque `user_settings` é own-row na RLS e não tem
  `organization_id`. A chave legada `sidebarPinned`, solta na raiz de
  `user_settings.settings`, é PROMOVIDA na leitura e nunca reescrita às cegas.
  Os itens FIXADOS na barra (`sidebarItems`) guardam id/key e nunca rótulo; o
  layout autenticado resolve os nomes pelo que a RLS devolve, então item
  excluído ou sem acesso some da barra em vez de virar link quebrado — e a
  consulta só acontece quando a lista não está vazia (o layout roda em toda
  navegação). A descrição de um board é a COLUNA `dashboards.description`,
  fora de `settings` (que `updateDashboardSettings` sobrescreve inteiro) e
  fora do contrato da IA; a dos módulos de Operação é override por org
  (`applyCardDescriptions`, puro), já que o catálogo é código.
  A EXIBIÇÃO dos cards é estado de CLIENTE (`HubDisplayProvider`,
  `components/home/hub-display-context.tsx`): os cards são RSC e, com as
  decisões em props, mudar um controle só aparecia depois de recarregar — e o
  `router.refresh()` de reconciliação reentregava o valor antigo por cima da
  escolha recém-feita. O provider é semeado do servidor e persiste com
  `reconcile: false`; os cards viraram Client Components e o `accessLabel` dos
  cards de Operação desce PRONTO (o derivador é server-only). Na tela, só o
  alternador cartão↔lista↔prévia e a ordenação são de todo mundo: colunas, altura do card, descrição e
  nível de acesso ficam atrás de uma ENGRENAGEM visível apenas ao admin.
  **Workspace (0144):** `saveUiPrefs` retorna `{ok:true}` no sucesso e
  `{ok:false,message}` em erro; retorno vazio era interpretado como falha pelo
  `useBackgroundSave`, revertendo a tela apesar de ter gravado. O merge de
  `uiPrefs` é atômico na RPC `patch_user_ui_prefs` (security invoker/own-row).
  O provider serializa gravações e reverte só os campos da revisão que falhou,
  sem desfazer escolhas posteriores. Providers das abas têm keys diferentes.
  `hubSort` oferece criação/alteração/abertura, ascendente ou descendente;
  `sortHubItems` ordena no cliente sem modificar os dados e coloca datas
  ausentes (inclusive nunca aberto) no fim em ambas as direções.
  `workspace_visits` guarda a última abertura por usuário e pathname, sem aba;
  `TrackLastView` registra só montagem real, nunca prefetch/prévia. Alterar,
  inserir ou excluir widgets carimba `dashboards.updated_at` via trigger.
  A lista tem largura intrínseca compartilhada pelo maior card, limitada à tela.
  Prévias (0145) são WebP de 560×560 e até 40 KB, guardadas no bucket PRIVADO
  `dashboard-previews`. Postgres mantém só metadados em
  `dashboard_preview_images`, sem base64/HTML. O Workspace lê esses metadados
  em lote e carrega imagens prontas, esquerda→direita. Ausentes, desatualizadas
  ou em formato legado são preparadas automaticamente por conta numa fila
  serial separada, usando a rota autenticada de prévia. Imagens prontas não
  aguardam essa fila nem dependem de edição/evento. Cache local IndexedDB de 8 MiB evita
  novo download após reload e troca de visualização. Chave = usuário/id/versão.
  `PreviewRecorder` usa o DOM já renderizado na primeira aba, sem rolagem,
  após estabilização e fim do carregamento. Cópia cede a thread em blocos e
  é cancelável; rasterização nativa reduz resolução/qualidade, priorizando a
  disposição dos widgets. Recorte quadrado a partir da linha das abas
  (`data-preview-start`), ou do conteúdo (`data-preview-content`) sem abas;
  título e voltar ficam fora. O card inteiro inclui cabeçalho no quadrado,
  independentemente da preferência de altura mínima. O recorte é limitado
  pela altura da janela; largura original preserva o layout em zoom normal.
  Nunca escala a altura inteira da página para dentro da miniatura.
  A receita é versionada como `tabs-v2` no nome privado do arquivo. O GET
  deriva `preview.format` desse nome; capturas antigas renovam sem edição.
  O POST exige o formato atual para outboxes antigas não sobrescreverem a
  captura corrigida. Sem mudança de schema ou de permissões.
  Sem dependência de captura externa/fontes grandes.
  A candidata completa entra numa outbox IndexedDB separada (8 MiB).
  `PreviewPublisher` no layout só publica após sair do dashboard, em idle,
  via POST de baixa prioridade independente das server actions de navegação.
  Falha mantém a anterior; outbox permite retentar após reload/online.
  `publish_dashboard_preview` compara revisão e epoch de acesso em transação;
  upload é de nome único, pointer swap atômico, cleanup do objeto substituído.
  O cliente só troca depois de decodificar a nova imagem. Não invalida por
  tamanho/tema do Workspace nem por tempo (é uma captura estrutural).
  RLS revalida board/org/usuário; não basta o papel, pois responsáveis,
  overrides e traduções de operação são pessoais. Alterações de ACL invalidam
  imagens antigas (`dashboard_preview_access_epoch`); sync de nomes/datas não.
  `/preparar-previas` oferece manutenção/importação opcional da mesma conta.
  O Workspace usa a mesma `/dashboards/[id]/preview`, próximo da área visível,
  uma captura por vez. Metadados frescos decidem atualização por revisão,
  epoch ou formato; o primeiro carregamento independe de edição. Cache ausente
  ou corrompido recai na rede; falhas transitórias retentam com atraso e online.
  Kanbans seguem como cards. A imagem anterior permanece enquanto prepara a
  nova. A rota de preparação viva mantém SAMEORIGIN; o restante
  permanece DENY, e não registra visitas/realtime/edições.
  As sub-abas de **Configurações** seguem sendo ABAS (a navegação focada de
  `/operacao` foi tentada ali e revertida: são poucas áreas, relacionadas e
  visitadas em sequência). O botão de voltar leva à tela ANTERIOR, não a um
  destino fixo — o rastro vive em `lib/nav/history.ts` (sessionStorage,
  alimentado pelo `RouteTracker` do layout) e o `fallback` do `BackLink` só
  vale quando não há rastro (link colado, primeira tela da aba).
- **Tema visual (27/07/2026):** modo claro/escuro/sistema + cor de destaque
  (`--brand*`, default `#7431B3`), configurados em Configurações → Tema.
  Precedência: preferência do USUÁRIO (`user_settings.settings.theme/
  accentColor`) ?? padrão da ORG (`organizations.theme`, 0108 — só org_admin
  edita) ?? padrão do app — resolvida SÓ por `resolveTheme` (`lib/theme.ts`,
  também dono das whitelists de sanitização; nada cru de cookie vai a
  style/script). Os cookies `theme_mode`/`theme_accent` guardam os valores
  EFETIVOS: o root layout (`app/layout.tsx`) os lê e aplica `--brand-base` no
  style do `<html>` (portais Radix herdam) + a classe `.dark` via script
  inline pré-paint (sem FOUC); `ThemeSync` (layout autenticado) reconcilia
  cookie × banco (dispositivo novo/padrão da org alterado). O viewer público
  `/s/*` NUNCA escurece (cores congeladas foram escolhidas no claro — o
  script ignora o prefixo). Tokens em `app/globals.css`: `--brand` clareia no
  `.dark` via `color-mix`; `--ring` aponta p/ `--brand`; `bg-brand`/
  `text-brand`/`border-brand` via `@theme inline`. A cor entra SÓ em detalhes
  sutis (abas ativas, chips, foco, seleção, checkbox, barras de progresso,
  affordances de edição do grid) — `--primary` (botões/badges) segue quase
  preto. Cores SALVAS pelo usuário em widgets (seriesColors, notas, paletas
  fixas) ficam literais — limitação documentada, não bug.
  **Tokens de tema (0141, 12/09/2026):** além do accent, um conjunto CURADO de
  superfícies (`THEME_TOKENS` — fundo, texto, cartão, silenciado, borda e as
  três da barra lateral) é configurável, com valores INDEPENDENTES por modo
  (literais: o usuário informa claro e escuro, então não há o `color-mix` que
  o `--brand` faz no escuro). Mesma precedência campo a campo
  (`resolveThemeTokens`), nos mesmos dois lugares (`user_settings.settings.
  themeTokens` e `organizations.theme.tokens`) e pelo mesmo transporte: um
  cookie único `theme_tokens` com o JSON — o root layout é não-autenticado e
  não pode consultar o banco. A WHITELIST é a muralha: nome fora de
  `THEME_TOKENS` e valor fora de `normalizeHexColor` nunca chegam a um
  `style`/script, venham de cookie, do banco ou do cliente, e
  `themeTokenStyle` RE-VALIDA na saída. Em modo claro/escuro explícito as
  variáveis saem no HTML do servidor (sem FOUC); em "sistema" quem as aplica é
  o mesmo script pré-paint que decide a classe `.dark`, e ele REMOVE as do
  outro modo (uma cor definida só no claro não pode sobreviver à troca).
  **Paleta da interface (10/10/2026):** "Atual" | "Nova" (`THEME_PALETTES`,
  `lib/theme.ts`) — a Nova (neutros oklch de matiz 275, bordas discretas,
  `--success/--warning/--info/--border-strong`) é OPÇÃO, nunca substituição:
  sem escolha vale "atual" e o estilo Clássico dos dashboards (que herda o
  tema) segue byte-idêntico. Mesma cascata usuário ?? org ?? padrão
  (`resolveTheme`), cookie `theme_palette` com o valor EFETIVO, whitelist
  `normalizeThemePalette` e só o atributo `data-palette="nova"` no `<html>`
  (SSR + script pré-paint + ThemeSync); os tokens são CSS estático de
  `globals.css` (`html[data-palette="nova"]`), e os `THEME_TOKENS` do usuário
  continuam vencendo por estilo inline. `/s/*` fica sempre na Atual.
  **Superfície externa do dashboard (12/09/2026):** `DashboardSettings.
  outerBackground` pinta o ENTORNO (cabeçalho, abas, barra de período e a
  janela), que antes ficava sempre no tema do sistema; `background` segue sendo
  a superfície INTERNA (a caixa do grid). O modo `"same"` herda a interna — é
  o que permite definir as duas em conjunto ou separadamente sem uma terceira
  config. O `<main>` é pintado por variável CSS (`--app-surface`, regra
  `main[data-app-main]` em `globals.css`), porque o padding é dele e o
  `DashboardClient` não o alcança: margem negativa quebraria no modo overlay e
  backdrop `fixed` quebraria a rolagem. A cor de texto é DERIVADA
  (`readableTextColor`, dona única da conta desde que saiu de
  `dashboard-tabs.tsx`) e `--app-surface-muted` cobre o texto secundário do
  cromo, que traz uma cor fixa do tema. Quem publica LIMPA no desmonte — sair
  do dashboard devolve a janela ao tema do sistema. O viewer de snapshot
  espelha inline (não tem `AppShell`). RPCs de widget INTOCADAS.
  A cor de TEXTO fica restrita ao cromo: o `<main>` pinta só o fundo e
  `[data-board-chrome]` marca exclusivamente cabeçalho, abas e barra de
  período. A primeira versão marcava a raiz do painel, e como a regra do texto
  secundário alcança descendentes, escolher uma cor externa recolorizava
  rótulo de gráfico, eixo e célula de tabela — marcador novo vai sempre em
  wrapper que exclui o grid.
- **Metas** (`goals`): escopo global/operação/responsável; comunicam-se por
  **roll-up na leitura** (`lib/metas/`); operações aninham via
  `parent_operation_id` + `operation_subtree`. Métricas de meta são chaves do
  registry (`lib/metas/metrics.ts` + `sync_config` `goal_metrics`) — arbitrárias
  desde 20/07/2026 (ver §4.9).
- **Operações como SEGMENTO (20/07/2026):** `records.operation_id` é uma cópia
  DERIVADA (operação priority=1 do responsável no momento do sync; update só
  preenche quando NULL) — pode estar NULL/defasada. Por isso o **filtro de
  Operação da visualização** (filtro_campo/filtro rápido) NUNCA compara a
  coluna literal: a page e o widget-scope resolvem no server
  (`lib/config/operation-scope.ts`) para `responsible_id in (vínculo vivo da
  subárvore — responsible_operations, qualquer priority)` + os **FILTROS DE
  PERFIL** da operação (`operations.filter`, 0083 — WidgetFilter[] com
  fonte-alvo opcional por condição, editados em Configurações → Operações;
  listas de exclusão serializam como `neq_ci` por valor, null conta). Com 2+
  operações selecionadas aplica-se só a união dos vínculos (perfis de
  operações diferentes não se combinam em AND). Dimensões/agrupamentos "por
  Operação" e restrições de snapshot seguem na coluna derivada — rode
  `supabase/apply/backfill-operation-id.sql` após mexer nos vínculos.
- **Persistência do "Filtro por campo" POR USUÁRIO (20/07/2026):** o estado
  vivo continua na URL (`ff_<widgetId>`), mas o debounce do
  `FieldFilterControls` também grava
  `user_preferences.settings.lastFieldFilters[widgetId]`
  (`saveLastFieldFilter`; valor vazio LIMPA a chave — filtro removido não
  ressuscita). Ao abrir o dashboard SEM o parâmetro na URL, page e
  `widget-scope` reidratam desse mapa (**URL sempre vence**) e a page manda o
  seed ao cliente (`fieldFilterSeedById`) p/ os controles montarem
  preenchidos — o primeiro debounce só ESPELHA a URL com
  `history.replaceState` raso (integrado ao router; sem navegação RSC nem
  persistência: o servidor já aplicou o seed). Navegar na montagem recomputava
  o dashboard à toa e, sob rajadas de `router.refresh()` do realtime (ex.:
  pós-recalc do preset), prendia o overlay "Carregando…" indefinidamente. O
  controle guarda a forma canônica encode∘parse do valor inicial
  (`serverAppliedRef`): `run(router.replace)` + `saveLastFieldFilter` só quando
  `encoded` diverge dela (mudança real do usuário — ou seed que não round-tripa
  numa config antiga dos fields, que precisa mesmo renavegar). Viewer de snapshot:
  URL-only (gate `useSnapshotMode` — visitante não tem sessão e usuário
  autenticado não pode poluir o dashboard vivo). Contraste: filtros rápidos
  do card e a janela de períodos (`__qf__`/`__pw__` em
  `dashboard_table_cells`) são COMPARTILHADOS entre usuários; o filtro por
  campo é preferência INDIVIDUAL por padrão, como o último período
  (`lastPeriod`).
- **Escopo do VALOR do "Filtro por campo" configurável (23/07/2026):**
  `settings.valueScope: "all"` (checkbox "Aplicar filtro para todos os
  usuários" na edição do widget; a chave NÃO pode se chamar `scope` —
  colidiria com `KpiSettings.scope` na interseção `WidgetSettings`) troca a
  persistência per-user pela célula compartilhada `__ff__`/`sel` de
  `dashboard_table_cells` (`saveSharedFieldFilter`; value = a MESMA string
  codificada de `ff_`/`lastFieldFilters`; mesma RLS/semântica do `__qf__` —
  quem muda o filtro muda para todos; propagação eventual, no próximo
  re-render RSC do outro viewer). No modo shared o cliente NÃO escreve a URL
  (transporte = banco, padrão `QuickFiltersBar`; espelhar a URL pinaria cada
  viewer no valor do mount) e ressincroniza do seed do servidor
  (`fieldFilterSeedById`, agora vindo da célula); um `ff_` residual de
  bookmark é honrado naquele render (URL ainda vence no servidor) e removido
  na primeira edição. Alternar para "all" deixa as entradas
  `lastFieldFilters` INERTES (nunca apagadas); voltar a "user" ignora (não
  apaga) a célula. `__ff__` fica fora do Desfazer/Refazer (como `__qf__`) e o
  viewer de snapshot segue URL-only por visitante. Ausente/`"user"` =
  comportamento per-user acima, byte-idêntico.
- **Opções visíveis dos dropdowns de filtro (22/07/2026):** `hiddenOptions`
  (blacklist por entry em `FieldFilterEntry`/`QuickFilterEntry`,
  `widgets.settings` jsonb — sem migração) oculta opções dos dropdowns do
  Filtro por campo (responsável/operação/etapa/campos `selecao`, inclusive a
  lista do op `in`) e dos filtros rápidos de responsável/operação (buckets de
  data ficam de fora — `cleanQuickFilters` descarta a chave p/ outros campos).
  SÓ exibição: nunca entra na consulta ("— todos —" segue sem filtro); valor
  selecionado que ficou oculto SEGUE aplicando e permanece na lista (conjunto
  `keep`) até o usuário trocar; opção nova (novo responsável, options do
  pipeline reescritas no sync) entra visível por padrão. A filtragem é no
  CLIENTE (`lib/widgets/hidden-options.ts`, aplicada em
  `field-filter-controls`/`quick-filters-bar` DEPOIS da decisão dropdown×texto
  pela lista crua — "tudo oculto" nunca degrada p/ input livre) — o viewer de
  snapshot herda de graça (settings congelados em `cfg.widgets`). O picker
  "Opções visíveis" do construtor (`VisibleOptionsPicker`,
  widget-builder-rows) carrega as candidatas lazy: `selecao` sai das defs
  locais; responsável/operação/etapa via `listFilterOptionCandidates`
  (dashboards/actions — espelha as consultas de opções da page, RPC existente;
  nenhum RPC novo); valores da blacklist que sumiram da lista aparecem como
  "(valor antigo)" p/ limpeza; trocar o campo/op zera a blacklist.
- **Presets de dashboard** (`lib/presets/definitions.ts` + `applyPreset`/
  `generatePresets` em `app/(app)/dashboards/actions.ts`, motor v2 20/07/2026):
  `PresetDashboard` declara settings completos (abas, periodBar/fieldBySource,
  canvas, background), widgets com `WidgetSettings` completo e dependências
  (campos — inclusive CALCULADOS com `formula`/`applies_to`, que disparam
  `recalcAllFormulaFields` best-effort ao serem criados —, sub-fontes e
  CORRESPONDÊNCIAS `PresetCorrespondence` — criadas após as subs, com o
  `record_type` dos membros resolvido pelo catálogo; chaves de métrica de meta
  são registradas no registry). Aplicação IDEMPOTENTE: dashboard identificado
  por `settings.preset.key` (adoção por nome p/ legado), widgets por
  `settings.presetKey` com UPDATE in-place (ids preservados →
  conectores/links/células sobrevivem), GC dos presetKeys órfãos do próprio
  preset; widgets sem `presetKey` e sub-fontes/campos/correspondências já
  existentes NUNCA são tocados. UI: **Configurações → Presets**
  (`configuracoes/presets/page.tsx` + `presets-manager.tsx`) — status por
  preset (marcador `settings.preset`) e botões Gerar/Atualizar (por preset e
  global). **Preset "Inbound"** (`lib/presets/inbound.ts`, v5 21/07/2026):
  porta as abas inbound do dashboard legado de pré-vendas — 7 sub-fontes com
  data própria (SQLs por Data Reunião aciona os mocks 0052; a sub `sals`
  segue existindo SEM cards desde a v5), campo calculado `mrr_contrato`,
  correspondências `data_ref`/`fonte_venda`/`mrr_venda` e 20 widgets (TODOS
  os cards com badge `previous_period_bd` — inclusive os de fórmula e o de
  razão, ver §4.9; SQL total/% de conversão via Card fórmula com operandos
  escopados, Mês x Mês com `periodWindow` (dropdown de janela, padrão 6
  meses) + `businessDayAlign` + `goalLine` métrica `sql` em modo pace, coorte
  via dimensão `match:`). Desde a v5 a identidade VISUAL é dado do preset:
  `settings.background` cinza `#E9ECEF`, faixa `appearance.kpi.accent` roxa
  `#A98AC0` nos cards, `seriesColors` roxo/verde/âmbar nos gráficos e paleta
  nomeada `inbound` (`lib/widgets/palettes.ts` — matizes da marca
  aprofundados, validados p/ contraste/CVD) nas barras `colorByCategory` e na
  pizza. ATENÇÃO: o update por `presetKey` sobrescreve o `settings` INTEIRO
  do widget gerido — ajustes manuais de aparência em widgets do preset se
  perdem no re-apply. Pré-requisitos de DADO no runbook (manual §4.7).
  **Seções de ORG (31/07/2026):** `PresetDashboard` aceita `operations`
  (árvore ensure-BY-NAME — pais declarados antes dos filhos; existente nunca
  é renomeada/religada; filho com pai não resolvido é pulado com erro),
  `compPlans` (`PresetCompPlan` — plano de remuneração com identidade
  `config.presetKey`, ensure-only: plano existente NUNCA sobrescrito; o
  `config` declarado passa pelo `parseCompPlanConfig` como sanidade e é
  gravado PARSEADO; `memberOperationNames` resolve por nome na org — nome
  ausente PULA o plano com erro em `orgSectionErrors`, nunca plano ligado a
  "todos os ativos"; métricas dos fatores entram no registry como no
  savePlan) e `ensureCompMirror` (chama `ensureMirrorSource` no apply — a
  aba de espelho do preset referencia a key literal `remuneracao`; key com
  sufixo de colisão vira erro visível). `PresetOperation.responsibleNames`
  (v2): vínculos responsável↔operação garantidos a CADA apply —
  ensure-if-absent (`priority = max+1` do responsável; nunca remove nem
  reordena; vínculos manuais intocados; remover permanentemente = tirar do
  preset), nome resolvido por `display_name` exato com preferência à linha
  CANÔNICA (alvo apelido canonicaliza — `loadResponsibleIdByName`). Filtro
  de widget de preset por responsável usa o NOME PURO como valor — resolvido
  pelo ENGINE em runtime como qualquer filtro (§4.10, filtros de relação por
  nome); a antiga sentinela `@responsible:<Nome>` (resolvida no apply) foi
  REMOVIDA em 31/07/2026 — widgets de prod com UUID seguem funcionando
  (passthrough) e o re-apply do preset reescreve para o nome.
  As seções aplicam SÓ com `opts.allowOrgSections`, que APENAS o
  `applyPreset`/`generatePresets` de fábrica passa — os callers do import/IA
  nunca, o que torna o caminho da IA estruturalmente incapaz de criar
  operações/planos. `PresetField.options_source: "responsibles"` (0113)
  declara campo seleção de dropdown VIVO — options reescritas com os
  responsáveis ativos PRINCIPAIS por `refreshResponsibleOptionFields`
  (`lib/config/responsible-options.ts`; chamado no apply, no fim do
  `syncFieldCatalog` — padrão do refresh do `pipeline` — e nas actions de
  Responsáveis; por-org, best-effort, SÓ options; não editar à mão).
  **Preset "Remuneração Variável"** (`lib/presets/remuneracao-variavel.ts`,
  v3 31/07/2026): monta o controle de remuneração do comercial — árvore
  AEs/SDR-BDR (2 raízes + 5 sub-operações) COM os vínculos das pessoas
  (responsibleNames: Gabriella Salles, Daniela Drielsma, Paulo Vitor Santos,
  Marcus Barcelos, Marcos Hernandes), 5 planos (`rv_ae_closer`,
  `rv_ae_full_cycle` com meta em USD, `rv_sdr_inbound_fc` com R$/reunião
  per_unit por volume, `rv_sdr_outbound_fc` e `rv_sdr_outbound_simples` com
  prêmio flat por atingimento — ver §4.18), campos `adicional_ao_mrr` e
  `sdr_reuniao` (dropdown vivo), sub `reunioes_qualificadas` (Data Reunião ×
  "Lead Qualificado"), a base espelho (`ensureCompMirror`) e dashboard de
  CONFERÊNCIA (repasse ao RH) em 5 abas: **Visão geral** = resumo da
  REMUNERAÇÃO sobre o espelho publicado (KPIs folha/comissões/prêmios/
  atingimento com comparação de mês cheio; tabela de conferência por membro
  em MODO REGISTROS — exibe o plano/composição linha a linha, colunas custom
  com `editable: false` EXPLÍCITO porque o legado do modo registros deixaria
  custom editável; "por operação" agrupa por `custom:rem_plano`, 1 plano ↔ 1
  sub-operação — determinístico, ao contrário do `operation_id` derivado);
  **AEs** = valor gerado completo (KPIs de componentes + cards POR PESSOA com
  filtro `responsible_id` pelo NOME + métrica calculada — padrão
  METRIC_SQL_CALC + produção por vendedor); **SDRs** (cards por SDR filtrando
  `custom:sdr_reuniao` por nome + produção creditada por
  `custom:sdr_responsavel`); **Atribuição** (v3) = 1ª records-table de preset:
  tabela sobre `reunioes_qualificadas` com a coluna `custom:sdr_reuniao`
  `editable: true` (Combobox das options vivas — grava o NOME que cards e
  memberField leem; exige `edit_record_values`; mocks de Data Reunião
  aparecem, mesmo universo dos KPIs) + KPIs de pendência (`is_null`/
  `not_null`); **Remuneração** = detalhe do espelho (por pessoa e evolução —
  popula após o 1º Publicar). O payout autoritativo segue em Configurações →
  Remuneração. Compartilha com o Inbound as declarações de `mrr_contrato`,
  `vendas_assinadas`/`vendas_site` e `data_ref`/`mrr_venda` (consts
  exportadas — declaração única, sem drift). Fiscalizado por
  `lib/presets/remuneracao-variavel.test.ts` (planos parseiam; fórmulas
  validam no catálogo agregado REAL; prefixo/unicidade de presetKeys; ordem
  pais→filhos; vínculos/filtros-por-nome/abas pinados; tabela de atribuição
  editável e conferência read-only pinadas).
- **Moedas** (`currencies`/`currency_rates`, `lib/widgets/currency.ts`): conversão
  BRL/USD por taxas **ano/trimestre** (PTAX), com breakdown por moeda; agregações
  não-lineares (min/max monetário) exibem o valor cru, sem breakdown.
- **Matching entre fontes** (`match_rules`/`record_matches`,
  `lib/records/matching-engine.ts`): casa registros de fontes diferentes (ex.: venda
  do site ↔ lead de origem por e-mail); o RPC expõe campos do registro casado.
- **Campos calculados** (`field_definitions.formula`, `lib/records/formulas.ts`):
  materializados em `records.custom_fields`; recalc diário via
  `/api/sync/recalc-daily` (fórmulas com "Data atual"), em lote via
  `recalc_apply_updates` (0070).
- **Aninhamento de campos calculados** (19/07/2026,
  `lib/records/formula-deps.ts`): um calculado pode referenciar outro, nos dois
  tipos. **Ciclos são rejeitados no salvamento** (`findFormulaCycle`, grafo
  unificado calculado + calculado_agg; os catálogos excluem o campo em edição +
  dependentes transitivos) e a **exclusão de campo referenciado por fórmula é
  bloqueada** (`deleteField`). Por registro: `computeFormulaFields` ordena os
  defs topologicamente e injeta cada resultado no contexto (com a moeda do
  resultado em `operandCurrency` — herança/conversão em cadeia); ciclo residual
  no banco materializa null. Agregados: o ref é o plano `custom:<key>` e o
  engine **expande tokens em runtime** (`expandAggFormula`, aplicada em
  `resolveCalcMetric` e `runCalculatedWidget` — cobre widgets, subtotais/Total,
  snapshots, calculadora/nota/cards/tabela rápida) — nada muda nos RPCs
  `run_widget_query*`. Semântica: referenciar = embutir a FÓRMULA do campo
  entre parênteses; o formato do campo referenciado (moeda fixa,
  `allow_negative`, percentual) NÃO se aplica dentro do campo externo — valem
  os do campo externo. Refs aninhados dentro de SOMASE/CONT.SE/MÉDIASE
  continuam proibidos (argumentos são estruturais). O catálogo do widget-builder
  (`calcRefs` — métrica ad-hoc, variáveis, Card e o FieldForm inline) oferece o
  operando aninhado desde 19/07/2026 (`aggNestedOperandRefs`), como o `/campos`.
- **Operandos com ESCOPO DE FONTE** (19/07/2026, `lib/widgets/calc-metrics.ts`):
  um operando agregado pode mirar UMA fonte: ref `agg:<agg>:<campo>@<fonte>`
  (rótulo `… · <Fonte>`, gerado por `sourceScopedAggOperandRefs` para cada fonte
  RAIZ onde o campo se aplica). Resolve o clássico "Contagem de Data de criação
  de Leads ÷ a de Deals dá 1" — antes as duas escolhas compilavam para a MESMA
  ref agnóstica de fonte e caíam numa única chave de basis. Em runtime o ref é
  ABAIXADO (`lowerSourceScopedOperands`, nos mesmos choke points do
  `expandAggFormula`: `resolveCalcMetric` + `runCalculatedWidget`) para a chave
  condicional `aggif:` com o predicado da fonte (`record_type =` da raiz; sub
  soma o `filter` quando expressável como `[Coluna] op literal` — senão o
  operando resolve null, nunca um recorte mais largo). Reusa TODO o caminho das
  agregações condicionais (consulta auxiliar com filtros anexados, fold aditivo
  exato em subtotais, viewer de snapshot) — **nada muda nos RPCs** (invariantes
  1/9/10). Ref bare (sem `@`) segue = universo em escopo (compat total; sem
  migração de configs). O escopo conta como fonte da métrica no planejamento:
  `formulaScopedSources`/`metricScopedSources` entram em `widgetQuerySources`
  (@period) e `metricLegSources` (perna própria quando a fonte está fora do
  universo do widget). Limitações v1: soma monetária com escopo degrada p/ soma
  crua entre moedas (mesma das condicionais) e `min`/`máx` não têm forma com
  escopo.
  **Extensão 20/07/2026 (base do preset Inbound):** (a) o predicado da sub
  aceita também `in` (lista), `is_null`/`not_null` e `eq_ci`/`neq_ci` — só
  `ilike`/op desconhecido degradam (aviso no validador); (b) a chave `aggif:`
  ganha um 4º elemento OPCIONAL `scope` (source-key — chaves sem escopo
  seguem byte-idênticas); (c) a consulta AUXILIAR de um operando escopado
  roda como perna SÓ da fonte do escopo: período aplicado na coluna de DATA
  dela (`scopedAuxPeriod` reescreve o `fieldBySource`; `patchAuxPeriodByType`
  cobre o `@period` pré-sintetizado) e `p_correspondences` com o membro DELA
  (um `unified:` de data bucketiza pela data da sub, não da pai). Isso permite
  no MESMO widget operandos de duas subs do mesmo `record_type` com datas
  diferentes (ex.: `@sqls` por Data Reunião + `@clientes_lite` por mudança de
  etapa — o "SQL total" e os % de conversão do Inbound). Implementado nos 3
  choke points com o período DA RODADA (atual/perna do businessDayAlign/
  comparação): `computeRows`+pernas por métrica (`engine.ts`) e
  `runCalculatedWidget` (`formula-metric.ts`). O catálogo de operandos
  escopados passa a ofertar sub-fontes (`sourceScopedAggOperandRefs`).
  Caminhos client-side (`dateAgg`/listas) avaliam o predicado estendido mas
  NÃO rejanelam pela data da sub (limitação documentada); a aux do `@sqls`
  referencia a chave de Data Reunião no filtro → regra dos mocks 0052 segue
  valendo.
  **Correção 01/08/2026 (realizado da Remuneração zerado):** em modo ciente de
  moeda (`auto`/`fixed`), a aux monetária substitui o número cru do operando
  pelo `MoneyBreakdown` — e um recorte legitimamente VAZIO (ex.: perna
  `@vendas_site` de um AE sem venda no site) virava detalhamento sem moedas,
  que `rawTotal` traduzia para null = "operando ausente" e a fórmula INTEIRA
  caía para null (realizado/cards fórmula por pessoa zerados, sem erro
  registrado — não é falha de consulta). Agora recorte vazio vale **0**
  (identidade aditiva, igual ao `?? 0` do `aggregate` e ao caminho convertido
  `.brl`, que já dava 0); null fica reservado a operando AUSENTE (chave não
  resolvida / consulta que falhou). Efeito visível: card fórmula só de somas
  sobre recorte todo vazio exibe R$ 0,00 em vez de "—" (razões seguem "—"
  pela guarda de divisão por zero).
- **Catálogo por-registro ÚNICO** (19/07/2026, `lib/records/calc-operands.ts`):
  `perRecordCalcOperands` monta os operandos do campo calculado POR-REGISTRO
  para os DOIS editores (página `/campos` e o FieldForm inline do
  widget-builder) e para a validação do servidor (`serverOperandCatalog` em
  `campos/actions.ts` deriva dele; `validateFormula` recebe o MESMO conjunto).
  Inclui números (núcleo + custom + **casados**, `matchNumericOperands` — novo),
  datas (próprias + casadas + hoje) e condicionais no editor de texto. Antes o
  inline era numérico-only e uma fórmula com datas/casados abria como refs cruas
  (`[custom:…] - [match:…]`) irrecriáveis. Não monte listas de operando
  por-registro fora deste módulo.
- **Relações em fórmulas por NOME** (19/07/2026): `[Responsável]`/`[Operação]`
  entram como condição (`CORE_COND_REFS` += `responsible_id`/`operation_id`) e
  comparam pelo NOME, nunca pelo UUID: por-registro, o contexto recebe o
  `display_name` (recalc + `applyCalcFields`); no agregado
  (SOMASE/CONT.SE/CONT.SES), o literal é resolvido nome→id ANTES do RPC
  (`resolveFkCondFilters` no engine; aplicado também no caminho agrupado e nos
  folds client-side via rótulos id→nome). Nome inexistente: recorte vazio em
  runtime e **erro claro no save** do `/campos` (`validateFkCondNames`).
- **Condições agregadas ampliadas** (19/07/2026): `condAggOperandRefs` passou a
  aceitar colunas do registro CASADO (`match:<fonte>:*` — o loop de filtro dos
  RPCs já resolvia via `_widget_match_expr`; custo: subquery por linha, 0077) e
  campos UNIFICADOS (`unified:<key>`, texto/seleção/data) como condição de
  SOMASE/CONT.SE. "Data atual" fica no catálogo mas NUNCA compila em fórmula
  agregada (não é coluna) — `validateCondAggRefs` devolve mensagem dedicada em
  vez de degradar para "—" silencioso.
- **Redesign do editor de fórmulas** (20/07/2026 — UX de campos/métricas
  calculadas; nenhum RPC tocado, formato `Formula {tokens, source}` intacto):
  - **Catálogo AGREGADO com builder único** (`lib/widgets/agg-catalog.ts`):
    `buildAggOperandCatalog` + `availableAggCatalogInput` (sítios de widget) /
    `defsAggCatalogInput` (/campos e servidor) substituem as SEIS montagens
    copiadas (widget-builder, fields-manager, campos/actions,
    quick-table-actions, Nota/widget-card, viewer de snapshot). Paridade
    ref|label|group verificada por script na migração. NÃO monte o catálogo
    agregado chamando as quatro funções de calc-metrics na mão — derive o input
    e chame o builder.
    - **Rótulo repetido entre Bases** (08/12/2026): os catálogos únicos
      (`buildAggOperandCatalog`, `perRecordCalcOperands`) anotam
      `OperandRef.base` pelo `applies_to` do campo custom de UMA Base raiz
      (`annotateOperandBases`, `lib/records/operand-bases.ts`; o rótulo segue
      LIMPO e load-bearing). O tokenizador (`resolveOperandText`) aceita a
      forma qualificada `[Base · Rótulo]`/`[Rótulo · Base]` — a mesma que a
      lista exibe — e o rótulo PURO repetido entre Bases desempata por
      `TokenizeOptions.preferBases` (Bases do widget no construtor, "Aplica-se
      a" no save de campo) e, sem contexto, pela ordem do catálogo: fórmula
      gravada antes de a 2ª Base ganhar o mesmo rótulo segue resolvendo. Só
      repetição DENTRO da mesma Base (ou sem Base) segue erro. O editor insere
      e serializa por `operandInsertText` (dono único). RPCs intocadas.
      Vale também para o registro CASADO (`match:<fonte>:custom:<key>`,
      rótulo `↪ Fonte: Campo`): o operando ganha `matchSourceRoot` (Base raiz
      da fonte casada — sub-base usa a da pai) e, entre rótulos iguais, vence
      o campo dessa Base, o único com valor no registro casado.
    - **Casados no lado defs** (20/07/2026): `defsAggCatalogInput` inclui os
      campos do registro CASADO (`match:<fonte>:<ref>`) em `numeric`/
      `countable`, derivados do `buildMatchFields` exportado
      (`lib/widgets/fields.ts`) — a MESMA construção dos sítios de widget, para
      ref+rótulo (`↪ <Fonte>: <Campo>`) idênticos byte a byte; nunca remonte
      esses rótulos à mão. Antes o servidor rejeitava ("Coluna inválida na
      fórmula: agg:*:match:…") fórmulas que os editores de widget ofereciam e o
      RPC suporta (count/sum/avg sobre `_widget_match_expr`, 0042). Os casados
      entram de TODAS as defs, não só das não-proibidas: `match:` não cria
      aresta de dependência/ciclo (`refCustomKey` → null), como já valia no
      catálogo por-registro. Lacuna conhecida (deferida): agregado sobre campo
      UNIFICADO (`agg:*:unified:<key>`) segue rejeitado no save de campo
      reutilizável — o lado defs não carrega correspondências.
  - **Validação de contexto única** (`lib/records/formula-validate.ts`):
    `validateFormulaForContext(formula, {kind: "record"|"aggregate", catalog,
    sources?})` concentra estrutura+refs (`validateFormula`), colocação de
    SOMASE/… (`validateCondAggRefs`) e as mensagens dedicadas do por-registro
    (agg:/SOMASE proibidos). O servidor (`resolveAndValidateFormula`) e os
    editores rodam O MESMO módulo — validação AO VIVO com as mensagens do save.
    `warnings` (não bloqueiam) apontam operandos que degradariam para "—"
    (escopo `@fonte` não abaixável).
  - **FormulaEditor unificado** (`components/formula/`; 30/07/2026: as views
    Visual|Texto foram FUNDIDAS numa única superfície de TEXTO assistido —
    chips/botões removidos): usado nas 6 superfícies (FieldForm
    calculado/calculado_agg, widget "calculado", métrica ad-hoc, variáveis da
    calculadora, Card-fórmula). Assistência em `lib/records/formula-assist.ts`
    (helpers PUROS sobre texto+caret: `activeCall` → assinatura VIVA com o
    argumento ativo destacado (`SignatureHelp`), `bracketRangeAt` → o
    autocomplete do `[` substitui a ref INTEIRA sob o caret (sem `]` órfão),
    `funcWordAt`/`matchFunctions` → autocomplete de FUNÇÕES por nome/alias,
    `normalizeSearch` → busca sem acentos). Metadados das funções no catálogo
    ÚNICO `lib/records/formula-funcs.ts` (`FORMULA_FUNCS satisfies
    Record<FormulaFuncName, …>` — paleta ƒ, assinatura viva e o
    `FORMULA_FUNC_GROUPS` do SPEC da IA derivam DELE; exemplos fiscalizados
    por formula-funcs.test.ts contra o parser real). Dropdown de sugestões em
    Radix Popover ancorado no textarea (portal não cortado pelo overflow do
    Sheet e registrado na pilha de layers do Dialog modal — clicável/rolável
    com o Sheet aberto; portal manual em `document.body` herdaria o
    `pointer-events: none` do body); Enter/Tab só são
    interceptados com a lista aberta; Escape fecha até a próxima digitação
    (fecha SÓ a lista — o Sheet fica; guard real em
    `e2e/formula-editor.spec.ts`, que exige hit-testing de verdade).
    Operandos proibidos (ciclo, "Data atual" no agregado) aparecem
    DESABILITADOS com o motivo (`disabledReason` em OperandRef/
    ComboboxOption) — política: explicar, nunca esconder. O tipo `RefOption` é
    alias de `OperandRef` em `lib/records/date-operands.ts` (a lib não importa
    de componente). Contrato de form do FieldForm preservado
    (`formula`/`formula_text`/`formula_mode` — mode agora SEMPRE "text"; o
    servidor já re-tokenizava `formula_text`, "builder" ficou como valor
    legado aceito). Serialização token-only → texto emite ref CRUA para rótulo
    duplicado (senão o texto não re-tokenizaria); fórmula legada sem `source`
    ganha `source` no primeiro save sem mudança de tokens.
  - **Prévia ao vivo pelos choke points** (nunca caminho paralelo):
    por-registro via `app/(app)/campos/preview-actions.previewRecordFormula`
    — usa `lib/records/record-eval-context.ts` (montagem de contexto EXTRAÍDA
    do recalc; `recalcAllFormulaFields` consome o mesmo módulo, então prévia e
    materialização são idênticas) + `computeFormulaFields` sobre até 30
    registros reais, com nota "sem registro casado de <fonte>"; agregada via
    `app/(app)/dashboards/formula-preview-actions.previewAggregateFormula` —
    `runCalculatedWidget` com fontes/filtros do builder, SEM o período da
    barra (selo avisa), opt-in por clique (custa RPCs como um widget).
  - **Receitas guiadas** (`lib/records/formula-recipes.ts` +
    `components/formula/recipe-strip.tsx`): "Ciclo de vendas" ([data fim] −
    [`match:<fonte>:<data início>`], campo por-registro) e "Taxa de conversão"
    (`agg:count:…@A ÷ agg:count:…@B`, agregado, %). São ATALHOS por cima do
    editor livre — geram fórmula normal, 100% editável; opções derivadas dos
    catálogos vivos (nada de lista paralela). A de ciclo consulta
    `getMatchCoverage` e orienta para Campos → Conexões quando o casamento não
    existe (nunca bloqueia). Entradas: FieldForm (a receita escolhe o TIPO do
    campo), métrica ad-hoc e widget calculado.
  - **Promoção de fórmula ad-hoc a campo**: "Salvar como campo reutilizável…"
    na métrica ad-hoc abre o FieldForm inline pré-preenchido
    (`initialDataType`/`initialFormula`); ao criar, a métrica de origem passa a
    apontar para o campo salvo (rótulo/fontes preservados).
- **Kanban/Tarefas/Agenda/Feed**: kanbans reusam `dashboards` (`kind='kanban'`);
  posições em `kanban_placements`; tarefas em `tasks` (RLS espelha registros; trava
  `locked` via trigger); comentários/subtarefas em `comments` + colunas de 0066.
  **Widgets kanban na seção Kanbans do hub (26/07/2026):** a seção lista TAMBÉM
  os widgets `visual_type='kanban'` de dashboards comuns ATIVOS (query
  `widgets` + `dashboards!inner` na Home; mapeamento puro em
  `lib/kanban/hub.ts`; a RLS de `widgets` — `auth_board_visible` do pai — já
  recorta a visibilidade). O card ("No dashboard X", SEM menu ⋮ — o ciclo de
  vida é do dashboard/widget) abre a página cheia `/kanbans/w/[widgetId]`, que
  renderiza o MESMO kanban do widget: mesma config `widgets.settings.kanban`
  (salvar lá reflete no dashboard e vice-versa, via `saveWidgetSettings`) e
  mesmos `kanban_placements.widget_id` — SEM linha espelho em `dashboards`.
  A página cheia reusa `kanban-page-client.tsx` (prop `widgetCtx`); Agenda e
  Aparência ficam de fora (board-only — aparência do widget se edita no
  builder). Pai arquivado sai do hub mas a URL direta segue abrindo (paridade
  com boards); pai na Lixeira → 404.
- **Agenda redesenhada (28/07/2026, 0111):** o calendário (`AgendaView`,
  compartilhado por widget, 3ª visão do kanban dedicado e `/agenda`) tem
  célula de ALTURA FIXA por densidade (`gridTemplateRows`; presets
  compacta/normal/espaçosa — dia cheio rola NA célula, a semana não estica),
  cabeçalho fixo por célula ("+" de criação rápida + nº do dia; faixa Seg–Dom
  sticky) e ordem CRONOLÓGICA intra-dia via helpers puros de
  `lib/agenda/day-items.ts` (`extractTimeHHMM` — prefixo naive, 00:00 = sem
  hora; `sortDayItems` — com hora primeiro, desempate nota→tarefa→registro;
  `mergeAgendaItems` — dedupe de registro por id|dia nas pernas do Workspace).
  Itens: tarefas (hora `due_time` + FINAL opcional `due_time_end`, 0111 —
  chip "14:00–15:30"), registros (hora extraída do valor bruto) e **anotações
  do dia** (`agenda_notes`, 0111 — post-it: chip tintado; clique abre o
  `NotePostIt` via BodyPortal com edição inline/cor/exclusão; org-wide na
  leitura, escrita autor/admin/gestor — attempt-and-fail). Clique no corpo do
  chip de tarefa/registro abre UMA instância içada de `CardDetailSheet`
  (Feed default — comentários a um gesto; aba Dados edita). **Drag & drop**
  nativo de tarefas/anotações entre dias (mime `application/x-agenda-item`;
  otimista via `pendingMoves` com limpeza só quando o reload REFLETE o
  movimento; falha reverte + mensagem; `rescheduleTask` muda só `due_date` —
  horas preservadas; registros NÃO arrastam — a data vem do campo). Aparência
  em `settings.agenda.appearance` (`AgendaAppearance` — cabeçalho/células/
  hoje/fim de semana/densidade/chips; cores de STATUS e a cor da anotação
  vencem a estética), editada no sheet de Aparência (canStyle inclui agenda;
  o save branch do builder preserva `widget.settings` — paridade com kanban).
  **Página `/operacao/agenda` do Workspace (ex-`/agenda`):** desde
  05/08/2026 o acesso é pelo card padrão "Agenda" da aba Operação do hub
  (o item do nav lateral saiu; `/agenda` virou stub de redirect — o card
  fixo da Home tinha sido removido em 28/07/2026 e voltou nessa forma);
  `fetchWorkspaceAgenda` mistura os record-legs de TODOS os widgets agenda
  visíveis (dedupe por `(source, dateField)`, teto de 12 legs) ou de um
  específico, ou só entradas diretas (tarefas + anotações); recortes por
  Responsável e por Operação TRADUZIDA no server (`loadOperationScopes` +
  `operationFilterSet` — nunca `operation_id` literal; perfil profile-only
  recorta só registros; anotações nunca filtram). Prefs por usuário em
  `user_settings.agendaHub`; `validateLastView` aceita o literal
  `/operacao/agenda` e MIGRA o valor legado `/agenda` na leitura.
  A agenda segue FORA dos filtros de dashboard (invariante 12) e FORA de
  snapshots (`agenda_notes`/`tasks` fora de `PASSTHROUGH_TABLES`). `classifyDue`
  segue por DIA CIVIL (hora é exibicional — decisão registrada). RPCs
  intocados.
- **Ciclo de vida de boards no hub (22/07/2026, 0087):** o card do hub
  (`app/(app)/page.tsx` + `board-card-menu.tsx`) tem menu "⋮" com Duplicar/
  Arquivar/Excluir (dashboards E kanbans). **Excluir é SOFT** (`trashBoard` →
  `status='trashed'` + `trashed_at`): o board cai na seção recolhida "Lixeira",
  não abre (404 em `/dashboards/[id]`, `/kanbans/[id]` e `/s/[token]`; fora de
  `validateLastView`, dos pickers `listWidgetLinkTargets`/`listTaskBoards`, do
  lookup de preset e o refresh de snapshot aborta), pode ser restaurado ou
  excluído em definitivo (`deleteBoardPermanently`, só `status='trashed'`) e é
  purgado após 14 dias (`apply/pg-cron-purge-trash.sql`; o hub esconde vencidos
  mesmo sem o cron). **Arquivar** (`archiveBoard`) só tira da tela principal —
  segue abrindo por tempo indeterminado (seção "Arquivados"). **Duplicar**
  (`duplicateBoard`): qualquer usuário que ENXERGA o board e tem
  `create_dashboards` — a cópia nasce privada/ativa do usuário, com ids NOVOS
  de widgets e settings REMAPEADOS (connectors, `shape.link`, links de nota
  `[..](@id)`, `excludedTargets` — substituição literal de uuids no JSON),
  identidade de preset REMOVIDA (`settings.preset`/`presetKey` — o applyPreset
  nunca adota/sobrescreve a cópia), células (`dashboard_table_cells`) e
  `kanban_placements` copiados; snapshots/user_preferences/tasks NÃO.
- **Abas do hub e cards de OPERAÇÃO (05/08/2026):** o hub tem duas abas
  internas por query param (`/?aba=` — RSC puro, barra = `<Link>`s):
  "Painéis" (default; todo o conteúdo acima) e "Operação", que lista os
  CARDS DE OPERAÇÃO — catálogo definido em CÓDIGO (`lib/operacao/cards.ts`),
  nunca linhas de `dashboards`, sem menu "⋮" nem UI de exclusão (indeletáveis
  por construção; só o banco os remove). Padrões de toda org: Agenda e
  Tarefas (ex-itens do nav lateral; páginas movidas p/ `/operacao/agenda` e
  `/operacao/tarefas`, rotas antigas viram stubs de redirect). Org-específico:
  card com `area` (Remuneração) aparece só com `checkSettingsArea(area)` ok
  (feature-off > deny > allow > papel) — liga/desliga por org via
  `org_features` no console `/owner`. A área `/operacao` tem layout de
  sub-abas (index redireciona à 1ª visível; o `SettingsTabs` foi removido em
  10/10/2026 — Configurações usa o menu vertical `settings-nav.tsx`) espelhando
  os mesmos cards via `allowedOperacaoCards()` (cache()d — hub/layout/index
  na mesma request sem custo extra). Card novo org-específico = entrada no
  catálogo + chave em `ORG_FEATURES` + `AREA_GATES`/`AREA_FEATURES` (chave de
  área HISTÓRICA — nunca renomear).
- **Realtime** (0071): `records`/`tasks`/`comments` publicam em
  `supabase_realtime`; o app usa os eventos só como sinal de "algo mudou"
  (`components/realtime-refresher.tsx`).
- **Formato do grupo nas tabelas** (18/07/2026):
  `widgets.settings.appearance.table.groupDateFormats` (opcional; chave = field
  do nível nas listas, `dim_<n>` na agregada) funde/rotula o grupo de um nível
  de data do "Agrupar por" por formato próprio (`bucketGroupDate`,
  `lib/widgets/date-buckets.ts`) sem alterar o formato da dimensão nas linhas.
  Na agregada só vale para dimensões SEM transform "por nome" (o engine troca o
  ISO da linha pelo rótulo). Client-side apenas (nada muda nos RPCs) e o viewer
  de snapshot honra por vir congelado no settings.
- **Fonte do dado das colunas unificadas** (18/07/2026):
  `RecordListColumn.unifiedSources` (opcional, modo registros) define uma
  hierarquia de fontes com fallback: por registro, o valor vem da 1ª fonte da
  lista com dado não-vazio — o próprio registro ou o registro CASADO dela
  (`__match`, sempre anexado por `attachMatches`; snapshots usam
  `snapshot_record_matches`). Ausente = membro da fonte de cada registro.
- **Edição inline sem re-render global** (18/07/2026): a edição de célula
  (`updateRecordField`) NÃO chama `revalidatePath` — a célula é otimista
  (`components/registros/use-cell-commit.ts`) e a página reconcilia no cliente
  via realtime + `router.refresh()` debounced FORA da transition da célula
  (`lib/use-debounced-refresh.ts`). Só o form lateral (`RecordEditSheet`) e
  `createRecord` revalidam no servidor. Não reintroduza `revalidatePath` (nem
  `router.refresh()` síncrono no `onSaved`) no caminho de célula: Server Actions
  serializam por cliente e o re-render RSC da rota inteira a cada blur é o que
  travava a navegação. Este é o caso-mãe do padrão **save otimista em
  background** (`useBackgroundSave` — ver "Feedback de carregamento" em §4.10),
  generalizado em 07/08/2026 para filtros do dashboard, Nota, Aparência,
  célula por entidade e comp-grid.
- **Linha divisória** (25/07/2026): a antiga Forma "linha" virou o
  `visual_type 'linha_divisoria'` (0100 — CHECK + backfill dos widgets vivos);
  os settings seguem `{ shape: { kind: "linha", line } }` e a renderização
  segue na camada livre (`line-layer.tsx` + geometria em `lib/widgets/lines.ts`).
  A identidade é decidida SÓ por `isLineShapeWidget` (chokepoint único —
  partição do grid, estado otimista, paste, aparência, `saveShapeLine`), cujo
  braço legado (forma + `shape.kind 'linha'`) é PERMANENTE: configs congeladas
  de snapshot (`snapshots.config.widgets`) e payloads antigos de clipboard não
  passam pelo backfill. Não teste `visual_type === 'linha_divisoria'` na mão.

### 4.8 Sub-fontes (fonte derivada, filtrada)

Uma **sub-fonte** (`sub_sources`, 0078) é tratada como fonte em todo o app, mas
suas linhas são as da fonte **PAI** recortadas por um `filter` (WidgetFilter[]),
com **campo de data próprio**. Motivação: um campo unificado (`unified:<key>`)
pode então mapear DUAS datas para o mesmo `record_type` — ex.: Leads → *Data
Reunião* e a sub Leads/Clientes Lite → *Data da mudança de etapa*.

- **Modelo:** tabela separada de `data_sources` (a sub compartilha o
  `record_type` da pai — não pode virar linha de `data_sources` sem quebrar o
  `record_type unique`/FK de `records`). `loadSources` une os dois num único
  `SourceDef[]` (`parentKey`/`filter`; `recordType` = o da pai). O membro de
  campo unificado passa a ser identificado por `source_key`
  (`field_correspondence_members`, unicidade `(correspondence_id, source_key)`).
- **Resolução no ENGINE (sem tocar nas RPCs):** `planSourceLegs` decide, por
  widget, a fonte **efetiva** de cada `record_type` na consulta PRINCIPAL — uma
  só. Subs **absorvidas** (a pai também está no widget) somem: a pai já cobre
  suas linhas, sem duplicar (padrão). Sub **avulsa** (pai ausente) recorta as
  linhas da pai: o predicado entra scoped via `_widget_wrap_record_types`, o
  `@period.byType[record_type]` usa a data da sub e o `coalesce` do unificado
  recebe o membro da sub (`correspondenceMapForSources` — um ref por perna,
  senão pai+sub colidiriam num mesmo coalesce). Como cada `record_type` tem UMA
  fonte efetiva, `byType`/coalesce/`record_type in` continuam chaveados por
  `record_type` e o par `run_widget_query`/`_snapshot` fica intocado.
- **Campo Sim/Não em filtro é LISTA, nunca texto (09/12/2026):** o valor
  gravado de um booleano é `true`/`false`, e o predicado da sub-base (como o
  do perfil de operação e das automações) compara a coluna CRUA — o "Sim"
  digitado à mão na sub "SALs" nunca casava e a sub contava só a outra
  alternativa do grupo OU. Módulo ÚNICO `lib/records/boolean-values.ts`:
  `selectOptionsByFieldFor` (mapa de valores dos três editores de predicado —
  seleção + Sim/Não), `staticFilterOptions` (rótulo Sim/Não → valor
  true/false) e `AvailableField.isBoolean` (construtor e barra da tabela).
  Na FÓRMULA, `booleanLiteralWarnings` (via `validateFormulaForContext`,
  operandos marcados por `annotateBooleanOperands` nos dois catálogos únicos)
  avisa comparação com texto que não seja true/false — aviso, não bloqueio.
- **Grupo "OU" no recorte (0158, 08/12/2026):** o `filter` da sub é uma lista
  em E que pode conter grupos `{field:"@or", op:"or", value:[alternativas]}`
  — "Fonte em (A,B) E (Aceito = Sim OU Etapa = Lead Qualificado)". Módulo
  único PURO `lib/widgets/or-filter.ts` (parse `parseFiltersWithOr` usado pela
  action e pelo editor, um nível só, teto `MAX_OR_ALTERNATIVES`). Cada
  consumidor do predicado o traduz: RPC (0158 — achata as alternativas no
  MESMO laço de filtros e monta `(alt1 or alt2)`), modo lista e página de
  Registros (`postgrestOrFilter` → `.or()`), avaliação local
  (`fieldFilterMatches` — automações, contagem de conectados) e
  `sourceFilters` (targeting só no TOPO do grupo; `stripFilterTargets` limpa as
  alternativas). Operando com escopo da sub (`agg:…@sub`) o expressa desde
  08/12/2026 como UMA condição `AggCondition {ref:"@or", op:"or", any}`:
  a chave `aggif:` serializa as alternativas (`condTriple`), `condFilters` a
  devolve ao RPC como o MESMO `@or` (0158 — RPCs intocados),
  `recordMatchesConds` avalia "qualquer alternativa" localmente e o
  detalhamento da Remuneração (`listCondFilters`) idem. Só alternativa não
  expressável (`ilike`) ainda derruba o operando para "—". O grupo é do recorte de sub-base; filtros de widget seguem em E.
- **Mapa de unificados SEMPRE por perna (v1.6):** TODA consulta (`runWidget`,
  `runCalculatedWidget` — calc/calculadora/nota/card/`{=…}` — e as pernas por
  métrica) monta `p_correspondences` com `correspondenceMapForSources(corrs,
  fontes efetivas, catálogo)` — nunca com o mapa global. Não é só quando há sub
  selecionada: como a sub compartilha o `record_type` da pai, o membro dela num
  campo unificado entraria no `coalesce` de um widget SÓ-PAI (o `record_type
  in` não o exclui — as linhas são as mesmas) e mudaria resultados
  silenciosamente. Fallback perna → membros de fontes RAIZ → todos (o RPC ergue
  "Correspondência sem colunas" p/ chave referenciada ausente; snapshots
  pré-0078 têm membros sem `source_key`). `buildCorrespondenceMap` (união
  global) sobrevive SÓ nos RPCs de opções de bucket (display). O espelho
  client-side `AvailableField.unifiedMembers` (por `record_type`) é
  RAIZ-primeiro: membro de sub só preenche `record_type` sem membro raiz.
- **Conviver (toggle `settings.coexistSubSources`):** marcar uma sub como
  "conviver" (com a pai também selecionada), ou selecionar 2+ subs da mesma pai,
  gera **pernas EXTRAS** — no caminho agregado, cada fonte de linha vira uma
  perna própria, calculada por recursão em `runWidget` (filtro + data + membro
  próprios). O usuário assume que os conjuntos são disjuntos. **Para
  restringir a PAI sem esvaziar a sub** (ex.: pai só "Desqualificado" × sub
  "Clientes Lite"), o filtro do widget precisa ter a PAI como fonte-alvo
  (`WidgetFilter.sources = [pai]`): filtros globais (sem alvo) valem para
  TODAS as pernas e cairiam também sobre a sub. "Agrupar período" e o modo
  lista ficam no **absorver** (a perna extra não vira série nesses tipos) —
  limitação v1.
- **"Agrupar período" com sub-base (09/12/2026):** o caminho client-side
  (`runWidgetByPeriod`) espelha o RPC em três pontos. (1) As buscas passam o
  CATÁLOGO a `runRecordList` — sem ele a sub virava uma fonte desconhecida e
  não trazia linha. (2) Cada registro lembra as fontes EFETIVAS da busca que
  o trouxe, e o membro do unificado sai delas (`unifiedMembersForSources`,
  `lib/correspondences.ts`) — `AvailableField.unifiedMembers` é raiz-primeiro
  e agrupava um lead da sub "SALs" pela data da Base Leads. (3) Operando com
  escopo (`agg:…@<fonte>`) conta numa busca SÓ da fonte do escopo, com o
  período e o membro DELA (par client-side do `scopedAuxInputs`); e na perna
  por métrica, um record_type que a perna busca por fora (fonte extra) vem só
  dos extras — o lead exibido pela sub e trazido pela pai não conta duas
  vezes. Fiscalizado por `lib/widgets/engine-by-period-sub.test.ts`.
- **Sub-base que IGNORA o filtro de período (`ignore_period`, 0116):** flag por
  sub (checkbox "Ignorar filtro de período" em `/registros/bases` →
  `SourceDef.ignorePeriod`): as linhas dela entram nas consultas SEM recorte de
  período — barra do dashboard, filtro rápido de período e janela do card,
  TODOS ignorados (filtros de data explícitos do widget seguem valendo). Uso:
  misturar métricas dependentes de período (fechamentos no período) com
  independentes (todos os "ativos" hoje). Resolução 100% no engine, em três
  pontos:
  - `applyPeriodToFilters` (period.ts) particiona as fontes cobertas: um
    `record_type` só fica ISENTO quando TODAS as fontes cobertas dele ignoram
    (fonte que respeita vence — a isenção real de uma sub com pai/irmã na mesma
    consulta acontece na perna dela, `sources:[key]`). Todas isentas ⇒ o
    período não se aplica (filtros inalterados). Misto ⇒ força o caminho
    SINTÉTICO (o gte/lte uniforme é não-escopado) com `byType` só dos
    record_types que respeitam e `record_types = Object.keys(byType)` no
    sentinela — o wrapper JÁ EXISTENTE `_widget_wrap_record_types` (0054) deixa
    os isentos passarem no RPC, e o modo lista espelha com o `passThrough`
    (`record_type.not.in`). Sem fonte isenta na cobertura, a saída é
    byte-idêntica à anterior (record_type fora do `byType` segue EXCLUÍDO —
    semântica de que as pernas por métrica dependem).
  - `planSourceLegs` NUNCA absorve uma sub-ignorante (com a pai selecionada ela
    vira perna extra, comportamento de "conviver": pai filtrada pelo período +
    sub em "todo período"; a sobreposição de linhas é responsabilidade do
    usuário, como no conviver) e a DEMOVE a perna extra quando há candidata do
    mesmo `record_type` que respeite — a consulta principal fica com o universo
    filtrado independentemente da ordem de seleção (o modo lista, que só
    consulta `mainSources`, mantém o comportamento de absorver).
  - Aux de operando escopado (`agg:…@subIgnorante`): o período sintetizado no
    engine já cai pela partição (`sources:[scope]` todo-isento); para o
    `@period` PRÉ-sintetizado (filtro rápido), os `scopedAuxInputs`
    (engine/formula-metric) REMOVEM o sentinela em vez de `patchAuxPeriodByType`.
  - Limitações documentadas: comparação ("vs anterior") num widget 100% isento
    devolve variação 0 (não há período a deslocar); `businessDayAlign` +
    fonte isenta não faz sentido (cada perna mensal repetiria as mesmas linhas)
    — sem guarda no v1; metas (`goalPeriodScope`) seguem resolvendo pelo
    período do dashboard; mocks 0052: sem a coluna Data Reunião nos filtros, a
    consulta deixa de "referenciar Data Reunião" e os mocks saem — mesma
    semântica de "todo período" hoje (paridade client/RPC por construção).
- **Exibição das pernas (`settings.subSeriesMode`, 24/07/2026):** como o
  branch multi-perna apresenta as pernas — seletor "Exibição das sub-bases" no
  builder (seção Bases), visível só quando há pernas extras num visual que as
  plota (barra/barra_horizontal/linha/tabela).
  - **2ª dimensão como séries (`appearance.splitSeries`, 08/12/2026)**: o
    MESMO pivot (`buildDimSeriesPivot`) sem pernas — barra/linha com
    EXATAMENTE 2 dims; categorias = `dim_1`, uma série por valor de `dim_2`.
    `__cmp` (inclusive a META por linha da base `goal`) segue por série; lado a
    lado a barra fantasma de cada série é intercalada à dela e a linha `__goal`
    some (não há uma meta única); empilhado, `__goal` é a soma. Engine/RPCs
    intocados.
  - **Fantasma atrás da barra (`comparison.ghostPlacement = "behind"`)**:
    as barras fantasmas vão num eixo de categorias OCULTO e idêntico (`"ov"`)
    — com o mesmo número de barras por categoria, cada uma cai sob a sua série
    e a barra realizada, desenhada depois, a "preenche". Só barras.
  - **"stacked"** (ausente = default) e **"grouped"**: o engine mantém a fonte
    como dimensão LÍDER (`dim_1` = "Base", dims reais deslocadas) e carimba
    `WidgetData.subSeries.mode`; o CHART pivota (`buildSubSeriesPivot`,
    `lib/widgets/sub-series.ts`): categorias = `dim_2` (a dimensão real), uma
    série sintética por (sub-base × métrica) — empilhadas (stack POR métrica)
    ou lado a lado — com legenda pelos rótulos das subs, `keyMap` p/ a
    formatação resolver a métrica subjacente e `__cat_total:<metric>` p/ o
    top-N/ordenação ranquearem a CATEGORIA inteira (`limitCategories` ganhou o
    param `rankKey`). Tabela agregada e CSV "dados exibidos" seguem as linhas
    originais (coluna "Base"). Cores por categoria/condicional por coluna não
    se aplicam no pivot (cor é por série).
  - **"total"**: o engine funde as linhas das pernas por tupla de dims — SEM a
    dim "Base" — com a semântica do Total geral (`foldRowGroup`,
    `lib/widgets/bucket-merge.ts`): sum/count somam, min/max reduzem,
    calculadas REAVALIAM a fórmula original sobre a basis fundida (razões
    exatas), monetárias fundem `__money` e replotam; `__cmp` soma os não-nulos
    (aproximação, como o "Outros") e `__goal` NUNCA soma (é a mesma meta
    repetida por perna). Tabela/CSV perdem a coluna "Base" automaticamente.
  - **Forced total:** pizza/funil com ≥1 dim e KPI/card fundem SEMPRE (uma
    fatia/valor por categoria — antes a pizza gerava uma fatia por sub×categoria
    e o KPI simples mostrava só a 1ª perna). Subs não-disjuntas contam em
    dobro no total (mesma ressalva do conviver).
- **Operando escopado em fonte-IRMÃ é ZERADO por perna (24/07/2026):** a
  consulta auxiliar de um operando `agg:…@fonte` roda independente do universo
  da perna (perna SÓ da fonte do escopo — §4.1), então uma fórmula
  `count@subA + count@subB` repetiria o TOTAL global em toda perna (o bug do
  CSV 67/67 do "Fonte SQL"). Antes de recursar, o branch multi-perna zera na
  fórmula (métricas E defs 'calculado_agg' aninhadas —
  `zeroSiblingScopedOperands`/`zeroSiblingScopesInFields`,
  `lib/widgets/calc-metrics.ts`) os operandos cujo escopo é OUTRA perna de
  linha do mesmo widget: sum/count → literal 0 (identidade aditiva); avg →
  `(0/0)` = null (média de irmã ausente nunca vira 0 falso); min/max ficam (já
  avaliam null). O escopo da PRÓPRIA perna permanece. Depois, cada linha da
  perna recebe backfill `0` nas chaves de basis das irmãs
  (`siblingScopedBasisKeys`) — o meta da métrica carrega a fórmula ORIGINAL, e
  o re-eval client-side (células/subtotais) bate com a perna enquanto o fold
  entre pernas soma as contribuições complementares (Total geral exato p/
  fórmulas aditivas). Limitação documentada: RAZÃO entre escopos irmãos numa
  perna avalia null/0 — use o modo "total", que reavalia globalmente.
- **Arquivos:** `lib/sources.ts` (resolvers + `planSourceLegs`),
  `lib/widgets/engine.ts` (fonte efetiva + branch multi-perna + merge "total"),
  `lib/widgets/sub-series.ts` (pivot p/ o chart), `lib/widgets/bucket-merge.ts`
  (`foldRowGroup`), `lib/widgets/calc-metrics.ts` (zeroing de irmãs),
  `record-list.ts` (mesmo no modo lista), `lib/correspondences.ts`
  (`correspondenceMapForSources`), UI em
  `components/configuracoes/sub-sources-manager.tsx` e os controles (conviver +
  "Exibição das sub-bases") no `widget-builder.tsx`.
- **Ordem do coalesce dos unificados (20/07/2026):**
  `correspondenceMapForSources` ordena os refs com os `custom:` (ESPARSOS —
  só existem nas linhas do próprio record_type) ANTES das colunas do núcleo
  (DENSAS — preenchidas em todo record_type). Sem isso, `source_created_at`
  (membro do lead) sombreava `custom:data_assinatura` (membro do deal) na
  MESMA perna e o deal bucketizava pelo mês de criação. Limitação restante:
  dois membros de coluna de NÚCLEO distintos ainda se sombreiam (correção
  definitiva = CASE por record_type no RPC, migração espelhada futura).
- **Campo de período `custom:` (0082/0110):** `sub_sources.default_period_field`
  (0082) e `data_sources.default_period_field` (0110) aceitam também um campo
  personalizado de DATA (`custom:<field_key>` — ex.: sub "SQLs" da pai Leads
  datada pela *Data Reunião*; base de parceria datada por campo próprio). O
  read side já suportava (`@period.byType` aceita `custom:` e a regra dos
  mocks 0052 inspeciona o byType serializado); a validação semântica (campo
  existe, é `data`, não é override core da 0086 e o `applies_to` cobre o
  record_type da base) fica na server action de fontes. O picker de
  Registros → Bases (bases E subs) oferece "só colunas com dados": probe
  PostgREST na page (`lib/config/period-field-probe.ts` — `is_mock = false`
  sempre; NUNCA via RPC, que não filtra `is_mock` e cuja regra 0052 incluiria
  mocks) + montagem pura em `lib/source-date-fields.ts`; base sem linha
  não-mock cai nas 6 colunas core, o valor salvo segue sempre listado e o
  picker da sub usa a lista da PAI (o recorte da sub não é aplicado no probe —
  simplificação documentada).
- **Pastas de bases (0107, 26/07/2026):** `source_folders` agrupa as bases
  RAIZ em **Pastas** — agrupamento de EXIBIÇÃO puro + ordem manual
  (`data_sources.folder_id`/`sort_order`, `sub_sources.sort_order`; botões
  ↑/↓ em Registros → Bases). Navegação Pasta → Base → Sub-base em
  /registros (100% URL-driven pelo `?fonte=` de sempre — a pasta ativa DERIVA
  da base ativa; sem pasta criada, degrada para as abas planas) e /campos;
  headings por pasta nos pickers (widget-builder, diálogo Bases do board — as
  pastas viajam na PRÓPRIA action `getBoardSourcesState`, catálogo completo —,
  matriz de Acessos, import por IA, period-filter, correspondências) e nas
  tabelas de Registros → Bases. TODO agrupamento sai de
  `groupSourcesByFolder` (`lib/source-folders.ts` — implícita "Geral"
  primeiro, pastas por `sortOrder`, **grupos vazios omitidos**: catálogo
  recortado por `applySourceScope`/RLS esconde a pasta esvaziada sozinho);
  pastas chegam ao client pelo `SourceFoldersProvider` (layout; o viewer
  público não o monta). Pasta NUNCA entra em consulta/engine/RPC, no
  `sourceScope` (segue por keys) nem em permissão — excluir pasta devolve as
  bases para "sem pasta" (FK SET NULL). Sub não tem pasta própria (herda a da
  pai na exibição).

### 4.9 Dias úteis, meta ideal e alinhamento por dia útil (20/07/2026)

Peças genéricas para acompanhamento diário (base do futuro preset "Inbound"):
tudo resolvido no **ENGINE** — o par de RPCs fica intocado (mesma família das
invariantes 9/10).

- **Dias não úteis** (`non_working_days`, 0081): calendário único global —
  dia útil = seg–sex fora da tabela. Utilitários PUROS em
  `lib/date/business-days.ts` (`businessDaysInMonth`, `businessDayIndexInMonth`,
  `nthBusinessDayOfMonth`…), loader resiliente em
  `lib/config/non-working-days.ts` (falha → Set vazio = só fim de semana). UI em
  Configurações → Metas (cadastro manual, edição de rótulo e import CSV parseado
  no browser — `Papa.parse` + `coerceDate`). No viewer público, a tabela entra
  em `PASSTHROUGH_TABLES` (leitura AO VIVO, precedente das metas — cadastrar um
  feriado não exige refresh do snapshot).
- **Metas por métrica arbitrária:** `goals.metric` sempre foi texto livre; o
  vocabulário vem do registry (`lib/metas/metrics.ts` — builtins `mrr`
  monetária/`clientes` + custom do `sync_config` `goal_metrics`, criadas na tela
  de Metas). O REALIZADO do KPI modo meta é a métrica configurada no PRÓPRIO
  widget (`config.metrics[0]`; sem ela, legado por chave) — criar a métrica de
  meta "sql" não cria consulta nenhuma.
- **Alinhamento "mesmo dia útil"** (`WidgetSettings.businessDayAlign`): com
  dimensão de data MENSAL e período ativo, cada mês vira uma perna
  `computeRows` com o range recortado no N-ésimo dia útil do mês (N = dia útil
  corrente da referência — hoje limitado ao fim do período, ou o fim do
  período). Meses "encerrados" no alinhamento (N ≥ dias úteis do mês) usam o
  mês CHEIO (não perde registro datado em fim de semana). Como cada rodada só
  devolve linhas do próprio mês, o concat é o resultado — todas as métricas
  (normais/calculadas/moeda/pernas por fonte) funcionam sem código novo. Teto
  de 13 meses (acima disso o align é ignorado). Precedências: KPI/card e
  "Agrupar período" (`dateAgg`) não passam pelo align; pernas de sub-fonte
  "conviver" recursam `runWidget` e o align roda DENTRO de cada perna. Com o
  align ativo, `settings.comparison` é IGNORADA (exclusão mútua — o gráfico já
  é a comparação). **Badge "Nº dia útil" (21/07/2026):** com o align ativo e
  N ≥ 1, o engine expõe `WidgetData.businessDayRef` (`{ n, reference, date }` —
  o MESMO N de corte das pernas e da goalLine "pace", único e compartilhado
  entre os meses comparados) e o card exibe o badge (`BusinessDayBadge`,
  rótulo por `businessDayOrdinalLabel` em `lib/date/business-days.ts`) ao lado
  do toggle do `PeriodWindowControl` — ou sozinho no mesmo slot quando não há
  dropdown (align direto nos settings, viewer de snapshot). Metadado 100%
  engine (RPCs intocados); no snapshot funciona porque o viewer roda o mesmo
  `runWidget` (feriados AO VIVO via `PASSTHROUGH_TABLES`).
- **Janela de períodos equivalentes** (`WidgetSettings.periodWindow`,
  20/07/2026): "traz o equivalente ao período apurado nos meses anteriores"
  como FILTRO RÁPIDO do card. `options` (subconjunto ordenado de `3m |
  trimestre | 6m | semestre | 12m | ano`) define o dropdown no card
  (`PeriodWindowControl`); `default` é a janela sem seleção;
  `showAlignToggle` expõe o seletor "dia útil × dia cheio". Semântica:
  rolling `3m/6m/12m` = N meses terminando no mês do `to` da barra;
  `trimestre/semestre/ano` = calendário do `to`. Cada mês recebe o RECORTE
  equivalente ao período da barra — com align, o corte no N-ésimo dia útil
  (regras acima); em "dia cheio", o span de DIAS equivalente quando a barra
  cabe num único mês (dia(from)–dia(to), clampado; "Este mês" → meses
  cheios), senão meses cheios — e o mês final respeita o `to`. A SELEÇÃO do
  card é COMPARTILHADA entre usuários (célula `__pw__`/`sel` de
  `dashboard_table_cells`, `savePeriodWindowChoice`), como os filtros
  rápidos; page e `widget-scope` mesclam a escolha nos settings EFETIVOS
  antes do engine (`applyPeriodWindowChoice` → `periodWindow.active` +
  `businessDayAlign.enabled`); o engine só lê o resolvido
  (`active ?? default`) — por isso o viewer de snapshot (que congela os
  settings) cai no default. `businessDayAlign.windowMonths` (2–13) segue
  como alias LEGADO (janela fixa rolling), fora do builder. Assimetria
  estrutural documentada: o universo de meses (linhas) vem da consulta
  PRINCIPAL (fontes do widget) — mês com registro só em fonte de perna
  (`Metric.sources`) não vira barra; incluir a fonte no widget resolve.
- **Base de comparação `goal` (Comparar com meta, 08/12/2026)**: o valor
  comparado é a META (`goals`) da chave `comparison.goalMetric` — SEM segunda
  consulta (`comparisonSpec` devolve null). `applyGoalComparison`
  (`lib/widgets/goal-comparison.ts`) preenche `row.__cmp[metric_<k>]` no
  MESMO ponto da goalLine (pós-merge de buckets, ANTES da rotulagem: bucket
  ISO e ids crus): dim mensal ⇒ meta do mês; trimestre/ano ⇒ soma dos meses
  do bucket; sem dim de tempo ⇒ soma dos meses do período (sem período = mês
  corrente); dim de Responsável/Operação ⇒ escopo da linha (id canônico pós
  merge — a meta mora no principal); senão `goalScope` (padrão: global com o
  roll-up de `resolveGoal`). Qualquer outra dimensão ⇒ null ("—", nunca a
  meta total repetida por barra); mês sem meta não conta e período todo sem
  meta ⇒ null (ausência ≠ zero). Modo `pace` rateia o mês corrente por dia
  útil. No "Agrupar período" (`dateAgg` → `runWidgetByPeriod`, linhas já
  rotuladas) o MESMO helper `attachGoalComparison` lê as CHAVES do bucket
  por registro (`recordBucketGoalMonths`; "Nome do mês" = esse mês nos anos
  do período); "Individual" fica sem meta. O Card de fórmula usa `resolveGoalComparisonTotal` (escopo fixo ×
  meses do período). Os renderizadores não mudam (lêem `__cmp`). A grade de
  cadastro do construtor (`GoalValuesSheet` → `goal-grid-actions.ts`) escreve
  SÓ por `upsertGoalTarget`/`deleteGoalTarget` (célula vazia exclui; gate
  admin + área `metas`). Em Barra/Linha a meta também vira a linha
  tracejada `__goal` (`drawsGoalLine`; `comparison.goalLine !== false`) — sem
  ela a comparação só aparecia na dica. A goalLine antiga foi ABSORVIDA no
  construtor (abre convertida; `settings.goalLine` segue lida pelo engine p/
  presets/JSON e vence se ainda estiver ligada). "pace" com o alinhamento por
  dia útil ativo usa o N do align em todos os meses. A UI é UMA seção,
  "Comparação e meta", com interruptor no cabeçalho (`BuilderSection.toggle`)
  e o bloco "Meses e dia útil" dentro. **Integração (08/12/2026):** a meta de
  vários meses segue o `rollup` do INDICADOR da chave (`rollupMonths` — o
  MESMO da Tabela Livre/Tree; `loadGoalIndicatorRule`), pace só em "soma", e
  `direction: menor_melhor` liga `invertColors` por padrão
  (`goalComparisonDisplay`). "+ Nova meta" no construtor cria INDICADOR
  (`createGoalMetricQuick` → `validateIndicatorSave`, sem realizado), nunca
  linha solta no `sync_config`. A grade `GoalValuesSheet` é ÚNICA e abre em 4
  superfícies (comparação do gráfico, Configurações → Metas › Indicadores,
  linha de indicador da Tabela Livre, nó de indicador da Tree); toda escrita
  de meta pelas superfícies do painel emite `emitDataChanged({kind:"goal"})`
  e engine/Tabela Livre/Tree re-buscam. RPCs INTOCADOS.
- **Base de comparação `previous_period_bd`**: período anterior com o `to`
  recortado no N-ésimo dia útil do último mês do range ("vs. mês anterior no
  mesmo dia útil" dos KPIs). `comparisonSpec` segue pura — o contexto
  (feriados + hoje) chega por parâmetro opcional; sem contexto (chamador
  antigo, ex.: widget calculado) degrada para `previous_period`. O corte
  NUNCA inverte o range (10/08/2026): personalizado de meio de mês desloca o
  anterior pela duração (ex.: 01–10/08 ⇒ 22–31/07) e o N-ésimo dia útil do
  mês final podia cair ANTES do início (consulta vazia ⇒ badge "—") — corte
  que inverteria mantém o range cheio, como nos demais fallbacks (o clamp
  compensa preset que se estende além de hoje; range já decorrido é o recorte
  do próprio usuário).
- **Comparação com período personalizado ABERTO** (10/08/2026): intervalo
  "de X em diante" (`to` null — commit deliberado do "Aplicar" da barra)
  deriva o range de comparação com `to` EFETIVO = hoje (Brasília) — só na
  matemática do `comparisonSpec` (parâmetro `todayIso` com default
  `todayBrasiliaIso()`, injetável nos testes; `bdCtx.todayIso` vence quando
  presente); a consulta PRINCIPAL segue aberta (só `gte`). `from` no futuro
  e intervalo só-"Até" (`from` null, sem duração derivável) seguem SEM
  comparação. Vale p/ todos os chamadores (engine, card de fórmula e
  `ANTERIOR`/`VARPCT`/`VARABS` de formula-metric) sem mudança de call site.
- **Cromo dos cards** (26/07/2026, 100% client): o texto do rótulo de
  comparação ("vs. período anterior…") no Card/KPI e o selo "Nº dia útil"
  podem ser ocultados — padrão do dashboard em
  `DashboardSettings.hideComparisonLabels`/`hideBusinessDayBadges` (⋮ ▸
  Aparência do dashboard), propagado por `BoardChromeProvider`
  (`components/dashboards/board-chrome-context.tsx`, molde do
  FontScaleProvider — vale automaticamente no viewer de snapshot); override
  POR WIDGET tri-state (`ausente` herda / `true` oculta / `false` força
  exibir) em `ComparisonSettings.hideLabel` (seção Comparação do builder) e
  `AppearanceSettings.hideBusinessDayBadge` (Aparência ▸ Título e borda).
  Só EXIBIÇÃO: o badge de variação, as tooltips de gráfico com o rótulo, o
  cálculo da comparação e `WidgetData.comparison.label`/`businessDayRef`
  seguem intactos (engine/RPCs não mudam).
- **Comparação nos Cards de FÓRMULA** (21/07/2026, `lib/widgets/card.ts`):
  com `settings.comparison` ativa, o `runCardWidget` roda a MESMA
  `runCalculatedWidget` uma segunda vez com o período deslocado pelo
  `comparisonSpec` (mesmo padrão do `runComparison` do engine — operandos
  escopados rejanelam pela data da própria sub; `previous_period_bd` carrega
  feriados como o engine, com a mesma degradação) e devolve
  `WidgetData.comparison` + `card.value/cmpValue/cmpValueText/currency` p/ o
  `VariationBadge` do chart. Bases de JANELA (`window_avg`/`window_median`)
  ficam DE FORA por design (o card é um escalar único e fórmulas típicas são
  razões — intensivas; o builder as oculta via `excludeWindowBases`); modo
  `record` segue sem comparação (seção oculta no builder); `topn`/`list` já
  herdavam `__cmp` via `runWidget`. RPCs intocados; o viewer de snapshot herda
  (mesmo `runCardWidget`; feriados AO VIVO por `PASSTHROUGH_TABLES`). As
  funções `ANTERIOR`/`VARPCT`/`VARABS` seguem um mecanismo SEPARADO, limitado
  a `previous_period`/`previous_year` (formula-metric.ts).
- **Ordenação dinâmica por valor + cor por categoria** (21/07/2026, client):
  `AppearanceSettings.categorySort` ganha `by: "label" | "value"` (ausente =
  rótulo, compat) e `metric` (chave `metric_<n>`; ausente = 1ª) — aplicado
  pelo helper ÚNICO `orderCategories` (`lib/widgets/appearance.ts`, delega a
  `sortRows`) no pipeline de barra/linha E nas fatias de pizza/funil (após o
  `topWithOther`; o sheet de aparência usa o MESMO helper p/ os índices de
  `sliceColors` baterem; "Outros" fica no fim do sort por valor). Eixo
  CRONOLÓGICO (`isChronoDim` na 1ª dimensão) não oferece as opções na UI
  (chips e sheet) — o default segue cronológico; sort salvo explícito ainda é
  honrado. `colorByCategory` (barra de SÉRIE ÚNICA) colore cada barra pelo
  índice na paleta do widget (`appearance.palette`, mesmo vocabulário
  `PALETTES` da pizza) — `categoryColors` manual e formatação condicional
  vencem; OFF por padrão (gráficos existentes não repintam). Tudo
  client-side em `widget-chart.tsx` — snapshots herdam de graça.
- **Linha de meta** (`WidgetSettings.goalLine`): o engine anexa `row.__goal`
  por bucket mensal ANTES da rotulagem, via `resolveGoal` (mesmo roll-up do
  KPI meta), e `WidgetData.goalLine` leva o metadado de exibição. Modo
  `monthly` = meta cheia; `pace` = meta ÷ dias úteis do mês × N (N do
  businessDayAlign quando ativo — linha ideal no mesmo estágio de todos os
  meses; sem align, só o mês corrente é rateado, passados = cheia, futuros =
  null). Render: linha tracejada no `linha`; em barra, o container troca p/
  `ComposedChart` SÓ com a meta ativa. Falha em qualquer ponto degrada sem a
  linha. Snapshots: meta e feriados AO VIVO pelo adapter (paridade com KPI
  meta).
- **Operando de META em fórmula (`meta:<chave>`, 31/07/2026):** o valor de
  `goals.target` entra nas fórmulas AGREGADAS como operando (grupo "Metas" do
  catálogo único; rótulo `Meta: <label>` do registry `goal_metrics`, que
  virou campo OBRIGATÓRIO de `AggCatalogInput` — sítio sem o registry é erro
  de compilação). Resolução 100% engine: as chaves são coletadas da fórmula
  EXPANDIDA (`goalOperandKeys`) e ABAIXADAS para token `const` pré-resolvido
  (`lowerGoalOperands` — molde do zeroing de irmãs) nos DOIS choke points —
  `lowerCalcGoalOperands` após montar `calcResolved` no engine e o bloco
  equivalente em `runCalculatedWidget` com o período DA INVOCAÇÃO. NUNCA via
  basis (o `foldBasis` aditivo somaria a meta nos subtotais — o const
  embutido viaja na fórmula resolvida e o re-eval client-side sai certo de
  graça) e NUNCA via RPC. Escopo v1: GLOBAL, período pela regra do card modo
  meta EXTRAÍDA byte-idêntica para `goalPeriodScope` (lib/metas/resolve.ts —
  card refatorado para usá-la; cabe num mês ⇒ mensal, senão anual do ano
  inicial, "todo período" ⇒ mês corrente). Meta ausente/falha ⇒ ref mantido
  → "—" POR CHAVE (nunca 0, nunca derruba o widget). Limitações
  documentadas: pernas de comparação/businessDayAlign usam a meta da rodada
  principal (const é const); modo lista de registros re-resolve no cliente
  sem os valores ⇒ "—"; proibido em SOMASE (allowlist de
  `validateCondAggRefs`) e no contexto por-registro (`GOAL_IN_RECORD_MSG`).
  Snapshots: valor AO VIVO (goals é passthrough org-scoped); o registry do
  catálogo do viewer sai de leitura service org-scoped de `sync_config`
  (NUNCA adicionar sync_config ao PASSTHROUGH).
- **Coorte por registro casado:** "vendas por mês de criação do lead" é uma
  dimensão `match:<fonte>:<campo>` com transform de data — suportada pelo RPC
  desde a 0042 (`_widget_match_expr`, espelhada no `_snap`) e ofertada pelo
  builder. Pré-requisito é DADO (match_rules venda→lead), não código. `match:`
  NÃO serve como campo de PERÍODO (restrição proposital —
  `period-resolve.ts`).

### 4.10 Filtros → widgets deferidos e feedback de carregamento (21/07/2026)

**Filtro "Tem tarefa" (10/10/2026, 0153).** Pseudo-campo `task:<estado>`
(`pendentes`/`atrasadas`/`concluidas`/`todas`), `op = "eq"`, `value =
"<dias atrás>,<dias à frente>"` (0–180; lado vazio = sem limite). Dono ÚNICO
da representação e do predicado: `lib/tasks/task-filter.ts`
(`taskFilterWindow` — atrasada = pendente com prazo antes de hoje, dia de
Brasília; com janela, tarefa sem prazo fica de fora). Dois transportes, UM
predicado (`lib/tasks/task-filter-resolve.ts`):
- **agregado** (`runWidget`, `runCalculatedWidget`): `resolveTaskFilters` troca
  o filtro por `id in (<registros>)` antes do RPC; nenhum casa ⇒ uuid-zero
  (vazio, nunca sem filtro); mais de `MAX_TASK_FILTER_RECORDS` (20.000) ⇒ erro
  ALTO. A 0153 só deixou o ramo de FILTRO dos dois RPCs aceitar `id` — `id`
  NÃO entrou em `v_allowed_cols` (dimensão/métrica por id seguem recusadas);
- **modo lista / kanban / /registros** (PostgREST direto — uma lista de ids
  estouraria a URL do GET): embutido VAZIO `tfN:tasks!inner()` com os mesmos
  predicados (`taskEmbedSelect` + `applyTaskEmbedFilters`).
A leitura de `tasks` usa o client de quem consulta: a RLS (0091) vale, então o
vendedor só "vê" as tarefas que pode ver. Filtro rápido: entry `field = "task:"`
e valor `{kind:"tasks", status, back, ahead}` → `quickTaskFilters` (page e
widget-scope). Automação: condição `task_filter`, avaliada em memória por
`taskMatchesFilter` sobre as tarefas carregadas só quando alguma regra ativa a
usa. Snapshot: `withoutTaskFilters` remove o filtro (o dataset congelado não
guarda tarefas e o adapter é fail-closed para `tasks`). Editor único:
`components/filters/task-filter-editor.tsx`.

**Vários estados (11/10/2026).** O spec é `statuses` (subconjunto de
pendentes/atrasadas/concluídas) e o campo `task:<estado>+<estado>`; o registro
casa se tiver tarefa em QUALQUER um deles (OU), na mesma janela de dias.
`taskFilterWindows` simplifica antes de consultar (pendentes absorve
atrasadas; pendentes + concluídas = uma janela "qualquer estado"); no agregado
os ids das janelas se UNEM antes da interseção entre filtros, e no modo lista o
embutido ganha um `or(...)` com `referencedTable` (uma janela só = consulta
byte-idêntica à anterior). O legado continua lido sem migração: `task:todas` =
pendentes + concluídas, e o `status` solto do valor do filtro rápido e da
condição de automação (`taskFilterSpecFromObject`). Editor: caixas de marcar.

O dashboard tem DOIS transportes de filtro com gatilhos de recompute
diferentes:

- **URL** (`periodo/de/ate/campo`, `ff_`, `tf_`, `pf_*`): `router.replace`
  dentro do transition compartilhado (`pending-context.tsx`) → re-render RSC +
  mudança de `useSearchParams`.
- **Banco** (`__qf__` filtros rápidos do card — inclusive operação —,
  `__pw__` janela de períodos e `__ff__` valor compartilhado do "Filtro por
  campo" com `valueScope: "all"`, em `dashboard_table_cells`): server action +
  `revalidatePath` → re-render RSC **sem** mudança de URL.

Os widgets computados no RSC (hoje: listas de registros/entity lists) cobrem
os dois transportes por construção (props novas a cada render). Os widgets
**DEFERIDOS** (Tabela Livre e kanban, fetch client-side via server action —
e, desde 26/07/2026, TODOS os widgets de engine; ver abaixo) precisam de duas
garantias:

- **Escopo ÚNICO:** as actions deferidas (`runQuickTable`,
  `runKanbanWidget`) montam os filtros de visualização pela MESMA assembly da
  page — `resolveWidgetViewScope`/`loadWidgetScope`
  (`lib/widgets/widget-scope.ts`): filtros rápidos `__qf__` (com exceção do
  vendedor), `?tf_`, `?ff_` com fallback `lastFieldFilters` (ou a célula
  `__ff__` quando `valueScope: "all"`), tradução de OPERAÇÃO
  (`operation-scope.ts`) e `__pw__` nos settings efetivos. A
  cobertura do `@period` (invariante 9) usa as métricas EFETIVAS (Tabela
  Livre: colunas BI de `settings.quickTable`; kanban: a fonte do quadro).
  **Filtro rápido de período no MESMO campo do período efetivo (10/08/2026):**
  o valor persistido ASSUME o período do widget (`periodByWidget[w.id]` /
  `period` do scope = seleção do filtro rápido, preset ou datas) em vez de
  anulá-lo e virar filtros pré-sintetizados — comparação, closedWeek,
  `goalPeriodScope` e moeda passam a ancorar no período rápido; os bounds
  SUBSTITUEM filtros de data do widget no mesmo campo (semântica da barra).
  "Todo o período" (PERIOD_ALL) segue anulando; campo DIFERENTE (cruzamento)
  segue pré-sintetizado. Espelhado nos 3 pontos: page, `widget-scope` e
  viewer de snapshot. Limitação: com a barra em "todo o período"
  (`wPeriod` null) o valor rápido segue como filtro pré-sintetizado — sem
  comparação nessa combinação.
  O kanban aplica o MESMO recorte dos demais widgets (colunas continuam
  derivadas das opções do campo — filtro só reduz cards); a **Agenda ignora
  os filtros do dashboard POR DESIGN** (range próprio mês/semana). A **página
  cheia do kanban de widget** (`/kanbans/w/[widgetId]`, 26/07/2026) é um
  contexto de visualização PRÓPRIO na mesma categoria da Agenda: RSC que chama
  `runKanban` direto (sem `runKanbanWidget`/widget-scope) e IGNORA por inteiro
  os filtros/período do dashboard pai — barra de período própria
  (`?periodo/?de/?ate`, como `/kanbans/[id]`). Não é uma remontagem parcial de
  `__qf__`/`ff_` (o que a invariante 12 proíbe): o widget renderizado NO
  dashboard segue 100% no widget-scope.
- **Gatilho de re-fetch por FINGERPRINT:** a page computa
  `deferredScopeById[widgetId] = JSON.stringify({ p: período efetivo,
  f: filtros de visualização, pw: escolha __pw__, c: CONFIG do widget
  (widgetConfigFingerprint, 31/07/2026 — hash das colunas de config;
  posição/ordem FORA para mover não re-buscar o lote) })` e o widget recebe
  como prop `scopeKey`, que é a dep REAL do effect de fetch (a URL é lida em
  call-time, `window.location.search`). Como o RSC re-renderiza em TODOS os
  caminhos (navegação, `revalidatePath`, `router.refresh` do realtime), o
  fingerprint cobre também mudanças feitas por OUTRO usuário — e o `c` cobre
  a EDIÇÃO do próprio widget (sem ele, o payload deferido velho ficava na
  tela até F5: updateWidget revalidava, mas período/filtros não mudavam e o
  effect não re-buscava). Não remova o `c` ao mexer no deferimento. Não volte
  a keyar o fetch deferido em `useSearchParams` — filtro persistido no banco
  não muda a URL e o widget ficava obsoleto até F5. Mudança de DADO (sem
  mudança de filtro) chega pelo event bus (`useDataChanged` → tick), nos dois
  widgets.

**Deferimento automático dos widgets de ENGINE (26/07/2026):** a page NÃO
computa mais gráfico/KPI/card/pizza/funil/tabela agregada/calculado/
calculadora/nota — ela entrega o fingerprint (`deferredScopeById`, o mesmo
acima) + `deferredEngineIds`, e o `DashboardClient` busca TODOS em UMA action
(`runDeferredWidgets`, `app/(app)/dashboards/deferred-widget-actions.ts`) após
o mount, com stale-while-refetch (overlay "Atualizando…" por card via
`deferredPendingIds`). A action reproduz o dispatch do `computeWidget` da page
sobre os MESMOS choke points (`runWidget`/`runCardWidget`/
`runCalculatedWidget`) com escopo do widget-scope em BUNDLE
(`loadDashboardScopeBundle` + `scopeForWidget` — as consultas compartilhadas
de catálogo/prefs/períodos rodam 1× por lote; invariante 12 intacta), o
cliente RPC em duas camadas (memo por lote + cache TTL §4.1) e o limitador
compartilhado (`lib/widgets/task-limiter.ts`). Listas de registros/entity
lists seguem inline no RSC (alimentam FK labels e a janela incremental);
snapshot viewer segue computando tudo inline (link público de leitura). Env
de escape `DEFER_ENGINE_WIDGETS=0` restaura o cômputo inline na page sem
deploy. RPCs de widget INTOCADOS.

**Botão "+" de criação manual no widget de tabela (12/08/2026):** a tabela em
modo lista pode expor um "+" no canto superior direito
(`settings.showAddRecord`, opt-in na seção "Opções avançadas" do builder) que
abre o MESMO `RecordCreateSheet` de /registros e do quick-create do kanban. O
gate é ÚNICO — `manualEntryRootSource` (`lib/sources.ts`): a seleção do widget
precisa ser exatamente UMA Base raiz com `manual_entry` (multi-fonte/"todas"/
sub-fonte/base de Sync ⇒ sem botão) — e o card re-checa em runtime junto com
`canEditValues` (import da IA pode trazer a chave num widget inelegível; o
viewer público de snapshot passa `canEditValues=false`, então nunca renderiza).
Slots de render: dentro da `TableFilterBar` (prop `actions`, ao lado do botão
de filtros); com a barra oculta, no header do card; com a barra de título
oculta, no ⋮ flutuante. As opções dos dropdowns carregam sob demanda por
`listRecordCreateOptions` (lib/records/actions — lista completa, nunca
colapsada, regra 0101) com cache de módulo, e o pós-criação usa
`useDebouncedRefresh` (a lista é RSC). O servidor (`createRecord`) revalida
permissão e `manual_entry` de todo jeito — RPCs intocados. **Campos ocultáveis
do form:** cada campo opcional (núcleo + Responsável/Operação + custom; o Nome
obrigatório nunca) tem um "x" que o remove dos PRÓXIMOS registros — chrome de
UI por usuário e por BASE em localStorage
(`registros:hiddenCreateFields:<fonte>`, hook `useHiddenCreateFields` no
padrão use-col-widths: SSR determinístico + leitura pós-mount), valendo em
TODAS as superfícies do form; a lista "Campos ocultos (N)" no fim do form
reativa por toggle. Campo oculto com valor (prefill do kanban/seleção feita)
submete via `<input type="hidden">` — o quick-create não perde a coluna; ref
órfã no storage (campo excluído) é ignorada em silêncio.

**Filtros de relação por NOME (31/07/2026):** filtros de
`responsible_id`/`operation_id` (widget, `tf_`, JSON de import/export, preset)
aceitam o NOME do cadastro como valor — o ENGINE resolve nome→id em runtime
por `resolveFkFilterNames` (`lib/widgets/engine.ts`; generalização do antigo
`resolveFkCondFilters` de SOMASE): strings E arrays (`in`, por elemento),
loaders `cache()` por request (`loadResponsibleNameMap` — linha CANÔNICA vence
apelido homônimo e o id emitido é o PRINCIPAL; `loadOperationNameMap` — ativa
vence inativa), UUID legado passthrough e fast path sem NENHUMA consulta
quando não há nome não-UUID. Nome desconhecido resolve para o uuid-zero
`FK_NO_MATCH` (vazio silencioso em runtime; o validador de import barra antes
com erro amigável). A ordem é FIXA e vale em TODOS os choke points:
nome→id→grupo canônico (`expandResponsibleFilters` roda DEPOIS do resolver) —
`runWidget`, pernas por métrica (`formula-metric.ts`, resolvido UMA vez),
`expandConfigResponsibles` (record-list) e os espelhos de operação da page e
do widget-scope (view filters resolvidos ANTES de
`collectOperationFilterIds`). O snapshot viewer cobre de graça (adapter
PASSTHROUGH de responsibles/operations). Na UI, o `FilterValuePicker`
(`components/filters/filter-value-picker.tsx`) substitui o input cru:
builder/barra da tabela gravam NOME (`storeAs: "label"` — URL legível);
sub-bases, perfil de operação e automações do kanban gravam ID com rótulo
exibido (`storeAs: "value"` — os predicados dessas famílias comparam a coluna
CRUA fora do pipeline de filtros do engine; a avaliação local das automações
não expande o grupo canônico — limitação documentada). O export da IA emite
NOME (`loadExportFkNames` → `exportDashboardJson.fkNames`, canon-aware via
`fetchFkLabels`) e `cleanFilters` preserva array de `in` (nome com vírgula
sobrevive). Trade-off aceito: renomear responsável quebra filtro pelo nome
antigo (mitigado pelo agrupamento de apelidos, §4.13); `__qf__`/`ff_` seguem
por id (UI já era label-based). Ver invariante 27.

**Período personalizado é rascunho + commit** (`PeriodRangeDraft`,
`components/dashboards/period-range-inputs.tsx`, usado por `PeriodControls`,
`PeriodQuickFilter` e pela barra da página dedicada `/kanbans/[id]` —
`kanban-page-client.tsx`): escolher "Personalizado" só abre os inputs (nada navega
ou persiste — os widgets seguem no período anterior) e digitar as datas só
atualiza o rascunho. O commit — navegação/emissão + persist, UMA vez — sai
quando o intervalo está COMPLETO (auto, debounce ~500ms) ou pelo botão
"Aplicar"/Enter (intervalo ABERTO deliberado, "de X em diante"). Commit em
blur foi rejeitado: tabular de "De" para "Até" emitiria o intervalo parcial
que era o bug. Efeito colateral corrigido: abrir "Personalizado" e desistir
não apaga mais o `lastPeriod` salvo do usuário.

**Feedback de carregamento (política):**

- Navegação RSC real (barra de período, busca da tabela por URL, branches de
  snapshot): overlay global "Carregando…" + dim do grid
  (`dashboard-grid.tsx`), via transition compartilhado (`useNavPending().run`).
  Desde 07/08/2026 o overlay é **não-bloqueante** (`pointer-events-none`) — o
  board segue interativo com os dados antigos — e `run()` é EXCLUSIVO de
  navegação: **save de widget não passa mais por ele** (o `await` de uma
  action que revalida só resolve após o re-render RSC da rota inteira, o que
  congelava o board por segundos a cada filtro salvo).
- **Save otimista em background (07/08/2026) — o padrão para gravação fora de
  formulário:** o controle aplica o estado otimista ANTES do await; a action
  roda com `{ revalidate: false }` (opt-out por parâmetro, padrão
  `createWidget`; o await volta logo após o INSERT/UPDATE); o erro vira toast
  + `revert()` granular do controle; o sucesso agenda UM `router.refresh()`
  debounced — o reconciliador ÚNICO desses fluxos (o realtime NÃO cobre
  `dashboard_table_cells`/`widgets`/`entity_custom_values`/tabelas de
  remuneração). Tudo isso empacotado em `useBackgroundSave`
  (`lib/feedback/use-background-save.ts` — compõe `notifyOnError` +
  `useDebouncedRefresh`; refcount por key ⇒ `pendingKeys`/`hasPending`).
  Pending é GRANULAR por controle (spinner pequeno/`busyKey` por linha —
  snapshots-panel, access-matrix, presets), nunca por tela. Consumidores:
  filtros rápidos (`__qf__`), filtro por campo compartilhado (`__ff__`),
  janela de períodos (`__pw__`), Nota, Aparência de widget, célula por
  entidade, comp-grid e o gestor de mapeamentos (§4.19 — com fila
  COALESCEDORA por domínio: saves em sequência viram UMA chamada em lote). **Guard anti-eco (`hasPending`)**: no padrão seedKey,
  props que aterrissam com save em voo são stale (renderizaram antes do
  commit) — o reseed ADOTA a key sem aplicar (consome o eco; espelho do
  `skipNextData` do kanban) e o refresh do hook traz o definitivo; mudança de
  ESCOPO (ex.: mês/plano no comp-grid) re-semeia SEMPRE. Caso-mãe do padrão:
  célula inline de /registros (§4.10 "Edição inline sem re-render global").
  **O refresh de reconciliação SOBREVIVE ao desmonte de quem o agendou
  (04/09/2026)**: o timer vive em escopo de MÓDULO (`use-debounced-refresh`
  v1.2), disparado com o `startTransition` global e descartado só quando o
  PATHNAME muda (a troca de aba mexe na query `?tab=`, não na rota). Antes ele
  era um `useRef` por controle e o cleanup o cancelava — como a troca de aba do
  dashboard DESMONTA os widgets da aba anterior (`dashboard-client`: só os da
  aba ativa são renderizados), o filtro era gravado e a página nunca
  reconciliava. Consequência OBRIGATÓRIA para todo controle com debounce
  próprio dentro de um card: **flushar o payload pendente no desmonte**
  (`pendingRef` + effect MOUNT-ONLY que o executa), senão a gravação é
  descartada junto com o timer. O flush precisa ser idempotente e disparar só
  o que o USUÁRIO causou — em dev o StrictMode monta → desmonta → monta e roda
  esse cleanup de graça: `quick-filters-bar` só arma em `setValue`;
  `field-filter-controls`/`table-filter-bar` ignoram o payload armado pelo
  primeiro run do effect (sincronização de seed, não interação);
  `appearance-editing` compara por VALOR (`savedRef`). No branch de URL o
  `replace` do flush vai DIRETO ao router (acender o overlay de um card que já
  morreu é ruído) e a URL é lida de `window.location`, nunca de um
  `useSearchParams` capturado — a troca de aba já escreveu `?tab=` por
  `replaceState` e o snapshot velho o apagaria. Valor otimista que o servidor
  ainda não ecoou precisa de cache de MÓDULO com `baseline` (o serverKey do
  instante da escrita, descartado assim que o servidor passa dele) para o
  controle não piscar o valor antigo na remontagem — `__qf__` e `__ff__`
  compartilhado; o transporte por URL não precisa (a URL sobrevive e
  re-semeia). Seguem o padrão: `quick-filters-bar`, `field-filter-controls`,
  `table-filter-bar`, `period-range-inputs`, `appearance-editing` e o
  `calculator-widget` (que estreou o flush + cache de módulo). Um filho pode
  commitar DEPOIS do dreno do pai (o React destrói a subárvore de cima para
  baixo): `quick-filters-bar` fica re-entrante por `flushedRef` — persist
  recebido após o dreno grava na hora em vez de armar um timer órfão.
  Formulários `useActionState` cujas actions deixaram de revalidar (CRUDs de
  Bases — antes 13× `revalidatePath("/", "layout")` que travavam o form pelo
  re-render do layout raiz) disparam o refresh pós-sucesso no CLIENTE via
  `useRefreshOnActionOk` (`lib/use-debounced-refresh.ts`) — o refresh
  re-renderiza a rota atual INCLUINDO o layout (sidebar/providers atualizam)
  como transition não-urgente; rotas dinâmicas não guardam client cache
  (staleTimes dynamic = 0), então navegação subsequente sempre re-busca.
- Widgets deferidos re-buscando com dados antigos em tela: estado
  `refreshing` próprio (dim `opacity-60` + "Atualizando…" com spinner), sem
  bloquear interação (drag do kanban continua; um resultado que aterrisse
  logo após um move é reconciliado pelo `data-changed` → novo fetch). O
  overlay global pode sumir antes de o fetch deferido terminar — o estado
  local cobre esse rabo.
- **A ORIGEM do refetch decide o feedback (08/09/2026) — invariante:** um
  widget deferido re-busca por DOIS gatilhos que exigem feedback OPOSTO e
  chegavam indistinguíveis no mesmo efeito. (a) O USUÁRIO mexeu — 1ª carga,
  período, filtro, `__qf__`/`__ff__`/`__pw__`, config do widget: o
  fingerprint de escopo muda ⇒ feedback VISÍVEL, senão ele confunde o dado
  obsoleto com o recorte novo. (b) O event bus avisou que um registro mudou
  (`useDataChanged`, alimentado pelo `realtime-refresher`) ⇒ refetch
  SILENCIOSO: dados antigos em tela, **sem overlay, sem dim, sem spinner**.
  O caso-mãe é o sync do Bitrix, agendado a cada MINUTO
  (`pg-cron-tick.sql`): quem só apresentava ou analisava via TODOS os
  gráficos do dashboard piscarem sozinhos a cada rodada, o que lia como
  defeito do sistema. Choke point ÚNICO da distinção:
  `useRefetchOrigin(scopeKey)` (`lib/feedback/use-refetch-origin.ts` —
  chamado UMA vez por rodada, DENTRO do efeito; generaliza o `scopeRef`
  inline que o widget de kanban já fazia). Consumidores: lote de engine
  (`dashboard-client`), Tabela Livre, kanban de widget; a agenda já era
  silenciosa e só ganhou o mesmo coalescing. Três consequências
  OBRIGATÓRIAS para consumidor novo: (1) o disparo de FUNDO espera
  `BUS_REFETCH_DELAY_MS` (o do usuário mantém o atraso curto) — como
  ninguém está esperando por ele, o atraso só coalesce a rajada de uma
  rodada de sync; (2) payload de fundo IDÊNTICO ao que está em tela não
  chama `setState` (ref com o último JSON aplicado) — o caso comum é o sync
  ter mexido em registros fora do recorte, e re-renderizar todo gráfico à
  toa é o custo que se quer evitar; (3) uma rodada VISÍVEL cancelada por um
  tick do bus segue visível (`visibleRef`), senão o overlay do usuário fica
  aceso para sempre — a rodada de fundo que a substituiu não o apagaria.
  Pinado por `lib/feedback/use-refetch-origin.test.ts` +
  `components/kanban/kanban-widget.test.tsx` +
  `components/dashboards/quick-table/quick-table-widget.test.tsx`.
- Silenciosos POR DECISÃO: `realtime-refresher` (dado de fundo, mesmo
  recorte — overlay a cada rajada de sync seria ruído; o `router.refresh()`
  que ele agenda é reconciliação RSC e não pisca por si: as chaves do grid
  são estáveis e as animações do Recharts já são `isAnimationActive={false}`),
  todo refetch de widget vindo do event bus (bullet acima) e reconciliações
  cosméticas (aparência, células da Tabela Livre).
- Respostas obsoletas: fetches concorrentes usam flag `cancelled` no cleanup
  (quick-table/kanban) ou contador de geração (agenda, pager server-side do
  modo lista) — só a ÚLTIMA resposta aterrissa.
- **Falha de gravação fora de formulário → toast de ERRO (29/07/2026):**
  ações sem form por perto (drag/resize do grid, aparência, colunas da Tabela
  Livre, expressão da calculadora, excluir widget, Desfazer, toggles dos
  managers de Operações/Responsáveis/Metas/Moedas, pin da sidebar) passam por
  `notifyOnError(promise, contexto)` (`lib/feedback/notify.ts`), que toasta
  `ok:false` (com a `message` da action) e rejeição de rede — **sucesso segue
  silencioso** (esta política). O `<Toaster />` (sonner,
  `components/ui/sonner.tsx`, tema via classe `.dark` do `<html>`) monta SÓ no
  layout autenticado — o viewer `/s/` e o login ficam sem toasts. Feedback
  INLINE (`useActionState` + `state.message`) segue sendo o padrão DENTRO de
  formulários — não o troque por toast. Exceção única de toast de SUCESSO:
  enviar board à Lixeira (reversível por design, sem confirmação) toasta com
  ação "Desfazer" (`board-card-menu.tsx`). Ações destrutivas irreversíveis
  confirmam com `ConfirmDialog` (`components/ui/confirm-dialog.tsx`, casca do
  AlertDialog) — nunca `window.confirm`.

Snapshot (`app/s/[token]`): nada disso se aplica — quick filters do visitante
vão à URL (`qf_*`), kanban/Tabela Livre chegam PRECOMPUTADOS pelo RSC público
(`snapshot-mode`) e `deferredScopeById` nem é passado (o fetch é pulado por
`readOnly`).

### 4.11 Importar dashboard via JSON gerado por IA (22/07/2026)

> **REGRA (23/07/2026): nunca use `.insert(...).select(...)` em
> `dashboards`.** A policy de SELECT (`auth_board_visible`, 0088) é uma
> função STABLE que consulta a própria tabela — no RETURNING de um INSERT
> ela roda no snapshot de antes do comando, não vê a linha nova e o insert
> inteiro falha com 42501, mesmo para o dono. Padrão correto (duplicateBoard/
> createBoard/applyPresetDefinition): **id gerado no app
> (`crypto.randomUUID()`) + insert SEM RETURNING**.

Terceiro modo de criação na Home (botão "Importar" ao lado do "Criar",
`components/dashboards/import-dashboard-sheet.tsx`): o usuário copia um prompt
de instruções, uma IA externa devolve um JSON e a importação materializa o
dashboard completo. Peças:

- **Contrato/validação**: `lib/import/dashboard/{types,validate}.ts` —
  validador PURO (erros em pt-BR, pensados para serem devolvidos à IA). Reusa
  os módulos ÚNICOS de fórmula (`tokenizeFormulaText` +
  `validateFormulaForContext` + `findFormulaCycle` sobre
  `perRecordCalcOperands`/`buildAggOperandCatalog`) — uma fórmula aceita no
  import é exatamente a que os editores aceitariam. `formula_text` é a forma
  primária (tokens por compat).
- **Aplicação**: `importDashboardJson` (`app/(app)/dashboards/actions.ts`)
  materializa um `PresetDashboard` e chama o MESMO `applyPresetDefinition`
  dos presets (com `includeSupportFields:false` — não cria
  forecast/potencial/desconto). Identidade no namespace **`import:<chave>`**
  (nunca colide com os presets de fábrica): reimportar a mesma chave ATUALIZA
  (widgets manuais preservados; GC só no prefixo do próprio import). Gates
  granulares: `create_dashboards` sempre; `manage_field_definitions` p/
  fields/correspondences; admin p/ subSources — mesmos das actions de
  cadastro.
- **Prompt**: `buildImportPrompt` (`app/(app)/dashboards/import-prompt-actions.ts`)
  aceita VÁRIAS Bases (checklist no sheet; 23/07/2026) e monta espec
  (`lib/import/dashboard/instructions.ts`) + modelo POR BASE + campos
  unificados + Conexões (`match_rules` habilitadas dos pares tocados) +
  amostra de ~20 registros POR BASE com COBERTURA de colunas
  (`lib/import/dashboard/sample.ts`, guloso + busca complementar por coluna
  descoberta). O envelope do JSON aceita `bases: []` (ou `base` singular). A
  variante "completo" anexa `docs/manual-de-construcao-de-dashboards.md` lido
  do disco — `outputFileTracingIncludes` no `next.config.ts` garante o
  arquivo no bundle da Vercel. **A espec é DERIVADA do código (25/07/2026)**:
  os enums do SPEC são interpolados das constantes de runtime (as mesmas que o
  validador já usava) e as chaves de `WidgetSettings`/`AppearanceSettings`
  (+ `.table`)/`DashboardSettings` são renderizadas dos dicionários exaustivos
  de `lib/import/dashboard/settings-docs.ts` (chave nova sem entrada = erro de
  typecheck; `null` = fora do escopo da IA). Guarda textual + validação do
  exemplo do SPEC pelo validador real em
  `lib/import/dashboard/instructions.test.ts`. Ver invariante no AGENTS.md.

#### 4.11.1 Geração DIRETA por IA via API (23/07/2026)

Elimina o "hop" manual de copiar/colar: o servidor chama a IA por API entre
"montar prompt" e "validar/aplicar", reusando tudo do §4.11. Peças:

- **Provedores**: `lib/ai/*` — adaptadores por `fetch` nativo (sem SDK), um por
  provedor (`gemini.ts`/`claude.ts`/`openai.ts`) atrás de um contrato único
  (`AiTextClient.generateText`, `types.ts`); `index.ts` é a fábrica
  (`getAiClient`). Migrar de provedor = novo arquivo + case + entrada em
  `models.ts`. Gemini autentica por header `x-goog-api-key` (nunca `?key=`);
  Claude sem `temperature` (removida em Opus 4.7+).
- **Config por org**: tabela `ai_provider_config` (0096) — provedor/modelo +
  chave CIFRADA (AES-GCM, `secretbox.ts`). `lib/ai/config.ts` (server-only)
  expõe `loadOrgAiConfigPublic` (provider/model/hasKey — nunca o ciphertext) e
  `loadOrgAiConfig` (chave decifrada, SÓ na action de geração). Cadastro admin
  em Configurações → Integrações (`ai-actions.ts` + `AiProviderForm`).
- **Action**: `generateDashboardWithAi` (`app/(app)/dashboards/ai-generate-actions.ts`)
  — gate `create_dashboards`, monta o system com `buildImportPrompt` (mesmo
  modelo+amostras do manual), roda um **laço de AUTOCORREÇÃO** (máx 3): chama a
  IA → `validateDashboardImport` → se falhar, anexa os erros pt-BR como turno de
  correção e repete. Ao validar, aplica reusando `importDashboardJson` (gates +
  GC + persistência intactos) e o cliente navega ao dashboard (auto-import); se
  esgotar sem JSON válido, devolve os erros + o último rascunho para conserto
  manual no campo de JSON. O contexto de validação saiu para
  `lib/import/dashboard/context.ts` (`loadImportContext`), compartilhado com
  `importDashboardJson`. O par de RPCs de widget NÃO é tocado.

#### 4.11.2 Export de estrutura + CONVERSA de IA (Criar novo / a partir de / Editar) — 23/07/2026

Fecha o ciclo do §4.11.1: dashboards existentes viram JSON (export) e a IA os
lê/edita em conversa multi-turno. Sem migração de banco. Peças:

- **Exportador** (`lib/import/dashboard/export.ts`, puro): dashboard+widgets →
  JSON `dashboard-import` que passa LIMPO no validador (settings de dashboard/
  widget são passthrough lá — o export emite quase verbatim, removendo
  `preset`/`presetKey`/`connectors`/`kanban`). Identidade determinística:
  `importChaveForDashboard` (sufixo do `preset.key` se `import:`; senão
  `board_<8hex do id>`; preset de FÁBRICA não reusa chave) e `assignWidgetKeys`
  (sufixo do presetKey sob a chave, senão `w_<8hex>`; dedupe `_2`) — o MESMO
  mapa serve export e adoção, então keys do JSON casam 1:1 com widgets reais.
  `bases` = raízes referenciadas (sub→`parentKey`) ∪ `periodBar.fieldBySource`
  ∪ `sourceScope`; widget "todas as fontes" sem sourceScope ⇒ todas as raízes.
  Métrica calc ad-hoc exporta `formula` em TOKENS (caminho B do validador);
  `custom:`+calc degrada a field/agg/label (única perda conhecida). UI:
  `exportDashboardStructure` (`export-structure-actions.ts`) + item
  "Exportar JSON" no ⋮ do card (download; `issues` = erros de round-trip como
  aviso).
- **Identidade FORÇADA no servidor** (`lib/import/dashboard/rewrite.ts`,
  `normalizeImportRaw`): a `chave` do JSON da IA é SEMPRE sobrescrita pela
  canônica ANTES da validação (o validador então deriva todos os presetKeys
  dela). Nunca confie a chave à IA — uma chave copiada da referência
  sobrescreveria o board de ORIGEM no modo "a partir de". No modo Editar
  também injeta `visible_to_roles`/`settings.tabs` atuais quando o JSON os
  omite (ausência seria destrutiva: des-compartilhar / apagar o `tab` dos
  widgets retornados).
- **Modo Editar** (`applyDashboardEditJson`, `actions.ts`): gate dono/admin →
  normaliza → valida → gates por seção (`importSectionGateError`) →
  `captureDashboardSnapshot` (Desfazer) → ADOÇÃO (carimba `settings.presetKey`
  canônico nos widgets divergentes, via `assignWidgetKeys`) →
  `applyPresetDefinition` com **`opts.targetDashboardId`** (carrega SÓ essa
  linha — sem busca por identidade/adoção por nome, sem INSERT) e **SEM GC**
  (decisão de produto: a IA nunca exclui widget; omitido permanece ⇒ a
  resposta pode ser PARCIAL, só widgets alterados/novos). `fontScale` virou
  chave GERIDA do UPDATE (presets de fábrica não a definem — zero mudança).
  `connectors`/`sourceScope` ficam fora do alcance da IA (preservados).
  **Merge por widget (24/07/2026):** a resposta pode ser PARCIAL também DENTRO
  do widget — `applyDashboardEditJson` exporta o board e passa `baseWidgets` a
  `normalizeImportRaw`, que faz deep-merge do widget da IA (casado por `key`)
  sobre o do estado exportado: a IA manda a `key` + só os campos que mudam
  (`settings` mescla por chave; arrays substituem; `null` limpa) e o resto é
  preservado no SERVIDOR, sem re-emitir o widget inteiro (antes, campo omitido
  de um widget INCLUÍDO era apagado). Widget de key NOVA passa intacto; widget
  do estado não referenciado NÃO é adicionado (o sem-GC preserva a linha).
  **Cópia por referência — `copy_of` (24/07/2026):** widget da IA de key NOVA
  com `"copy_of": "<key existente>"` usa o widget de origem como BASE do mesmo
  deep-merge (a IA manda só o delta da cópia — "igual ao X mudando Y" sem ecoar
  a definição inteira). Resolvido e REMOVIDO em `normalizeImportRaw` ANTES da
  validação (o validador/export nunca veem o marcador). Sem `grid_position` no
  delta, a cópia empilha ABAIXO do fundo da aba dela (herdar a posição da
  origem sobreporia os dois; o auto-empilhamento do validador começa em y=0 e
  colidiria com widgets reais). `copy_of` em key JÁ existente é ignorado (merge
  normal); origem desconhecida = só remove o marcador (o laço de correção
  reporta os campos faltantes).
- **Modo Criar a partir de** (`applyFromReference`, `ai-generate-actions.ts`,
  24/07/2026): cópia FIEL da referência via `duplicateBoard` (clone por banco —
  widgets/células/placements com ids novos, sem `preset`/`presetKey`; a IA não
  reproduz nada) + o DELTA da IA aplicado como Edição na cópia
  (`applyDashboardEditJson`, reusa o merge + SEM GC). A IA responde só com o
  ADITIVO (widgets/abas NOVOS — `FROM_RULES`); mudar/remover um widget copiado é
  turno de Editar seguinte. Duplica só no APPLY (nunca em turno não aplicado ⇒
  sem cópias órfãs) e o cliente troca a sessão para Editar pelo `id` retornado.
  Substitui o antigo `importDashboardJson` do modo from (que recriava tudo do
  zero e dependia de a IA reproduzir a referência verbatim). O modo `new` segue
  em `importDashboardJson`.
  **Mescla multi-referência (30/07/2026):** além da base, o usuário pode marcar
  até `MAX_EXTRA_REFS` (4) referências ADICIONAIS
  (`GenerateDashboardInput.extraReferenceIds`). Elas existem SÓ na GERAÇÃO:
  cada extra é exportada e fundida por `fuseExtraReferences`
  (`lib/import/dashboard/multi-ref.ts`) — keys de widget prefixadas `rN_`
  (N = índice da referência; dedup contra as keys da base, convenção `_2` do
  `assignWidgetKeys`), `settings.tab` REMOVIDA (aba de outro board), união das
  bases (o `buildImportPrompt` cobre o catálogo de todas) e uma section de
  prompt `REFERÊNCIA ADICIONAL N — "<nome>" (JSON)` por extra (só `widgets`,
  sem envelope). O rewrite recebe os specs prefixados em
  `NormalizeImportRawOpts.refWidgets` — origem de `copy_of` APENAS: fora do
  merge por key e fora do `bottomByTab` (posições/abas de outro board
  poluiriam o empilhamento); em colisão de key, a base vence. Cópia de origem
  ref sem aba própria empilha no fundo da PRIMEIRA aba do JSON (com extras o
  from passa a injetar `currentTabs` — é onde o validador coloca widget sem
  aba). Como o `copy_of` é resolvido ANTES do apply (o `pendingJson` já sai
  resolvido), `applyFromReference`/`duplicateBoard` seguem single-id e
  INTOCADOS — keys `rN_` nunca chegam ao validador em operação normal.
  Fiscalizado por `multi-ref.test.ts` + bloco refWidgets em `rewrite.test.ts`.
- **Conversa** (`ai-generate-actions.ts` v2): STATELESS por turno — o servidor
  re-exporta o estado FRESCO para o system a cada turno e recebe só os textos
  de usuário anteriores (cap 10); nada de JSON de assistant acumulado. A ÚNICA
  saída de assistant reinjetada (24/07/2026) é a PRÉVIA PENDENTE não aplicada
  (`input.pendingJson` — painel: `row.pending.json`; sheet: estado local), que
  entra como seção própria do system com a semântica "a resposta deste turno
  SUBSTITUI a prévia inteira" — sem ela, "ajusta o card que você propôs" falha
  com auto-aplicar OFF (o estado re-exportado do banco não a contém). Nos modos
  from/edit o laço de geração normaliza com `baseWidgets` (24/07/2026: também
  no from — a validação do turno ganha a MESMA semântica de merge/`copy_of` do
  apply, que no from mescla sobre a cópia via `applyDashboardEditJson`). Após o
  1º apply em new/from o CLIENTE troca a sessão para `edit` +
  `targetDashboardId`. Toggle "Aplicar automaticamente": OFF ⇒ o turno devolve
  `pendingJson`+resumo e `applyGeneratedDashboard` aplica depois
  (re-valida/re-gates/re-deriva tudo — nada confiado do cliente). Truncamento
  é erro TIPADO (`AiTruncatedError`, detectado nos 3 adapters; Gemini subiu a
  32k tokens) e aborta o turno com mensagem acionável. Desfazer =
  `restoreDashboardSnapshot` com o snapshot devolvido pelo turno.
- **Consequência documentada**: editar por IA um dashboard de PRESET DE
  FÁBRICA re-identifica o board como `import:` — ele deixa de ser atualizado
  por "Gerar presets" (que recriará o de fábrica à parte). O picker avisa.

#### 4.11.2b IA EXTERNA: copiar prompt → colar JSON, nos dois lugares (17/09/2026)

Até aqui o domínio de dashboards era o ÚNICO fora do padrão que o resto do
sistema segue (operações, mapeamentos, tarefas, kanban, registros, Base
manual): `preview<X>Core(raw)` + `build<X>PromptCore()` + prévia server-side,
três entradas para um contrato. O painel dentro do dashboard não tinha
copiar-prompt nem colar-JSON, e na Home o bloco existia preso ao modo "Criar
novo", com o JSON colado indo direto para `importDashboardJson` — que só sabe
CRIAR e escreve sem ninguém revisar.

O que faltava não era UI: era que **o prompt não conhecia o board**.
`buildImportPrompt` monta o modelo das Bases e mais nada; quem acrescenta
`ESTADO ATUAL`, referências e regras do modo era código inline dentro de
`generateDashboardCore`. Por isso três blocos foram EXTRAÍDOS de lá, sem
mudança de comportamento:

- `resolveDashboardModeContext` — bases, estado exportado, chave canônica,
  regras, `baseWidgets` (a base do merge por widget);
- `buildDashboardSystemPrompt` — o system inteiro;
- `checkDashboardJson` — normalizar + validar + resumir (novo × atualiza).

Este último mora em `lib/import/dashboard/check.ts`, não no núcleo: o núcleo é
`server-only` e não pode ser importado por um teste (mesma razão que separa
`lib/ai/operacao/scopes.ts` de `handlers.ts`). E ele merecia um: é o
`normalizeImportRaw` dentro dele que **reescreve a identidade no servidor** —
sem isso, um JSON colado trazendo a `chave` de outro board sobrescreveria o
board de ORIGEM. O teste pina exatamente essa sobrescrita.

Em cima dos três, `buildDashboardPromptCore` e `previewDashboardJsonCore`.
Nenhum dos dois exige IA configurada: o fluxo manual existe justamente para a
organização sem provedor.

**No painel**, a colagem grava `pending` na linha da sessão — e com isso o
"Aplicar" existente serve às DUAS origens sem mudar uma linha, porque ele já
lia o JSON do BANCO. A colagem herda daí o Desfazer, o Descartar e a
sobrevivência a um F5. Ela nunca respeita "aplicar automaticamente": quem cola
de fora precisa ver o que vai entrar.

**Na Home**, o bloco vale nos três modos e a colagem alimenta a MESMA caixa de
prévia do turno ao vivo (client-state, como sempre foi ali). "Importar
dashboard" virou "Conferir JSON", que é o que o botão faz.

#### 4.11.3 Painel "Editar com IA" dentro do dashboard — sessão persistida (24/07/2026)

A conversa do §4.11.2 também abre DENTRO de um dashboard, sempre em modo
EDITAR (alvo = o próprio board), com a sessão persistida em banco
(`dashboard_ai_sessions`, 0098 — uma linha por usuário×board). Peças:

- **UI** (`components/dashboards/ai-edit-panel.tsx`): botão "Editar com IA" na
  toolbar do board (page passa `canAiEdit` = dono/admin + `create_dashboards`,
  e a config pública do provedor pela org do BOARD). O TÍTULO do painel aberto
  é o MODELO configurado com a 1ª letra maiúscula (ex.: "Gemini-2.5-flash";
  subtítulo mostra o rótulo do provedor; fallback "Editar com IA" sem config —
  botões de gatilho/chip seguem "Editar com IA"/"IA"). O painel é uma div FIXA
  à direita, **não-modal** (sem overlay/portal — o dashboard atrás segue
  interativo; `z-40`, abaixo dos Sheets `z-50`) e **recolhível** para um chip
  flutuante (dá para testar o dashboard com um turno em voo e voltar). O log de
  chat é o `AiChatLog` (`ai-chat-log.tsx`), extraído do sheet da Home e usado
  pelos dois. Estado do painel (aberto/recolhido) é React puro — sobrevive a
  `router.refresh()`, e F5 recarrega o CONTEÚDO do banco (reabrir é 1 clique;
  sem auto-abrir por design).
- **Actions** (`app/(app)/dashboards/ai-session-actions.ts`): o SERVIDOR é a
  fonte de verdade dos turnos — o turno carrega os turnos do banco, chama o
  MESMO núcleo de geração da Home (mode "edit"; cap de 10 turnos ao modelo
  inalterado) e persiste chat + prévia + snapshot num upsert único; o
  cliente envia só a mensagem nova e SUBSTITUI o estado pelo canônico devolvido
  (chat/pendingSummary/hasUndo — sem merge local). Desde 26/07/2026 o corpo
  do gate/linha da sessão/turno vive em `lib/ai/edit-session.ts`
  (`gateAiEdit`/`loadRow`/`saveRow`/`runAiEditTurnCore`) e o da geração em
  `lib/ai/generate-dashboard.ts` (`generateDashboardCore`) — as actions
  (`runAiEditTurn`, `generateDashboardWithAi`, …) são wrappers finos; NÃO
  recrie gate/persistência fora desses módulos. A prévia pendente
  (auto-aplicar OFF) fica no banco: `applyAiEditPending` lê o JSON de lá (nada
  bruto viaja do cliente) e ela sobrevive a F5. Gate em TODA action (antes de
  qualquer leitura): `create_dashboards` + dono/admin do board (espelho da
  geração; RLS own-row + org como muralha — ver banco §3.3). Caps de
  armazenamento: 30 turnos / 100 entradas de chat.
- **Raciocínio ao vivo (26/07/2026)**: o TURNO do painel entra pela rota de
  streaming `POST /api/dashboards/<id>/ai-turn` (server action não faz
  streaming), que roda o MESMO `runAiEditTurnCore` e devolve NDJSON — linhas
  `{type:"thought"}` com o raciocínio do modelo e uma linha final
  `{type:"state"}` com o `AiEditSessionState` canônico (inclusive erros de
  gate; anti-CSRF: cookies SameSite=Lax + checagem de `origin`). O raciocínio
  é EFÊMERO (só exibido durante a geração — `busyDetail` do `AiChatLog`; nunca
  persistido na sessão). Contrato nos adaptadores: `AiGenerateInput.onThought`
  (best-effort) — implementado no Gemini via `thinkingConfig.includeThoughts`
  (resumos de pensamento; os modelos atuais já pensam por padrão, então NÃO há
  custo extra de tokens). Regra de custo:
  NUNCA habilitar thinking num modelo em que ele vem desligado (Claude Opus
  4.8/Haiku, gpt-4.1…) — Claude/OpenAI seguem sem raciocínio exibido. Demais
  actions (aplicar/desfazer/recomeçar/carregar) seguem server actions.

  **O adaptador do Gemini TRANSMITE SEMPRE (10/09/2026).** Até aqui o
  `onThought` escolhia o ENDPOINT: quem exibia raciocínio ia para
  `:streamGenerateContent?alt=sse`, todo o resto para `:generateContent`. Isso
  produziu um sintoma que parecia bug de código novo e não era: o "Salvar e
  analisar" da Tree devolvia 503 ("This model is currently experiencing high
  demand") enquanto o painel do dashboard funcionava — alternando as duas telas
  no mesmo minuto, com a mesma org, a mesma chave e o mesmo modelo. Sobrecarga
  aleatória não escolhe sempre a mesma tela. `:generateContent` obriga o
  servidor a produzir a resposta INTEIRA antes de responder e tem admissão mais
  apertada sob carga (a orientação do próprio Google para 503 é usar
  streaming), então a assimetria era entre os dois caminhos, não entre as duas
  telas — e alcançava todas as superfícies não-streaming: Tree, tarefas,
  campos, registros, kanban, remuneração, de-para. O ramo não-streaming SAIU:
  como o contrato do `AiTextClient` é "devolva uma string no fim", transmitir e
  acumular dá o mesmo resultado para quem não quer o raciocínio, sem um segundo
  caminho para divergir do primeiro. **`includeThoughts` não acompanhou** —
  transmitir não liga raciocínio nenhum, pedir os resumos é outra decisão, e é
  ela que a regra de custo acima governa.

  **Falha de transporte agora REPETE, e só a que faz sentido repetir
  (10/09/2026).** As três tentativas dos laços (`runJsonGenerationLoop` e o
  próprio de `generateDashboardCore`) sempre foram para resposta que não passa
  no VALIDADOR: qualquer erro de transporte caía no `catch` e retornava na
  hora, então um único 503 matava o turno. A retentativa vive em
  `fetchProvider` (`lib/ai/util.ts`), que é por onde passam os três
  adaptadores e, por eles, todas as superfícies — repetir por adaptador seria
  a régua paralela da invariante 25. A LINHA: 408/429/5xx e queda de rede
  repetem (`AI_HTTP_ATTEMPTS = 3`, backoff exponencial com jitter, honrando
  `Retry-After` com teto); 4xx de contrato (400 payload, 401/403 chave) falha
  na PRIMEIRA com a mensagem de sempre, porque repetir não muda nada e só
  atrasa o erro que a pessoa precisa ler; e abort/timeout nunca repete — o
  `AbortSignal` do chamador é o teto real do turno. Repetir um POST de geração
  é seguro: pedido recusado não gerou token nem cobrou nada. No SSE a
  repetição acontece ANTES do primeiro evento — stream já começado nunca
  reinicia, senão o painel veria raciocínio duplicado. O corpo de erro cru do
  provedor deixou de ir para a tela: `overloadMessage` vira uma frase e
  aproveita o `error.message` de dentro do JSON.

  **E, esgotado o transporte, o Gemini REBAIXA de modelo (17/09/2026).**
  Repetir três vezes no mesmo modelo não resolve sobrecarga: ela é DO MODELO,
  e o degrau anterior costuma responder no mesmo minuto. A escada é
  `GEMINI_MODEL_LADDER` (`lib/ai/models.ts`) e é CRONOLÓGICA — "a próxima
  inferior por ordem de lançamento", o que significa que um degrau pode ser
  mais capaz que o anterior (`gemini-3.5-flash-lite` saiu depois de
  `gemini-3.5-flash`); reordenar por preço ou tamanho mudaria em silêncio o
  que o rebaixamento faz. A política vive em `lib/ai/model-fallback.ts`,
  pendurada no `case "gemini"` do `getAiClient`: dono ÚNICO, nunca por
  adaptador nem por superfície (mesma razão do `fetchProvider`), e as duas
  call sites herdam sem saber. Teto `GEMINI_MODEL_ATTEMPTS = 3` modelos.

  A LINHA de quando descer é o que o erro TIPADO destravou: só
  `AiOverloadError` — a sobrecarga esgotada — COMEÇA a descida. 404 no modelo
  CONFIGURADO não desce, porque é nome errado ou org sem acesso e a pessoa
  precisa ler isso para arrumar o campo; 401/403/400, `AiTruncatedError`,
  bloqueio de segurança, timeout e queda de rede propagam intactos (modelo
  menor não conserta prompt grande, e chave errada vale para a conta inteira).
  Num CANDIDATO, só `AiHttpError` continua descendo — é o "esta org não tem
  acesso a esse degrau", e aquele degrau não foi escolha de ninguém. O erro
  que sobra é o overload ORIGINAL com os modelos tentados anexados, e a frase
  continua começando com "Gemini": é por `startsWith(providerLabel)` que o
  `json-loop` decide repetir ou não o nome do provedor — e o
  `generateDashboardCore` passou a usar o MESMO helper, em vez de prefixar
  sempre (mostrava "Falha ao chamar a IA (gemini): Gemini está…").

  Modelo FORA da escada NÃO rebaixa. Ele é texto livre
  (`ai_provider_config.model` não tem check) e o casamento é por normalização
  (`models/`, caixa) + o MAIOR prefixo com fronteira `-`, então uma variante
  datada casa o degrau dela e tenta primeiro o estável do próprio degrau. Já
  um nome que a escada não conhece é, quase sempre, um modelo lançado DEPOIS
  dela — a lista envelhece sozinha —, e cair no topo promoveria em silêncio
  para um modelo que ninguém escolheu, com outro preço. Sem casamento o
  comportamento é idêntico ao anterior, e a tela de Integrações diz isso.

  O aviso de que trocou de degrau tem canal PRÓPRIO: `onNotice` →
  `{"type":"notice"}` no NDJSON → `busyNotice` do `AiChatLog`, exibido SEM o
  rótulo "Raciocínio:" — passar pelo `onThought` teria sido mais barato e
  atribuiria ao MODELO uma decisão da infraestrutura, além de ligar
  `includeThoughts` onde ele vem desligado (a regra de custo acima). Chegam
  nele os painéis com cano: Editar com IA, dock da Tree, Base manual e o
  formulário do Workflow; as superfícies de Server Action ficam com o log do
  servidor e a mensagem final. E a escada divide o
  `AbortSignal.timeout(120_000)` do chamador com as tentativas de VALIDAÇÃO —
  daí o corte próprio de 60 s, mais as travas de `signal.aborted` e de
  já-emitiu (nada rebaixa depois que o stream falou com a tela).
- **Desfazer/Recomeçar**: o snapshot pré-turno do último apply
  (`EditDashboardState.snapshot`) é persistido em `undo_snapshot` —
  `undoAiEditSession` restaura via `restoreDashboardSnapshot` e limpa (sempre a
  ÚLTIMA edição inteira da IA; edições manuais posteriores também voltam — o
  tooltip avisa). "Recomeçar" zera turns/chat/pending mas PRESERVA o undo (a
  última edição continua no board; apagar o snapshot deixaria o usuário sem
  como desfazê-la). Independente do Desfazer/Refazer in-memory do board
  (`history-context.tsx`), como já era no sheet da Home.
- **Limitações aceitas (v1)**: duas abas do mesmo usuário no mesmo board fazem
  last-write-wins na linha da sessão; se o upsert da sessão falhar logo após um
  apply ok, a edição fica no board sem snapshot salvo (janela rara). O fluxo da
  Home (`ImportDashboardSheet`) segue 100% client-state, inalterado.
- `app/(app)/dashboards/[id]/page.tsx` exporta `maxDuration = 300` (as actions
  do painel rodam sob o segment config DESTA rota — espelho da Home).

**Kanban e Agenda ao alcance da IA (07/09/2026).** Até aqui
`WidgetSettings.kanban`/`.agenda` estavam marcados `null` em
`settings-docs.ts` ("fora do escopo da IA") e o SPEC nunca citava as duas
palavras. Como `visual_type: "kanban"` sempre esteve no enum de tipos válidos,
o efeito prático era o pior dos dois mundos: a IA criava o widget e o quadro
nascia VAZIO. Pior ainda, `settings` era **passthrough** no validador e o
`applyPresetDefinition` gravava o objeto cru — um JSON com
`allocationFieldKey` escrevia no campo-espelho do quadro de ORIGEM
(invariante 24) sem nenhuma barreira. Três mudanças, na mesma entrega:

- **SPEC**: `WIDGET_SETTINGS_DOC.kanban`/`.agenda` passam a ser blocos de
  pseudo-JSON DERIVADOS dos mapas de rótulo (`KANBAN_MODE_LABELS`,
  `KANBAN_DATE_BUCKET_LABELS`, `KANBAN_AGG_LABELS`,
  `KANBAN_METRIC_KIND_LABELS`, `AGENDA_VIEW_LABELS` — todos
  `satisfies Record<União, string>` em `lib/kanban/types.ts` e
  `lib/agenda/types.ts`, que também são a fonte dos selects da UI) e dos tetos
  reais (`KANBAN_MAX_COLUMNS`, `KANBAN_MAX_BADGES`, `KANBAN_MAX_EXTRA_FIELDS`,
  `DEFAULT_CUSTOM_COLUMNS`, `DEFAULT_TASK_PHASES`). Variante nova sem entrada
  quebra o `typecheck`; rótulo que não chega ao texto reprova em
  `instructions.test.ts`.
- **Saneamento** (`lib/import/dashboard/kanban-settings.ts`, régua ÚNICA):
  `sanitizeKanbanSettings`/`sanitizeAgendaSettings` são PUROS e recebem as
  dependências por injeção (`checkRef` é uma closure do validador), o que os
  deixa testáveis sem banco e reusáveis por qualquer assistente futuro do
  quadro. Fazem STRIP dos vínculos locais (`KANBAN_LOCAL_KEYS =
  allocationFieldKey/taskBoardId`), conferem enums contra os mapas, refs pelo
  `checkRef`, keys de Base (métrica `linked` só aceita Base RAIZ — sub-base
  compartilha o `record_type` da pai e nunca casa) e os tetos. Doutrina:
  chave inválida vira **aviso + descarte**, nunca erro duro — um widget bom
  não se perde por um enum errado.
- **Vínculos locais**: o export os remove (mesma razão de `pages`), o
  validador os descarta e o `applyPresetDefinition` os PRESERVA do settings
  existente no update in-place, só quando o widget CONTINUA kanban. Sem essa
  preservação, o strip do export faria uma edição por IA desligar a
  alocação-como-campo em silêncio.

Coerência extra: em widget kanban/agenda, `widgets.sources` é ALINHADO com a
Base da config (com aviso quando diverge) — é de `sources` que a page resolve
o período do quadro, e é o que o widget-builder grava. Na mesma entrega, o
`clean` do builder passou a re-emitir `writeBack` e `tasks`: como ele
RECONSTRÓI `settings.kanban` inteiro e essas duas chaves são editadas fora
dele (popover de colunas → `saveWidgetSettings`), salvar o widget pelo builder
desligava o write-back em silêncio.

#### 4.11.4 Orquestração por tópicos e os nós da Tree pela IA (02/10/2026)

**O caso que abriu a entrega.** "Desmarque Realizado em todas as Linhas do
cartão dos widgets de Tree" voltou com "8 widget(s) atualizado(s)" e nada
mudou. Três falhas em fila: (1) as linhas do cartão moram em
`tree_nodes.payload.rows` de CADA nó (lib/tree/payload.ts) e a IA só lia e
escrevia `widgets.settings`; (2) `settings.tree` estava `null` no dicionário
(justificativa anterior ao mapa livre) e o validador o tratava como
passthrough — a chave inventada `settings.tree.rows` foi gravada em silêncio;
(3) `applyPresetDefinition` contava todo UPDATE como "atualizado".

**Correção (contrato `dashboard-import`).**
- Seção **`mapas`** (`lib/import/dashboard/tree-maps.ts`, puro): o ESTADO
  ATUAL leva os nós dos mapas usados pelos widgets Tree em modo livre, no
  vocabulário do `PresetMapNode` (key/parentKey/kind/label/payload; key =
  `preset_key` ou `n_<8 hex>`; ids nunca no JSON). A IA manda delta por nó,
  como nos widgets (`normalizeImportRaw` → `mergeMapDeltas`); `payload.rows`
  mescla POR `kind`. Validação pelo MESMO `parseNodePayload` do editor; apply
  SÓ pelos choke points de `tree-actions.ts` (`updateTreeNode`/
  `updateTreeNote`/`createTreeNode`/`createTreeNote`/`setTreeNodeParent`) em
  `lib/tree/ai-maps.ts`; edita e CRIA, nunca exclui. O snapshot pré-turno
  (`captureDashboardSnapshot(id, { treeMapKeys })`) guarda os nós tocados e
  `restoreDashboardSnapshot` os repõe (nós criados pela IA saem no Desfazer).
  Resposta só com `mapas` (`"widgets": []`) é válida.
- `settings.tree` documentado e SANEADO (`tree-settings.ts`): chave
  desconhecida = aviso + descarte, apontando para `mapas`.
- Prévia honesta: `checkDashboardJson` rotula "sem mudança" quando o delta não
  altera o widget (+ aviso) e `applyPresetDefinition` pula UPDATE idêntico
  (`widgets.unchanged`).

**Orquestração por tópicos (todos os assistentes).** O prompt do assistente
de dashboards (SPEC + dicionários + modelo + amostras + estado) cresceu além do
que um modelo leve (Gemini Flash) lê bem. Agora o turno tem DUAS fases:
1. **Roteador** (`lib/ai/topics/router.ts`): chamada curta com o pedido, o
   ÍNDICE de tópicos (título + resumo) e, em dashboards, o índice do ESTADO
   (widgets e mapas). Devolve os tópicos e itens necessários. FAIL-OPEN:
   erro/timeout/JSON inválido ⇒ prompt inteiro. Palavras-chave do pedido,
   itens citados pelo nome e os tópicos do tipo de cada widget escolhido
   (`VISUAL_TYPE_TOPICS`) SOMAM à escolha — nunca subtraem.
2. **Geração** com o recorte; se a resposta não validar, as tentativas
   seguintes recebem o prompt INTEIRO (escalonamento).

O texto é UM só: os tópicos são uma PARTIÇÃO dele (`splitPrompt` por cabeçalho
mapeado ou marcador `@@topic:<chave>@@`), e `renderChunks(.., "all")` devolve o
prompt da IA externa (marcadores removidos). Nada vira segunda redação. O
estado do board recortado vira `widgets_omitidos`/`mapas_omitidos`; o merge no
servidor segue com o estado INTEIRO. Catálogos em `lib/ai/topics/catalogs.ts`
(dashboards: `lib/import/dashboard/topics.ts`, com `WIDGET_SETTINGS_TOPIC`/
`DASHBOARD_SETTINGS_TOPIC` exaustivos por `satisfies`). Contratos pequenos e
indivisíveis têm catálogo sem tópicos escolhíveis — o roteador nem é chamado.
O aviso "Contexto carregado: …" sai pelo canal `onNotice`.

Fiscalizado por `lib/ai/topics/{split,router,catalogs}.test.ts` (paridade
recorte-inteiro × prompt externo por assistente; cabeçalho de nível 1–2 sem
classificação quebra o teste; `null` de dicionário só com justificativa
allowlistada; guarda estática de `topics:` em todo `runJsonGenerationLoop`) e
`lib/import/dashboard/tree-maps.test.ts`. Ver invariante 44.

### 4.12 Espaço de grid v2 (grade fina) e Páginas de widget (25/07/2026)

**Grade fina (espaço v2).** A célula do grid deixou de ser ancorada em 12
colunas com margens de 12px e passou a `canvas.baseCols` (default 120) colunas
SEM margens, com linha default QUADRADA (`rowHeight` ausente = largura da
célula). Unidades de `grid_position`/`ShapeLine` ficaram 10× mais finas no X e
4× no Y. Módulo canônico: `lib/widgets/grid-space.ts` (constantes + conversões
+ `normalizeGridSpace`). Como o legado convive:

- **Detecção**: `dashboards.settings.canvas.gridVersion === 2` = espaço fino;
  AUSENTE = legado (base 12). `createDashboard` carimba o gridVersion na
  criação (board novo nasce fino, linha quadrada).
- **Leitura (runtime, obrigatória)**: TODA leitura de `grid_position`/settings
  crus passa por `normalizeGridSpace` antes de usar — page do dashboard,
  `captureDashboardSnapshot`, `exportDashboardJson` (choke dos 3 chamadores),
  refresh de snapshot e o viewer público (`app/s/[token]`). A runtime é
  PERMANENTE no viewer: `snapshots.config` é um jsonb CONGELADO que nenhum
  backfill de `widgets` alcança.
- **Escrita (migração lazy)**: `ensureFineGrid(supabase, dashboardId)`
  (actions.ts) roda no topo de TODO escritor de geometria (`saveLayout`,
  `saveShapeLine`, `createWidget`, `updateDashboardSettings`,
  `applyPresetDefinition`, merge/unmerge de páginas): lê os widgets ANTES do
  carimbo CAS (`update … where gridVersion is null`, count) e converte as
  linhas SÓ se venceu o CAS — a ordem leitura→carimbo→conversão torna a dupla
  conversão impossível (toda escrita fina de terceiro exige um CAS-fail, que
  exige um carimbo commitado, posterior à nossa leitura). Runbook:
  `supabase/apply/backfill-grid-v2.sql` converte tudo de uma vez (e é o reparo
  do caso residual "carimbo sem conversão" — crash no meio).
- **Matemática**: `x·10 | y·4 | w·10−1 | h·4−1` (o −1 preserva o vão visual
  que as margens davam); linha divisória escala fracionária sem o −1 e o bbox
  é DERIVADO do traçado fino; `rowHeight` convertido sai EXPLÍCITO
  (`(R+12)/4`, default 30 → 10.5) — sem ele o board migrado esticaria com a
  viewport (o legado era px fixo). Board novo (sem canvas) fica no quadrado
  responsivo.
- **IA/import**: JSON SEM `canvas.gridVersion` segue validado nas unidades
  legadas (12 colunas, defaults 6×8) e o preset sai CONVERTIDO do validador;
  com carimbo, valida em unidades finas. Nos modos Editar/Criar-a-partir-de o
  `normalizeImportRaw` injeta o canvas do ESTADO exportado sob o da IA
  (`currentCanvas`) — sem o carimbo herdado, o delta fino da IA seria
  re-escalado ×10. `instructions.ts` documenta as duas escalas (regra 8).
  Clipboard de widget idem (`gridVersion` no payload; antigo é convertido na
  leitura).

**Auto-pan de borda do canvas (01/09/2026).** Ponteiro LIVRE parado perto de
uma borda/canto rola a área de trabalho (`useHoverEdgePan` alimentado pelo
`onPointerMove` do canvas). Duas regras: engate de `HOVER_PAN_ENGAGE_MS`
(2000 — antes 180: qualquer aproximação do canto arrastava a tela) e o gesto
só vale com o ponteiro DIRETAMENTE sobre o espaço vazio do canvas. Essa
segunda parte é sutil: os Sheets/menus do widget (editor, aparência) são
renderizados de dentro do `WidgetCard`, ou seja, dentro da árvore REACT do
canvas — o evento sintético CHEGA no handler — mas ficam PORTADOS em
`document.body`, então `closest(".react-grid-item")` não os reconhece e o
board rolava por baixo do painel. A régua é containment DOM
(`canvasRef.current.contains`), aplicada nos DOIS pontos: no sample
(`overCanvasEmptySpace`) e A CADA TICK, pela opção `shouldPan` do hook (via
`document.elementFromPoint`) — o tick importa porque o hook NÃO tem idle por
design: um modal aberto sobre um ponteiro PARADO em zona põe
`pointer-events: none` no body e nem `pointermove` nem `pointerleave` chegam
mais, então o rAF rolaria para sempre. `shouldPan` ausente = comportamento
anterior byte-idêntico (LaserPointerOverlay e a tabela de Registros seguem
intocados).

**Páginas de widget (mescla).** Dois ou mais widgets dividindo o MESMO espaço,
alternados por setinhas acima do card (`WidgetPager`). Vínculo:
`settings.pages: string[]` no HOST (ids dos membros; host = página 1; ordem =
2..N). Módulo puro: `lib/widgets/pages.ts`; UI: `widget-pages.tsx` +
`dashboard-grid.tsx` + itens do ⋮ no `widget-card.tsx`.

- Membros são linhas NORMAIS de `widgets` (grid_position preservado) ocultadas
  de `gridWidgets` no grid (layout/persist/children/conectores/extensão do
  canvas, tudo junto — o viewer de snapshot ganha de graça). A página ativa é
  estado EFÊMERO (`pageIndexByHost`); trocar de página REMONTA o card
  (`key={shown.id}`) e os widgets deferidos disparam o próprio fetch — a page
  computa dados de TODOS os widgets (não filtra por aba/visibilidade), então
  o dado da página oculta já chega nas props.
- **Drop quase-em-cima** (`findMergeTarget` em `persist`): sobreposição ≥65%
  da área do menor + tamanhos com |Δ| ≤ max(folga, 25%) ⇒ diálogo "Adicionar
  página?". Confirmar chama `mergeWidgetPages`; cancelar DESFAZ o arraste
  (patch otimista de volta à base — o banco nunca foi tocado). O arrastado
  não pode já ser host; o alvo pode (vira +1 página).
- **Actions**: `mergeWidgetPages` (valida elegibilidade/duplo-vínculo, força
  `settings.tab` do membro = aba efetiva do host — o refresh de snapshot
  congela POR ABA — e remove conectores com ponta no membro) e
  `unmergeWidgetPages` (devolve membros via `findFreePosition` na aba do
  host). `deleteWidget` lê settings ANTES do delete: host excluído devolve os
  membros ao canvas; membro excluído sai do `pages` de quem o referencia.
- **Serialização**: `pages` NUNCA sai no export/JSON de IA nem no clipboard
  (ids não sobrevivem — mesma razão de connectors/kanban) e é PRESERVADA pelo
  apply de edição (`applyPresetDefinition` re-injeta do settings existente).
  `duplicateBoard` não precisa de nada (o `remapJsonIds` já troca os uuids).
  `validate.ts` remove `pages` vindo por JSON com warning.

### 4.13 Agrupamento de responsáveis por exibição (canonical_id, 26/07/2026)

O mesmo responsável pode existir DUPLICADO em `responsibles` porque as chaves
de matching divergem por fonte: o Bitrix casa por `bitrix_user_id`, planilha e
CSV casam por nome normalizado (`normalizeName` — grafia um pouco diferente
cria uma segunda entidade). A unificação é por **exibição, reversível**:
`responsibles.canonical_id` (0101) marca a linha como **apelido** de um
principal ("nome usado") — `records.responsible_id` **nunca é repontado** e
limpar a coluna desfaz tudo. O grupo é sempre **plano** (apelido aponta direto
ao principal; a action `setResponsibleCanonical` de Configurações →
Responsáveis repontea filhos ao mesclar um principal e resolve alvo-apelido
para o principal dele). Na tela (01/08/2026), apelidos ficam **recolhidos**
sob o principal — o badge "N unificados" expande as linhas-filho (controles de
Ativo/desfazer/Operações preservados) — e o alvo do "Nome usado" só oferece
principais.

Resolução 100% engine/loaders (`lib/config/responsible-canon.ts` —
`loadResponsibleCanon` cacheado + helpers puros), com gate barato: sem
referência a `responsible_id` na config, nenhuma consulta extra e caminho
byte-idêntico. Superfícies:

- **Filtros** (`runWidget`/`runCalculatedWidget`/`runRecordList*`):
  `expandResponsibleFilters` reescreve `eq`/`eq_ci`/`in` de `responsible_id`
  para `in` no GRUPO — inclusive o `responsible_id in` produzido pela tradução
  de operação (que roda antes, na page/widget-scope) e as condições de SOMASE
  (pós `resolveFkCondFilters`). Expansão idempotente; uuid fora de grupo (ex.:
  o filtro impossível) passa intacto.
- **Dimensões**: `mergeRowsByBucket` (bucket-merge v1.2) funde as linhas do
  RPC apelido→principal no choke point único de `computeRows`; o caminho por
  registros canonicaliza em `dimValue`. Rótulo id→nome sai do PRINCIPAL
  (`fetchFkLabels`/`collectRecordFkLabels` canonicalizam antes do lookup).
- **Dropdowns**: `collapseResponsibleOptions` remove o apelido SÓ quando o
  principal está presente na lista (quick filters, filtro_campo, picker do
  construtor, /registros, form e refresh de snapshot). Selects de
  **write-back** (atribuir responsável) NÃO colapsam — gravam o responsável
  real.
- **Snapshots**: `responsibles` é PASSTHROUGH no adapter — o viewer lê o
  agrupamento AO VIVO (desfazer vale retroativamente); a restrição
  `allowed_responsible_ids` é gravada JÁ EXPANDIDA (create/updateSnapshot) e o
  RPC segue lendo a coluna como está.
- **RLS do vendedor** (invariante 8): `auth_responsible_ids()` (redefinida na
  0101) devolve o grupo inteiro — sem isso, registros no id do apelido
  sumiriam do vendedor. A exceção do vendedor da page/widget-scope expande o
  mesmo conjunto.
- **Kanban/tabelas**: `recordGroupKey` canonicaliza o agrupamento por
  responsável; o "Agrupar por" da tabela de registros recebe o mapa via prop
  `respCanon` (o keyOf chaveia FK por id cru de propósito — proteção contra
  homônimos preservada nas demais FKs).

Limitações documentadas: `appearance.categoryColors`/`categoryOrder` chaveiam
pelo nome exibido (cores salvas com o nome antigo deixam de casar — cosmético);
metas (`goals`) por responsável não se fundem; snapshots com restrição gravada
ANTES de mudar um grupo precisam ser re-salvos para incluir apelidos novos;
entity-list (`rowSource: responsibles`) segue exibindo apelidos como linhas.

### 4.14 Parcerias: match dinâmico, conexão reativa e sub-operações automáticas (26/07/2026)

Caso de uso: uma base "Parceiros" (CSV/API) e leads do Bitrix que carregam o
identificador do parceiro num campo (ex.: `custom:bitrix_uf_crm_1784828550`,
"Email parceiro"). Três peças, todas reutilizando a infra existente:

- **Match para bases dinâmicas (0104).** Os helpers `_widget_match_expr` /
  `_widget_match_expr_snap` resolvem a fonte do ref `match:<fonte>:<ref>` por
  lookup `data_sources.key → record_type` (fallback no mapeamento histórico
  `leads/deals/estudo`; `immutable` → `stable`). Antes, o `case` hardcoded
  erguia exceção para qualquer base nova — o construtor oferecia
  `↪ Parceiros: …` e o widget agregado explodia. Sub-fontes NUNCA casam
  (compartilham o `record_type` da pai): `buildMatchFields` itera só raízes,
  o matches-manager só oferece raízes como Base A/B e o validador de import
  da IA rejeita `match:<sub>:*`. A regra de conexão em si é a de sempre
  (`match_rules` + `record_matches`, aba Conexões em `/campos` — ex.: campo
  "Email parceiro" do lead ↔ `custom:email` da base Parceiros).
- **Conexão reativa pós-sync (A2).** O sync do Bitrix agora dispara, ao
  CONCLUIR um job que escreveu algo, `maybeAutoMatchAfterJob` (runner):
  `runAutoMatchIncremental` roda só as regras cujos `record_types` foram
  tocados — lado A restrito a `last_synced_at >= started_at` do job (índice
  `idx_records_type_synced`), lado B indexado inteiro (base de referência
  pequena); regra com só o lado B tocado roda cheia. Pares inseridos
  alimentam `recalcFormulaFieldsForRecords` (recalc DIRECIONADO — mesmo
  pipeline do geral com `.in("id", …)`). Tudo best-effort, padrão
  `maybeAnalyzeAfterJob`. Declare a regra de parcerias com `source_a = lead`
  para o custo ficar O(tocados no tick).
- **Fusão de perfis de operação (0105 + operation-scope v2).**
  `loadOperationScopes` ficou BATELADO (1 query de `operations` + 1 de
  `responsible_operations`; subárvore em JS ciclo-safe) e devolve também
  `subtreeProfiles` (filhas ATIVAS com perfil + flag de vínculo). Quando a
  seleção é 100% "profile-only" (nenhum responsável nas subárvores),
  `fuseOperationProfiles` funde perfis de condição ÚNICA sobre o MESMO campo
  (`eq`/`eq_ci`/`in`, mesmas `sources`) num único filtro: `in` quando todos
  exatos, `in_ci` (op interno novo do par de RPCs, 0105 — pertencimento com a
  normalização do `eq_ci`) quando qualquer `_ci` está presente. Cobre a
  multi-seleção de parcerias no filtro rápido (antes: perfis descartados →
  IMPOSSIBLE → dashboard zerado) e a seleção do PAI "Parceiro" (roll-up das
  filhas). Caso misto (vínculo + perfil) ou não-fundível degrada EXATAMENTE
  como antes. `updateOperation` ganhou detecção de ciclo indireto de pai.
- **Sub-operações automáticas (0106).** Config 1-por-base em
  `source_auto_operations` (`parent_operation_id`, `name_field`/`value_field`
  — refs no registro da base, `target_field`/`target_sources` — ref/alvo no
  lead, `profile_op` `eq_ci`|`eq`; RLS espelha `operations_write`; UI em
  Registros → Bases, seção "Sub-operações automáticas" + botão "Gerar
  agora"). A rotina (`lib/operations/auto-operations.ts`, service role com
  carimbo EXPLÍCITO de `organization_id` da config) materializa uma
  sub-operação por registro válido: identidade por
  `operations.auto_source_record_id` (unique parcial) — rename do parceiro
  renomeia a MESMA operação; homônima sem vínculo é ADOTADA (normalizeName,
  como o seed 0053); registro sumido/sem identificador INATIVA (nunca
  exclui); perfil gerado é PROPRIEDADE do gerador (edição manual do perfil é
  sobrescrita). Ganchos: `finalizeCsvImport`, `POST /api/ingest/<source>`,
  criação/edição manual de registros (`ensureAutoOperationsForRecordType`,
  gate barato) — todos best-effort.

Limitações documentadas: `records.operation_id` (derivada de
`responsible_operations.priority=1`) fica NULL para registros recortados só
por parcerias — a DIMENSÃO "por Operação" e a restrição
`snapshots.allowed_operation_ids` não enxergam parcerias (um lead pode
pertencer à operação do responsável E a uma parceria; a coluna é
single-valued — use filtro fixo de dashboard para snapshot restrito a
parceria). `in_ci`, como o `eq_ci`, não tem tradução no modo LISTA (widget de
lista com filtro de parceria não recorta pelo perfil). Dropdowns de operação
seguem planos (centenas de parcerias = dropdown grande). O e2e não tem
fixture de base dinâmica com match (cobertura live do caminho novo é
follow-up conhecido).

Nota (31/07/2026): o assistente de IA de operações (§4.17) NUNCA toca
operações automáticas de parceria — o validador e o apply barram edição/
vínculo/desvínculo/filha sob elas (a rotina é a dona; invariante 22).

### 4.15 Automações do kanban e ações em massa (27/07/2026)

**Automações** (`automation_rules`, 0109): regras condicionais por quadro
(widget kanban OU kanban dedicado — XOR de dono, padrão 0067) que MOVEM cards
automaticamente. Uma regra = `{ v:1, conditions[], action }` (jsonb versionado,
parse fail-closed em `lib/kanban/automations/types.ts`): as condições valem em
E e MESCLAM 4 famílias — campo do registro (`WidgetFilter` inteiro, incl. refs
`match:`), contagem de registros CONECTADOS (`record_matches`, qualquer
direção, com filtros sobre o conectado — "parceiro com ≥ N leads ganhos"),
tarefas do card (abertas/atrasadas) e tempo em dias de calendário (desde
criação / última alteração de campo via `field_modified_at` / entrada na
coluna Personalizar via `kanban_placements.updated_at`). Regras em ordem
(`position`): a PRIMEIRA que casa vence por card; ações =
`move_to_column` e `set_field` (31/07/2026 — união extensível).

**Portão de mudança dos ticks (0151, 03/10/2026).** O tick de minuto das
automações recarregava catálogo, universo inteiro e fatos (~60 requisições ao
PostgREST) a cada minuto, 24h por dia — e só ~20 dos 1.440 minutos do dia
tinham qualquer mudança de dado. Era o grosso do log ingestion do Supabase.
Como toda condição de automação, série e ritual tem granularidade de DIA
(`todayBrasiliaIso` + `daysSince`), o resultado de uma rodada só muda se (a)
algum dado lido por ela mudar ou (b) o dia de Brasília virar. O portão
(`lib/ticks/gate.ts`) mede exatamente isso: `data_change_seq` avança por
trigger statement-level em toda tabela de `TICK_GATE_TABLES` (exclusão
inclusa — ela não deixa `updated_at`), e `tick_gate_begin` decide em UMA
requisição. Regras do contrato:
- só rodada **completa** faz commit (`complete` de
  `runAllKanbanAutomations`/`reconcileAllKanbanAllocationFields`/
  `runTreeRituals`): corte por deadline, teto de ações (`capped`) ou erro
  repete no minuto seguinte, como sempre;
- rodada disparada por mudança pede UMA confirmação no minuto seguinte (a seq
  avança no fim do statement, antes do commit do writer);
- rede de segurança: rodada completa ao menos a cada 60 min;
- FAIL-OPEN: RPC ausente/erro ⇒ roda;
- o bookkeeping de `automation_rules` NÃO acorda o tick (trigger row-level só
  nas colunas de configuração), e "Última execução" na UI é
  `max(last_run_at, tick_gates.checked_at)` via `withTickCheck`;
- "Executar agora" e o hook pós-sync seguem SEM portão.
O tick de sync usa o mesmo portão só na varredura da antecedência do espelho
(`sweepDueTaskMirrors`); o estado ocioso dele sai de `sync_tick_state` e a
leitura de volta do Bitrix segue a CADA minuto (o portal é externo), com os
donos em `activity_inbound_owners` e as tarefas lidas uma vez por rodada. No
lado do usuário, o proxy e `getSessionInfo` usam `getClaims()` (JWT ES256
verificado localmente) e papéis/permissões/memberships saem de
`session_context` (SECURITY INVOKER); `resolveGoal` lê metas de um memo por
cliente (uma consulta por ano×métrica por request). Ver invariante 45.

**Condição de campo sobre DATA compara por DIA de Brasília (12/09/2026).**
"Antes/depois de uma data específica" era o caso que não funcionava. A avaliação
de uma condição de campo é 100% LOCAL — o universo da rodada
(`lib/kanban/automations/universe.ts`) carrega os registros com `filters: []`, e
quem decide é `fieldFilterMatches` → `recordMatchesConds` → `evalCondition`, que
para literal não-numérico termina em `localeCompare`. Comparação de string, e
por isso:

| valor gravado | condição | antes | agora |
|---|---|---|---|
| `2026-08-15T10:00:00-03:00` | `< 2026-09-01` | `true` (por acidente — ISO ordena lexicalmente) | `true` |
| `15/08/2026` | `< 01/09/2026` | **`false`** | `true` |
| `2026-09-01T14:00:00-03:00` | `<= 2026-09-01` | **`false`** — "até 1º de setembro" perdia o dia 1 | `true` |
| `2026-09-13T01:00:00+00:00` (22h do dia 12 em Brasília) | `<= 2026-09-12` | **`false`** | `true` |

O ramo de data de `fieldFilterMatches` resolve os DOIS lados a um dia e compara
os `AAAA-MM-DD` (em ISO, lexical É a ordem certa). O dono da leitura é
**`brasiliaDayOf`** (`lib/date/normalize.ts`), contraparte do
`anchorNaiveToBrasilia` do write side: ele ramifica pela FORMA do valor, reusando
as regexes que já moram naquele módulo —

- valor com `Z`/`±HH:MM` é **instante** → hora de parede de America/Sao_Paulo
  (`zonedParts`). É o caso das colunas `timestamptz` do núcleo, que o PostgREST
  devolve em `+00:00`: ler o prefixo cru daria o dia UTC;
- valor **naive** (date-only ou `AAAA-MM-DDTHH:mm[:ss]`) → prefixo literal,
  verbatim. Converter fuso aqui recuaria um dia (é hora de parede de Brasília);
- o resto → `null`, e aí decide o caminho de sempre.

O formato BR (`dd/mm/aaaa`) entra pelo `coerceDate` (`lib/import/csv.ts`) nos
DOIS lados — a UI passou a emitir `AAAA-MM-DD`, mas regra antiga digitada à mão
tem o valor em BR, e campo de TEXTO pode guardar a data assim (só o tipo `data`
passa pela coerção na gravação). Ops `_num` ficam fora do ramo (pedem número
explicitamente) e, com qualquer lado não-data, o resultado é byte-idêntico ao
anterior. Vale também para os filtros de registros CONECTADOS
(`lib/kanban/related-count.ts`, o outro chamador).

Isto **diverge** do SQL de propósito: o RPC compara instante (núcleo) e texto
(custom), sem truncar dia. A divergência só é legítima porque estas condições
nunca descem ao RPC — o universo vem sem filtro —, então os RPCs de widget ficam
INTOCADOS e a invariante 1 não é acionada. Está escrito aqui e na invariante 40
justamente para ninguém "uniformizar" depois.

Na UI (`components/kanban/automation-rule-editor.tsx`, o editor ÚNICO que o
sheet do quadro, a tela do Workflow e o sheet de série da Tree renderizam):
campo de data recebe `<input type="date">` e os comparadores viram "antes de" /
"até" / "depois de" / "a partir de" / "no dia" / "fora do dia". É override de
RÓTULO sobre `FILTER_OPS` (`DATE_OP_LABELS`), nunca uma lista paralela de
operadores; nenhum op sai da oferta (regra gravada com `contém` tem de seguir
exibível); e trocar o campo para um de data descarta valor que não seja um dia
válido — senão a caixa ficaria em branco na tela com o valor velho no rascunho, e
seria ele que o save gravaria. Quais refs são data sai de
`AutomationFieldCatalog.dateFields` (= `available.filter(f => f.isDate)`), no
molde dos `booleanFields`/`numericFields`. A ação `set_field` fica de fora:
campo de data não é alvo válido dela (`setFieldTargetError`).

**Ação `set_field` (31/07/2026):** grava um valor FIXO num campo do registro
("toda reunião com fonte X recebe SDR Y" como regra contínua, valendo p/
registros futuros). Parse fail-closed valida SÓ a estrutura (`field`/`value`
não-vazios); o ALVO é validado na AVALIAÇÃO por `setFieldTargetError`
(`evaluate.ts` — a régua ÚNICA: campo fora do catálogo, data, calculado,
relação, `match:`/`unified:`, coluna core fora de `EDITABLE_CORE_COLUMNS` e o
campo-espelho da alocação `allocationFieldKey` — invariante 24 — viram regra
INERTE + `last_error`; o catálogo pode mudar DEPOIS da regra criada), com a
MESMA validação no save (`saveAutomation`) p/ mensagem imediata e no picker
da UI (`settableFields` do `getAutomationFieldOptions` — deriva de
`buildAvailableFields`, nunca lista paralela). IDEMPOTENTE por desenho: o
avaliador compara o valor ATUAL no snapshot da rodada (`recordRawValue`,
régua string do `updateRecord` — null ≡ '') e valor igual consome o card SEM
emitir escrita — zero churn de audit/webhook no tick por minuto. Valor
booleano/numérico é coerido no executor; campo de DATA nunca é alvo (não
idempotente — mesma razão do bucket de data).

Execução 100% no ENGINE (RPCs de widget intocados), com SERVICE ROLE e escopo
EXPLÍCITO de org em toda consulta (`opts.orgId` do `runRecordList` — v2.1 do
record-list): `runBoardAutomations` (`lib/kanban/automations/engine.ts`) reusa
`runKanban` (period null — a barra de período é filtro de VISÃO; resolução de
colunas/placements/`__match` de graça), monta os fatos que as regras pedem
(gates — tasks/fmod/placements/`countRelatedBySource` só quando usados),
decide no avaliador PURO (`evaluate.ts`/`decideActions` — decisões sobre o
snapshot original: sem ping-pong intra-rodada; mock nunca move nem recebe
escrita; alvo overflow/coluna sumida/campo proibido = erro da regra, nunca
silêncio) e executa em `move.ts`: Personalizar = upsert
de `kanban_placements` (dado da visão); escrita de CAMPO (move por valor E
`set_field`) SÓ pelo executor único `executeFieldWrites` — carimbo
`field_modified_at` + `locally_modified_at` (protege da Sync),
efeitos em LOTE (um `recalcFormulaFieldsForRecords`, um insert de `audit_log`
origin `'automation'`/user null, write-back opcional espelhando o gating do
`updateRecord`, webhook `record.updated` por registro). Teto ÚNICO
`MAX_ACTIONS_PER_RUN` (200 — moves + sets somam)/quadro/rodada;
`last_moved_count` conta AÇÕES (a UI rotula "ações"). Fora do escopo v1
(falham ALTO no
`last_error`): modo tarefas e colunas por BUCKET DE DATA (mover reescreveria
uma data real relativa a "hoje" a cada tick — não idempotente).

Gatilhos: tick por minuto (`/api/kanban-automations/tick`, pg_cron via
`supabase/apply/pg-cron-kanban-automations.sql`, SYNC_SECRET + orçamento de
45s; round-robin pelos donos mais antigos — `min(last_run_at)`), hook
pós-sync (`maybeRunKanbanAutomationsAfterJob`, deadline curto, DEPOIS do
auto-match p/ contagens verem vínculos frescos) e "Executar agora" na UI.
Autoria = gate de EDITOR do board (RLS de `automation_rules` via
`auth_board_editable` nos dois braços + org); execução tem autoridade de
sistema (como o sync) — documentado, não bug. Bookkeeping por regra
(`last_run_at`/`last_error`/`last_moved_count`) em vez de tabela de runs. UI:
`components/kanban/automations-sheet.tsx` (página dedicada, página cheia do
widget e widget no dashboard; campos via `buildAvailableFields` +
`toFieldOptions` — nunca listas paralelas). Regras NÃO viajam no
export/IA/duplicação de board (tabela própria, fora de `settings.kanban` — o
widget-builder reconstrói o objeto `kanban` no save e derrubaria chaves
novas).

**Ações em massa** (`lib/kanban/bulk-actions.ts` + seleção no
`kanban-board.tsx`): seleção por checkbox (hover/Ctrl+clique; select-all por
coluna; Esc limpa; mock nunca selecionável) + barra flutuante — Mover para,
Gerar tarefa (uma por card), Concluir tarefas (abertas dos cards; no modo
tarefas, as selecionadas) e Excluir (registros: EXCLUSÃO REAL, gate de ADMIN
na action espelhando a RLS `records_delete` + confirmação na UI + webhook
`record.deleted`; tarefas: RLS/cadeado decidem por item). Contrato: resultado
POR ITEM (`{ id, ok, message }[]`, teto 200/chamada, cliente fatia) — é o que
permite o revert parcial. TODO movimento (card único incluso, e multi-drag
via `KanbanDragPayload.items` — retrocompatível) passa pela fila otimista
`use-kanban-bulk-queue.ts`: aplica local NA HORA, despacha em background
(chunks de 50, sequencial), reverte SÓ os itens que falharam e os acumula num
painel persistente com "Tentar novamente"; ao drenar, emite `emitDataChanged`
+ um refresh debounced. O resync `data` → estado local do board é GUARDADO
enquanto a fila está em voo (dado que chegou durante a fila é descartado como
stale — o refresh do settle traz o fresco); sem a guarda, um
`router.refresh()` no meio da fila clobraria o estado otimista.

**Métricas de card/coluna do kanban (28/07/2026)** — 100% no ENGINE (RPCs
intocados, sem migração). Config em `settings.kanban`:
`columnMetric { spec, agg }` (cabeçalho da coluna, agregação escolhível) e
`card.badges: KanbanMetricSpec[]` (até 3 indicadores por card). Um
`KanbanMetricSpec` é `field:<ref>` | `linked:<base raiz>` ("Leads
vinculados") | `tasks:open|overdue` | `age`. A leitura é normalizada em UM
lugar (`normalizeKanbanMetrics`, `lib/kanban/metrics.ts`): `columnMetric`
vence o `metric` legado (string = campo somado); `card.badges` AUSENTE =
comportamento legado (pill de tarefas abertas — o pipeline nem emite
`card.badges`, então lista/CSV/render de quadros antigos seguem
byte-idênticos); `[]` explícito = sem badges. No `runKanban`
(`lib/kanban/data.ts`) os fatos são GATEADOS pela config: sem métrica nova,
zero consulta extra. **Conectados**: `countRelatedBySource` foi movido de
`lib/kanban/automations/` para `lib/kanban/related-count.ts` (compartilhado
entre automações e métricas) e ganhou `opts.extraPairs` — pares extras
OPT-IN do gêmeo `records.related_lead_id` quando a base contada resolve p/
`record_type='lead'` (espelha o coalesce do `_widget_match_expr`, 0104; o
dedupe de par cobre gêmeo × match real). As automações (`related_count`)
seguem chamando SEM `extraPairs` — a condição mantém a semântica antiga
(divergência DOCUMENTADA: convergir é passar o opt-in lá). **Atrasadas**: a
query de tarefas do quadro passou a selecionar `due_date` e conta
abertas+atrasadas na mesma passada (régua canônica: aberta com prefixo de
`due_date` < hoje de Brasília — a mesma do engine de automações). **Idade**:
`opened_at ?? source_created_at` em dias de calendário (prefixo YYYY-MM-DD).
Falha de consulta é FAIL-SOFT: o valor vira `null` e o renderer OCULTA
(nunca 0 enganoso) — é o que acontece com `tasks` no viewer de snapshot
(adapter fail-closed); `record_matches` funciona no snapshot via
`snapshot_record_matches` (adapter de 0056). O tick de automações chama
`runKanban` com `opts.lean` (pula badges/conectados — os fatos das regras
têm gates próprios). UI: builder do widget (save path grava
`columnMetric`/`badges` explicitamente — o rebuild derrubaria chaves não
copiadas) e popover "Métricas" na página dedicada/cheia
(`components/kanban/metrics-popover.tsx`, spread completo via
`persistKanban`). Formatação única em `components/kanban/format.ts`
(dinheiro / "N d" / número pt-BR).

**Assistente de IA do quadro (contrato `kanban-config` v1, 07/09/2026).**
Botão "Configurar com IA" das páginas `/kanbans/[id]` e `/kanbans/w/[widgetId]`
(`components/kanban/kanban-ai-sheet.tsx` + wrappers em
`app/(app)/kanbans/ai-actions.ts`; núcleo `lib/ai/kanban-config.ts`; gate
`ensureKanbanConfigGate`). Uma resposta traz duas seções OPCIONAIS: `quadro`
(delta de `KanbanSettings`) e `automacoes` (a lista COMPLETA desejada). Padrão
§4.17 em tudo: a IA nunca escreve, o alvo vem da UI, ids nunca viajam no JSON,
e as quatro entradas do contrato (chat · colar-JSON sem IA · copiar-prompt ·
apply) compartilham validador e prévia.

O validador (`lib/import/kanban/validate.ts`) não tem régua PRÓPRIA — é o que
o torna seguro de estender: o quadro é mesclado sobre a config atual com
`deepMergeValue` (o MESMO merge por delta do rewrite da IA de dashboards, agora
exportado) e passa por `sanitizeKanbanSettings`; cada regra passa por
`parseAutomationRule` (o parse fail-closed que o `saveAutomation` já usa — por
isso o payload de condição/ação viaja na forma INTERNA, sem camada de tradução
que pudesse derivar); e o alvo de `set_field` é conferido contra
`settableFields`, que o servidor deriva do próprio `setFieldTargetError`. As
colunas alvo de `move_to_column` incluem as CRIADAS no mesmo lote — pedir "crie
a coluna Perdido e mande para lá o que ficar 30 dias parado" funciona num
turno só.

Apply pelos choke points existentes: `updateBoardSettings`/`saveWidgetSettings`
(que já normalizam a alocação-como-campo) e `saveAutomation`. A reconciliação
das regras é por NOME (case-insensitive): nome repetido ATUALIZA, nome novo
cria, e regra que sumiu da lista é **DESATIVADA**, nunca excluída — excluir
fica na tela, precedente explícito do contrato de operações. Resultado POR
ITEM (falha parcial não desfaz). O recorte do botão é o MESMO das automações
(modo registros, sem colunas por data), e as duas pages exportam
`maxDuration = 300`. As colunas derivadas chegam ao core como `columns` vindas
da página (mesmo arranjo do `AutomationsSheet`) — recomputá-las exigiria rodar
o quadro inteiro só para montar um prompt; elas só ampliam o universo de alvos
aceitos, e alvo inexistente já cai no `last_error` da avaliação.

#### Automação sem quadro: escopo de Base (0127, 08/09/2026)

O motor de 0109 nunca foi sobre kanban. `decideActions` usa a coluna SÓ para
validar o alvo de `move_to_column`; as condições de tempo `field_changed` e
`created` já são de REGISTRO; `set_field` escreve num campo. O que prendia ao
quadro era a origem das linhas — `runKanban`.

A 0127 dá à regra um terceiro tipo de dono: `source_key`, uma Base. A montagem
do universo saiu para `lib/kanban/automations/universe.ts` e ramifica lá
(quadro → `runKanban`, byte-idêntico ao que estava embutido; Base →
`runRecordList` com `columnKey` vazio e `columns: []`). Tudo depois disso —
fatos, decisão, execução — é compartilhado.

**Nenhuma guarda nova foi inventada.** Sem colunas, `decideActions` recusa
`move_to_column` pelo MESMO caminho que trata "coluna removida do quadro", e a
condição `in_column` não casa porque não há posição para medir. O `saveAutomation`
recusa as duas na hora com mensagem própria — regra que nunca roda e só se
explica abrindo o `last_error` é pior que um erro no save.

**Autoridade.** Os dois ramos de RLS existentes derivam de `auth_board_editable`.
Uma regra de Base não tem quadro de onde derivar nada, então o terceiro ramo é
o papel: **admin da org**. Deliberadamente mais restrito que "editor de um
board" — a regra alcança a base inteira, não os cards de um quadro que a pessoa
já podia editar. O gate da action espelha isso; a RLS segue sendo a muralha.

**Write-back.** `executeFieldWrites` passou a receber `writeBack: boolean` em
vez de `KanbanSettings` — era a única coisa que usava dali. Sem quadro não há
toggle, então automação de Base escreve LOCAL. Os moves seguem recebendo
`settings` (precisam do quadro de verdade).

**A tabela foi renomeada (0128).** `kanban_automations` passou a guardar regras
sem kanban nenhum, e o nome mentia. Virou `automation_rules` — enquanto o
volume era pequeno e antes de o nome virar folclore, que é o destino das chaves
de área históricas (`fontes` aponta para `/registros/bases`) e não dá mais para
desfazer sem quebrar overrides gravados. Uma segunda tabela nunca esteve em
jogo: deixaria dois lugares onde uma regra pode estar e um tick varrendo os
dois. A ROTA do tick segue `/api/kanban-automations/tick`, porque o pg_cron já
agendado aponta para ela — uma tabela se renomeia numa transação, um cron
agendado noutro sistema, não.

Testes: `universe.test.ts` (o ramo de Base não lê `dashboards`/`widgets`/
`kanban_placements` — o fake é fail-closed, então encostar em quadro explode o
teste) e os 80 testes de kanban existentes, que passam intocados e são a prova
de não-regressão do ramo de quadro.

#### Ação `create_task` (0129, 08/09/2026)

A terceira ação: abrir uma tarefa vinculada ao registro ("lead parado há 7 dias
→ lembrar retomada").

**A idempotência é o problema inteiro.** `set_field` resolve por COMPARAÇÃO —
valor atual igual ao alvo consome o card sem escrever. Criar tarefa não tem
estado anterior para comparar, e o tick roda A CADA MINUTO: sem trava, uma
regra abre 1.440 tarefas por dia, por registro. Duas camadas:

1. `CardFacts.openAutomationRuleIds` — quais regras já têm tarefa ABERTA para
   aquele registro. O avaliador pula (evita a ida ao banco). A consulta só roda
   quando alguma regra ATIVA da rodada cria tarefa.
2. `uq_tasks_open_per_automation` (0129) — índice único parcial em
   `(automation_rule_id, record_id) where completed_at is null`. É a trava de
   verdade: uma corrida entre o tick agendado e um "Executar agora" esbarra
   nele, e o executor trata o 23505 como **no-op**, não como falha (poluir o
   `last_error` com "duplicate key" seria ruído sobre o resultado desejado).

O `where completed_at is null` é deliberado: concluída a tarefa, a regra pode
abrir outra se a condição voltar a valer. É acompanhamento recorrente, não marcador
de "já pedi uma vez na vida".

**Escrita.** Não usa `createTask` (`lib/tasks/actions.ts`) — é action
`(prevState, formData)` que depende de `getSessionInfo()`, e num tick não há
sessão. Reusa o padrão de `lib/mappings/notify.ts`, a outra rotina que cria
tarefa sem usuário: service role, org EXPLÍCITA, webhook `task.created` à mão.
Autoria = quem salvou a regra; execução = autoridade de sistema.

O responsável padrão é o **do registro** — a tarefa nasce com quem já cuida
daquele lead, não numa fila anônima.

### 4.16 Alocação do kanban como campo do registro (28/07/2026)

Num quadro **Personalizar** a coluna de cada card é dado da VISÃO
(`kanban_placements`) — invisível a filtros fora do kanban. O toggle **"Expor
a fase como campo do registro"** (engrenagem "Colunas"; só modo Personalizar —
nos modos por campo/data a coluna já É um campo) materializa essa alocação num
campo comum do catálogo: `setKanbanAllocationField`
(`lib/kanban/allocation-actions.ts`) cria (ou ADOTA, no re-enable — off/on não
prolifera campos) um `field_definitions` "Fase — \<nome do quadro\>" (`selecao`,
`options` = rótulos das colunas visíveis em ordem, `applies_to` =
`record_type` da base, campo LOCAL: `source_system` null + `is_local`) e
guarda a `field_key` em `settings.kanban.allocationFieldKey`. A partir daí o
campo entra em `buildAvailableFields` → refs `custom:<key>` em widgets/
filtros/quick-filters/snapshots **sem nenhuma mudança de RPC/engine**.

Semântica: o campo é ESPELHO derivado — `kanban_placements` segue sendo a
fonte de verdade. Registro sem posição conta na 1ª coluna (o campo grava o
rótulo dela: o filtro bate com o que o quadro mostra); chave órfã (coluna
excluída) idem, via fallback do `runKanban`. Valor gravado = RÓTULO da coluna
(rótulos duplicados entre colunas = valor ambíguo; documentado, não
bloqueado). Mock nunca recebe escrita (0051). Edição manual do campo é
revertida pelo reconcile.

Escrita em DOIS caminhos, ambos service-role com org EXPLÍCITA, carimbo
`field_modified_at[key]` + `locally_modified_at` (protege da Sync), recalc
direcionado, e **sem audit_log/webhook** (dado derivado — o reconcile pós-sync
tocaria milhares de linhas e viraria tempestade de `record.updated`):

- **Dual-write pós-move** (`applyAllocationOnMoves`/`applyAllocationForSettings`,
  `lib/kanban/allocation-field.ts` + `allocation-reconcile.ts`): os 3
  escritores de placement (`moveRecordCardsBulk`, executor de automações,
  `moveRecordCard`) gravam o rótulo destino na mesma rodada — filtro fresco
  logo após o drag. A autorização é o upsert do placement (RLS por quadro); o
  campo é efeito derivado de sistema (o movedor pode não ter
  `edit_record_values`).
- **Reconcile** (`reconcileKanbanAllocationField`/`…All…`): reusa `runKanban`
  (period null, como as automações), sincroniza `options` e grava só DIFFS.
  Gatilhos: backfill do enable, saves de settings com colunas mudadas
  (`normalizeKanbanAllocationOnSave` — que também faz STRIP da chave ao sair
  do Personalizar ou trocar de base), hook pós-sync (DEPOIS das automações) e
  o tick por minuto (catch-all p/ registros criados no app/CSV/Sheets). Campo
  excluído em /campos → o reconcile LIMPA a chave (self-healing). Desligar o
  toggle / excluir o quadro mantém campo e valores (param de atualizar).

A chave vive em `settings.kanban` (diferente das automações, que exigiram
tabela própria) porque o builder a RE-EMITE explicitamente no branch
`isCustomCols` e a enumeração do tick é um filtro jsonb barato sobre
`dashboards`/`widgets`. `createWidget` e `duplicateBoard` fazem STRIP da chave
(cópia nunca herda o vínculo — escreveria no campo do quadro original).
Fiscalizado por `lib/kanban/allocation-field.test.ts`. Ver invariante 24.

### 4.17 Assistentes de IA de registros, campos e operações (30/07/2026)

Superfícies sobre a MESMA fundação de IA dos dashboards (config por
org 0096 → `loadOrgAiConfig`; laço de autocorreção compartilhado em
`lib/ai/json-loop.ts` — 3 tentativas, 120s/chamada, budget 240s,
`AiTruncatedError` aborta; pages com `maxDuration = 300`). Princípio comum, o
mesmo do §4.11: **a IA nunca escreve** — os cores só validam e devolvem prévia;
o apply RE-VALIDA no servidor e escreve SÓ pelos choke points existentes; o
ALVO (base) vem sempre da UI, nunca do JSON da IA; conversas são client-state
(padrão da Home — turnos de usuário + prévia pendente reinjetada no system com
semântica "a resposta SUBSTITUI a prévia inteira"); RPCs de widget intocados.

- **Inserir registros com IA** (`/registros` → botão "Inserir com IA", bases
  com `manual_entry` + org com IA): até **10 registros por leva**
  (`MAX_AI_INSERT_RECORDS`). Contrato `registros-insert`
  (`lib/import/records/types.ts`): chaves = colunas de
  `EDITABLE_CORE_COLUMNS` cruas + `custom:<field_key>` do conjunto EDITÁVEL
  (mesmo gating do `createRecord`: papel × `applies_to`, sem calculados) +
  `responsible_id`/`operation_id` por NOME (validador resolve nome→UUID;
  desconhecido/ambíguo = erro). O prompt
  (`lib/import/records/instructions.ts`, derivado de constantes reais e
  fiscalizado por `instructions.test.ts`) leva o catálogo da base e AMOSTRAS
  reais (`sampleForBase`, extraído p/ `lib/import/sample-db.ts` e
  compartilhado com o prompt de dashboards) — é assim que a IA "copia o
  formato" dos dados existentes. A geração também consulta duplicados por
  título (case-insensitive) — AVISO por linha, nunca bloqueia. A PRÉVIA
  obrigatória mostra **só colunas preenchidas** (`filledColumns`) e é
  INTERATIVA: edição inline por célula + TROCA de coluna no cabeçalho
  (realoca o dado p/ outro campo aceito) + remoção — helpers puros de
  `lib/import/records/preview.ts`; toda edição re-serializa o JSON canônico,
  que alimenta o apply E o turno seguinte. O apply
  (`applyGeneratedRecordsCore`, `lib/ai/insert-records.ts`) re-valida e
  insere UM A UM via `createRecord` (FormData idêntico ao form manual —
  herda gates, coerção com âncora de Brasília, RLS `records_insert` ramo
  manual, calc inline, audit `origin:'app'`, webhook, auto-operações);
  resultado POR ITEM (falha parcial não desfaz) + um
  `recalcFormulaFieldsForRecords(ids)` p/ assentar operandos `match:`.
- **Atualizar registros com IA (31/07/2026)** (`/registros` → botão
  "Atualizar com IA", QUALQUER base/sub visível p/ quem tem
  `edit_record_values` — o botão não depende de `manual_entry` nem de IA
  configurada, pois o fluxo copiar-prompt → colar-JSON funciona sem). Contrato
  `registros-update` v1 (`lib/import/records/update-{types,validate,
  instructions}.ts`; core `lib/ai/update-records.ts`; sheet
  `components/registros/ai-update-sheet.tsx` + wrappers em
  `app/(app)/registros/ai-update-actions.ts`): UMA operação por resposta —
  `filtros` (WidgetFilter[], ≥1 obrigatório; "todos" é recusado) +
  `alteracoes` ({chave: valor}; `null` LIMPA o campo, `title` nunca). A IA
  NUNCA emite ids: a PRÉVIA server-side obrigatória resolve os registros que
  casam via `runRecordListWindow` com config sintética (`rowMode: "records"`,
  period null) — o caminho canônico do modo lista dá de graça o predicado de
  SUB-fonte (a base "Reunião" é sub de leads), nome→id de FK
  (`resolveFkFilterNames`), expansão canônica e a regra 0052 dos mocks — e
  devolve contagem EXATA + amostra antes→depois + avisos (mocks pulados,
  campo de Sync = escrita local). Operadores = `FILTER_OPS` ESTRITO (op
  interno seria dropado em silêncio pelo modo lista ⇒ over-match); relação em
  filtro só eq/neq/in/is_null/not_null, por NOME (§4.10). Alvos de alteração
  = mesmo gating do entry context + campos de SYNC do Bitrix (flag `sync`;
  paridade com /registros via forceSync) — escrita LOCAL no v1, sem enfileirar
  write-back (carimbos protegem do reconcile). O apply re-valida com contexto
  FRESCO, RE-RESOLVE os ids (recorte > `MAX_AI_UPDATE_RECORDS` = 200, o
  precedente de `BULK_MAX_ITEMS`, aborta ALTO), pula mocks (reportados),
  deriva `operation_id` via `primaryOperationId` quando só o responsável
  muda, e escreve SÓ por `updateRecordValuesBulk` (`lib/records/bulk-update.ts`
  — client RLS do usuário com `.select("id")` por item, coerção
  `coerce`/`coerceCore` — âncora de Brasília nas datas core —, no-op
  idempotente por item, UM recalc, audit `origin:'app'` com user real em
  lote, webhook `record.updated` por registro). A UI exige confirmação
  EXPLÍCITA da contagem (checkbox) e bloqueia o apply acima do teto.
  admin): botão "Sugerir com IA" envia colunas+amostras do CSV JÁ parseado no
  browser; o core (`lib/ai/csv-mapping.ts`) valida o contrato
  `csv-mapeamento` (`lib/import/csv-mapping/validate.ts` — toda coluna
  exatamente uma vez; alvo ∈ `CORE_IMPORT_TARGETS` ∪ customs da base ∪
  `responsible`/`new`/`ignore`; `new` exige rótulo + tipo de
  `IMPORT_NEW_FIELD_TYPES`, agora fonte única em `lib/import/csv.ts`; dois
  alvos iguais = erro) e o resultado só PREENCHE o estado `plans` — a revisão
  na tabela do wizard É a confirmação; `prepareImportFields`/`importCsvChunk`/
  `ingestRows` seguem intocados.
- **Criar campos com IA** (`/campos` → botão "Criar com IA",
  `manage_field_definitions`): até 10 `field_definitions` por leva, inclusive
  **calculados** — contrato `campos-create` (`lib/import/fields/*`): rótulo
  (chave = `slugify` no servidor; colisão com campo/coluna core = erro), tipo
  de `DATA_TYPE_LABELS`, `opcoes` (selecao), `formula_texto` (estilo Sheets),
  moeda/percentual pelas mesmas regras do `createField`. A fórmula é validada
  NA GERAÇÃO pelos MESMOS módulos do editor — catálogos/tokenização/
  `validateFormulaForContext`/ciclo/nomes de FK extraídos de campos/actions p/
  `lib/records/formula-server.ts` (invariante 8 preservada) — com os campos do
  LOTE injetados como linhas sintéticas no catálogo (calculado pode
  referenciar campo simples proposto junto). O apply re-valida e cria campo a
  campo via `createField` na ordem simples → calculado → calculado_agg (o
  createField revalida com os anteriores já criados); papéis/visibilidade
  ficam nos defaults programáticos (mesmos do import de CSV). Prévia
  read-only; ajustes pelo chat.
- **Gestão de operações (31/07/2026).** Configurações → Operações → "Gerir com
  IA" (`components/admin/operations-ai-sheet.tsx` + wrappers em
  `ai-operations-actions.ts`; core `lib/ai/manage-operations.ts`, gate admin +
  área `operacoes`). Contrato `operacoes-edit` v1
  (`lib/import/operations/{types,validate,instructions}.ts`): lote de até 15
  ações `criar`/`editar`/`vincular`/`desvincular` identificadas por NOME (ids
  NUNCA vêm do JSON; 0 hits lista os cadastrados, >1 = ambiguidade), SEM ação
  de exclusão (fica na UI). O validador processa EM ORDEM com catálogo de
  TRABALHO (referência a operação criada no lote e rename valendo para o resto
  funcionam), pré-checa ciclo de pai, colisão de nome (exigência do
  assistente — a UI manual segue permissiva) e o `unique(responsible_id,
  priority)`, e barra operação AUTOMÁTICA de parceria nas 4 formas (invariante
  22; o apply re-barra com contexto fresco). Perfil passa pela MESMA
  sanitização do choke point (`lib/config/operation-profile.ts` — extração de
  `updateOperationFilter`; `PROFILE_OPS`/`NO_VALUE_OPS` únicos) e ainda exige
  `field` ∈ catálogo e `sources` ⊆ fontes (mais estrito de propósito). Apply
  item a item SÓ pelos choke points (`createOperation` — que passou a devolver
  o `id` criado —/`updateOperation`/`updateOperationFilter` +
  `addResponsibleOperation`/`removeResponsibleOperation`; vincular/desvincular
  re-passam pelo gate da área `responsaveis` — deny falha por item). **Fluxo de
  IA EXTERNA no MESMO contrato**: "Copiar prompt" (`buildOperationsPromptCore`
  — MESMO texto do system interno + catálogo atual) + colar-JSON
  (`previewOperationsCore`, sem IA) caem na MESMA prévia/apply; o manual
  funciona sem IA configurada (chat gated por `ai.hasKey`).

**Tarefas — contrato `tarefas-edit` v1 (08/09/2026).** `/operacao/tarefas` →
"Organizar com IA" (`components/tarefas/tasks-ai-sheet.tsx`, core
`lib/ai/manage-tasks.ts`): lote de até `MAX_AI_TASK_ACTIONS` (15) ações
`criar`/`editar`/`concluir`, sem EXCLUSÃO (precedente literal de operações — é
destrutivo, e a trava `locked` existe justamente para isso). Identidade por
TÍTULO: título que casa com duas tarefas é ERRO, não uma escolha; responsável
e quadro por NOME; fase pelo RÓTULO da coluna do quadro EFETIVO (o do quadro
escolhido, ou as fases da tela "Minhas tarefas" — derivadas pelo mesmo
`deriveColumns` + extras em uso que o `tarefas-client` usa, para a IA nunca
oferecer coluna que a tela não mostra). Só quadros em modo `tarefas` entram no
catálogo. Gate é só a sessão: tarefa é de todo mundo, e a muralha é a RLS da
0063 — o vendedor só enxerga (logo, só referencia) as suas, e o
`coerceResponsible` do choke point ainda coage o responsável ao dele.

Duas armadilhas que o contrato fecha:

- **`updateTask` monta o UPDATE a partir do FormData INTEIRO** — chave ausente
  vira null. Um form parcial para mudar só a data apagaria descrição,
  responsável e, pior, o vínculo com o REGISTRO. O apply parte da LINHA ATUAL e
  sobrepõe o delta; o SPEC diz à IA que o vínculo com registro não é editável
  por aqui, para ela não tentar "religá-lo".
- **hora final órfã**: o `readTaskForm` DESCARTA `due_time_end` sem `due_time`
  em silêncio (o CHECK da 0111 exige o par). O validador transforma isso em
  erro corrigível, usando a hora JÁ GRAVADA como base numa edição parcial.

Fase é choke point PRÓPRIO: o `updateTask` não a toca, então o apply chama
`moveTaskPhase` depois — e é ele que carimba a conclusão quando a coluna
destino tem `completesTask`.

Testes: `lib/import/records/{validate,preview,instructions}.test.ts`,
`lib/import/records/{update-validate,update-instructions}.test.ts`,
`lib/import/tasks/{validate,instructions}.test.ts`,
`lib/records/bulk-update.test.ts`,
`lib/import/csv-mapping/validate.test.ts`, `lib/import/fields/validate.test.ts`,
`lib/import/operations/{validate,instructions}.test.ts` e
`lib/config/operation-profile.test.ts`
(paridade dos SPECs com as constantes reais + exemplos aceitos pelos
validadores REAIS) e `lib/records/coerce.test.ts` (âncora de Brasília + trava
anti-divergência validador↔escrita). Ver invariante 25.

### 4.18 Remuneração variável (0112, 30/07/2026)

Operação → Remuneração (`/operacao/remuneracao` — sub-aba da área Operação e
card org-específico do hub Workspace desde 05/08/2026; ex-aba de
Configurações, chave de ÁREA `remuneracao` intocada) calcula, edita e publica
a remuneração variável do time. Duas tabelas (0112): `comp_plans` (plano por org: nome, base variável
default e `config` jsonb VERSIONADO — parse FAIL-CLOSED em `lib/comp/model.ts`,
padrão automation_rules) e `comp_entries` (lançamento por plano×responsável×
ano×mês: base individual, `inputs` com overrides/bônus, `computed` com o
snapshot CRU do recompute e `total` efetivo). Modelo:
`total = base (R$) × Σ(peso% × atingimento%) + bônus`, com fórmula LIVRE de
total opcional por plano.

- **Fatores e realizado.** Cada fator tem peso %, fontes (bases/sub-bases),
  cap/floor de atingimento e uma fórmula AGREGADA validada pelo MESMO caminho
  do servidor de fórmulas (`buildAggOperandCatalog` +
  `validateFormulaForContext` kind "aggregate" + `validateFkCondNames`). O
  REALIZADO por membro×fator sai SÓ de `runCalculatedWidget` (fórmula + filtro
  `responsible_id eq` — o choke point expande o grupo canônico — + período do
  mês via `monthPeriod`, com `fieldBySource` cobrindo todo o catálogo; moeda
  `fixed BRL`). RPCs de widget INTOCADOS. O recompute
  (`lib/comp/engine.ts::recomputePlanMonth`, action `recomputeMonth`) roda uma
  consulta por célula (task-limiter + rpc-memo/TTL, teto 400 células) e grava
  APENAS `computed` ({v, at, realized, errors?}) + `total` — falha de uma
  célula isola em `errors[fid]`, nunca derruba o mês.
- **Efetivo = manual ?? calculado, derivado NA LEITURA.** `computeEntry`
  (puro) deriva atingimento/valor/total a partir de config + inputs +
  `computed.realized` + alvos: override por variável (realizado, ating.%,
  valor por fator; total da linha) vive em `inputs.overrides` e NUNCA é tocado
  pelo recompute; limpar a chave restaura a derivação sem re-consulta.
  Cap/floor clampam SÓ o calculado. Grade (admin) e "Minha remuneração"
  (vendedor) usam o MESMO `computeEntry` no cliente.
- **Membros por operação (31/07/2026).** `config.memberOperationIds` soma às
  `memberIds` manuais os membros da subárvore VIVA de cada operação
  (`responsible_operations`, qualquer priority, operação inativa inclusa —
  paridade com o filtro de Operação dos dashboards): a page admin e o
  `recomputePlanMonth` resolvem via `loadOperationScopes` +
  `operationMembersFromScopes` (canonicaliza APELIDO → principal e deduplica;
  vínculo em apelido vira linha canônica na grade e alvo em goals no
  principal) e a combinação manual ∪ operações é dos helpers PUROS
  `resolveOperationMembers`/`explicitMemberIds` de `lib/comp/model.ts` —
  grade e editor usam os MESMOS helpers com os ids resolvidos via props
  (client nunca importa engine.ts nem resolve operação sozinho). Presença de
  `memberOperationIds` ⇒ lista explícita SEMPRE, mesmo resolvendo vazio
  (fail-closed: sub-operação de parceria profile-only contribui zero e o
  plano fica SEM membros — aviso no editor + "O plano não tem membros
  ativos." no recompute — em vez de virar "empresa inteira" em silêncio).
  Ambos vazios = todos os ativos (compat). `savePlan` valida a existência dos
  ids (RLS recorta a org); `publishMonth`/`deriveTotal` seguem imunes
  (derivam das entries materializadas).
- **Alvos são LINHAS de `goals`.** Cada fator vincula uma chave do registry
  `goal_metrics` (automática `comp_*` no save, ou existente escolhida pelo
  admin). A grade digita o alvo mas persiste `goals` (scope 'responsible', id
  CANÔNICO) via `lib/metas/upsert.ts` (`upsertGoalTarget`/`deleteGoalTarget` —
  a dança find-then-update extraída de `createGoal`; célula limpa EXCLUI a
  linha, nunca `target=0`). A área Metas gerencia os mesmos alvos. Leitura em
  batch (`loadTargetsByMember`) expande o grupo canônico e dobra
  apelido→canônico (linha do canônico vence). `resolveGoal`/goalLine seguem
  canon-blind (limitação documentada). Tradeoff aceito: `goals_select` é
  org-wide autenticado — alvos legíveis via API por qualquer logado (regime
  que `mrr`/`clientes` sempre tiveram; a page de Metas segue admin).
- **Comissão por faixas MULTI-BLOCO (31/07/2026).** `config.commissions[]`
  (≤ `MAX_COMMISSION_BLOCKS` = 6; sem migração; parse fail-closed estendido —
  bloco inválido, gatilho/base fantasmas, kind/tierBy desconhecidos ou id
  duplicado derrubam o config inteiro): `{id, label?, triggerFactorId,
  basisKind: "base"|"factor", basisFactorId?, tierBy?: "attainment"|
  "realized", kind?: "pct"|"flat"|"per_unit", tiers, memberTiers?}`. O jsonb
  LEGADO `commission` (objeto único, v1.1) é NORMALIZADO no parse para um
  bloco canônico `{id:"comissao", kind:"pct", tierBy:"attainment"}` de
  comportamento byte-idêntico — o tipo parseado expõe SÓ `commissions`
  (migração preguiçosa no próximo save). Seleção da faixa: o gatilho EFETIVO
  (atingimento % pós override/cap-floor; ou o REALIZADO efetivo absoluto com
  `tierBy:"realized"` — faixas por VOLUME, ex. "26+ reuniões") escolhe pela
  regra de sempre — maior `fromPct` satisfeito vence (`>=`); nenhuma faixa ou
  gatilho null ⇒ 0 (`tier: null`, nunca fabricar). Payout por `kind`: `pct` =
  `ratePct`% sobre a base (variável ou realizado EFETIVO de um fator);
  `flat` = `amount` R$ fixo; `per_unit` = `amount` R$ × realizado do
  fator-base (EXIGE `basisKind:"factor"` — parse recusa sem). Faixas são
  tabela de LOOKUP (a vencedora aplica à base INTEIRA), nunca brackets
  marginais. `memberTiers[respId CANÔNICO]` substitui a tabela do BLOCO
  inteira para o membro (config durável, não input mensal; órfã preservada e
  nunca selecionada — o editor a exibe com remover). Os blocos SOMAM no
  agregado: `CompBreakdown.commissionBlocks` traz o detalhe por bloco (sempre
  o CALCULADO) e `commission` mantém o shape antigo com `value = override ??
  Σ` (`tier`/`triggerAttainmentPct` só com bloco único) — espelho/publish
  intocados. **Memória de cálculo (01/08/2026):** cada bloco do breakdown
  carrega também `basis` (multiplicando efetivo — realizado do fator-base ou
  base variável; `null` em `flat`, que não multiplica), `basisLabel`,
  `basisMoney`, `triggerLabel`, `triggerMoney` e `memberTiersApplied` —
  campos DERIVADOS na leitura por `computeEntry` (nada persiste;
  `comp_entries.computed` segue snapshot cru). Os rótulos pt-BR da memória
  ("44 (Reuniões) × R$ 12,50 = R$ 550,00", "faixa a partir de 26…") são
  gerados SÓ por `commissionMemory` (`lib/comp/commission-label.ts`) —
  helper puro único consumido pela grade (popover clicável na célula
  Comissão: ícone próprio dentro do display do `EditableCell`, override por
  duplo-clique preservado; override da soma ganha nota calculado × manual) e
  pela visão do vendedor (`my-comp-view`). Na grade e na visão do vendedor,
  o Valor de fator com peso 0 sem override exibe "—" com title explicativo
  (display-only — a coluna nunca some: Base/Valor seguem alimentando
  `basisKind:"base"`, refs `comp:*` do `totalFormula` e overrides); Valor de
  fator com peso > 0 ganha `title` com a conta base × peso × ating.
  `inputs.overrides.commission` segue override da SOMA. Cálculo
  NATIVO em `computeEntry` (`resolveCommissionTiers(bloco, memberId)`/
  `selectCommissionTier`) — NUNCA gerar fórmula a partir das faixas. Com
  `totalFormula`, a comissão só entra via ref `comp:comissao` (sem soma
  automática; operando existe SÓ com blocos presentes).
  **Memória inline + Visão geral (01/08/2026).** A grade de Lançamentos ganha
  uma linha de DETALHE sempre visível sob cada membro com a conta da linha
  inteira — fatores com peso ("R$ 1.000,00 × 60% × 50% = R$ 300,00"), fatores
  peso 0 ("realizado 44 (gatilho/base de comissão)"), um item por bloco de
  comissão (via `commissionMemory`), soma/override da comissão, bônus e a
  composição do total (só com ≥ 2 termos não-zero; a base variável nunca soma
  no total — ela multiplica dentro dos fatores). Os textos nascem SÓ em
  `entryMemoryLines`/`factorPayoutFormula` (`lib/comp/commission-label.ts`) e
  o `colSpan` da célula de detalhe é a contagem de colunas do header, PINADA
  em `comp-grid.test`. **Aba "Visão geral"** (pill primeira do tablist): o
  landing do admin SEM `?plano` cai na aba `geral` — a AUSÊNCIA do plano na
  URL decide (sem valor de query próprio; `?aba=plano` vence; 0 planos força
  o editor; o `navigate` do manager omite plano/aba nesse caso — invariante
  no único construtor de URL; link velho com `?plano` válido segue na grade).
  A Visão geral (`comp-overview.tsx`) é SOMENTE leitura e 100% client-derived
  pelo MESMO `computeEntry` (totais/subtotais saem da derivação, nunca de
  `entry.total`, que pode estar stale) sobre todos os planos ATIVOS, com a
  MESMA resolução de membros da grade (membro inativo com entry fica fora —
  intencional) e cards do módulo único `comp-plan-card.tsx` (extraído da
  my-comp-view com prop `title`; `ApuracaoBadge`/`OverrideDot`/`fmtMoneyIn`
  moram lá — importar do manager criaria ciclo). Dados carregam SÓ na aba
  geral (padrão editorCatalog, gate SIMÉTRICO com as queries do plano
  selecionado): entries do mês de todos os ativos numa query COM `plan_id`
  (sem paginação — teto ~1000 do PostgREST folgado p/ planos×membros) +
  `loadTargetsByMember`/`loadTargetRatesForConfig` por plano (1+P+(0..P)
  queries paralelas). Agrupamento por plano/por pessoa com preferência do
  usuário em localStorage `comp-overview:group` (chrome de UI por usuário,
  nunca dado; SSR determinístico + leitura pós-mount, padrão use-panel-width).
  Membro esperado sem entry no mês aparece como nota "sem lançamento" (nunca
  some em silêncio). **Exportação CSV/PDF (02/08/2026).** Visão geral e
  my-comp-view exportam 100% no CLIENTE dos MESMOS dados das props (nenhuma
  action/RPC nova; tudo read-only — a RLS já recortou o que chegou): CSV pelo
  builder puro `lib/export/comp.ts` (`compReportCsv`/`compStatementRows` —
  deriva na hora pelo MESMO `computeEntry`, nunca `entry.total`; memória da
  comissão via `commissionMemory`; convenções de `lib/export/csv.ts`: `;` +
  BOM + `csvNumber` — abre direto no Google Planilhas/Excel), formato LONGO
  `Plano;Pessoa;Tipo;Item;Alvo;Realizado;Atingimento %;Valor (R$);Observação`
  (uma linha por fator/bloco de comissão/base/bônus/total; vazio onde a UI
  mostra "—"). "PDF" é a impressão do navegador: `comp-report-print.tsx`
  monta um portal `[data-print-root]` oculto em tela (CompPlanCard
  reutilizado — card único — + `entryMemoryLines` por card; uma seção por
  página via break-after), seta `body[data-printing="comp"]` enquanto montado
  e chama `window.print()` após double-rAF (guarda fire-once p/ StrictMode;
  desmonte no `afterprint` — Safari não bloqueia no print()); o `@media
  print` de `globals.css` esconde o resto do shell (regra exige o flag —
  Ctrl+P alheio intocado) e força tokens de papel (tema escuro imprimiria
  texto claro). Botões: toolbar da Visão geral (relatório inteiro no
  agrupamento corrente), por pessoa no agrupamento "Por pessoa"
  (demonstrativo individual) e na visão do vendedor (memberLabel vazio no
  CSV próprio — a page não carrega o display_name; tradeoff documentado).
  Fiscalizado por `lib/export/comp.test.ts` + casos novos de
  `comp-overview.test.tsx`/`my-comp-view.test.tsx`.
  **Export p/ Google Planilhas (0115, 02/08/2026).** Botão "Google
  Planilhas" (Visão geral + my-comp-view) cria/atualiza uma planilha NA CONTA
  GOOGLE do próprio usuário SEM credencial Google no app: Web App do Apps
  Script (`integrations/apps-script/comp_sheets_webapp.gs`) publicado como
  "executar como usuário que acessa". Handshake: a action
  `createSheetExportTicket` (`sheets-actions.ts`; gates sessão +
  `isSettingsAreaDenied` + admin no escopo `visao-geral`; caps de
  `validateReportPayload`) grava um TICKET single-use em
  `comp_sheet_export_tickets` (token de `lib/snapshots/token.ts`, só o sha256
  persiste; payload congelado v2 — abaixo) e o
  cliente abre `<webappUrl>?token=…` numa aba nova (window.open SÍNCRONO no
  gesto — popup-safe). O script busca o payload em
  `/api/sheets-export/[token]` (GET CONSOME o ticket — corrida resolvida por
  update condicional; TTL 15 min; compare constante; 404 UNIFORME), abre o
  `knownSpreadsheetId` do vínculo ou cria a planilha, faz upsert da aba do
  mês ("Agosto 2026"; `clear()` — re-export apaga edição manual da aba, por
  design) e devolve id/url no POST, que grava `comp_sheet_links`
  (usuário×escopo→planilha; RLS linha-própria; escrita da rota via service
  role com org/user/escopo DA LINHA DO TICKET — nunca do corpo). Tickets SEM
  policies (service-role only — a RLS não expressa os gates da action);
  NUNCA policy anon (doutrina dos snapshots). Payload nasce no CLIENTE
  (usuário só exporta o que a tela dele já renderiza; destino é o Drive
  DELE — tradeoff aceito). URL do Web App por ORG em `sync_config`
  'comp_sheets_webapp' (`lib/comp/sheets-export.ts` — validações puras +
  loader fail-closed), editável no popover do botão (admin;
  `saveCompSheetsWebappUrl` via client do usuário — a policy admin de
  sync_config é a muralha). **Payload v2 = DEMONSTRATIVO por COLABORADOR
  (02/08/2026).** A planilha NÃO é o grid do CSV: `compSheetReport`
  (`lib/export/comp-sheet.ts`, builder puro) monta um demonstrativo p/
  leitor externo (RH/gestor) — linha-TÍTULO (viaja em `headers`: o script v1
  a degrada como header bold) e, SEM quadro-resumo no topo, uma SEÇÃO por
  pessoa (ordenada pt-BR): `section` = nome 1× com o total consolidado na
  col F e a composição (`sheetSummaryNote` — "Fatores + Comissão + Bônus",
  termos zerados/ausentes fora, "" com <2 termos) na col G; dentro dela um
  sub-cabeçalho `planHeader` por plano (detalhe: fatores com
  alvo/realizado/atingimento/peso/valor, comissões com a fórmula de
  `commissionMemory`, bônus, base variável quando participa e total do
  bloco) e o fecho `memberTotal` ("Total — <nome>") SÓ com 2+ planos;
  a base
  variável nunca soma em total nenhum (multiplica os indicadores).
  **Payload v3.4 — leitura para leigos e para o RH (27/08/2026).** A planilha
  tem DOIS públicos com necessidades opostas: o colaborador ("quanto eu
  recebo e por quê?") e o RH ("quem recebe quanto, e isso é final?"). O
  layout por pessoa atendia só o primeiro — o RH abria 40 pessoas e tinha de
  rolar tudo até o rodapé para saber quanto ia pagar. Entram, ANTES dos cards
  e sem alterá-los: (a) BLOCO DE CONTEXTO (kind `meta`) com competência, mês
  APURADO (derivado de `apuracaoRef` — a diferença entre mês de PAGAMENTO e
  mês de DESEMPENHO existia só como badge na tela e era invisível na
  planilha, sendo a 1ª dúvida de quem lê), situação publicado × prévia (de
  `comp_entries.published_at`; status MISTO é dito por extenso, nunca
  arredondado para "publicado") e data de geração (paridade com o PDF);
  (b) RESUMO DA FOLHA (`rosterHeader`/`rosterRow`/`rosterTotal`), uma linha
  por pessoa — plano, total e situação — com hiperlink p/ a aba `Det-<Nome>`,
  que SUBSTITUIU o rodapé `summaryTotal` (o kind fica na whitelist só p/
  ticket antigo em trânsito; o builder não o emite mais). No FIM da aba, a
  LEGENDA das colunas (`legendHeader`/`legend`): o termo na col A e a
  definição na ÚLTIMA coluna — a de prosa, que o script quebra e limita;
  texto longo numa coluna do meio alargaria a planilha inteira. A
  consolidação por pessoa virou UM cálculo (`summaries`) que o resumo, o
  cabeçalho da seção e o fecho compartilham. Indicador de peso 0 sem override
  passa a emitir "—" em vez de célula vazia (vazio lê-se como dado faltando;
  a legenda explica o traço). O que não
  participa é OMITIDO: rótulo "Peso" sai do `detailHeader` quando nenhum
  fator do plano tem peso, e a linha "Base variável" segue o helper
  `baseParticipates` do builder — fator com peso OU comissão sobre a base
  (EXCETO `flat`, que ignora o basis e paga o valor fixo da faixa) OU
  `totalFormula` referenciando `comp:base`; o CSV mantém a linha
  incondicional. Grid de 7 colunas FIXAS (padding ""), números CRUS. Cada
  linha carrega um KIND (`kinds` paralelo às rows; whitelist
  `COMP_SHEET_KINDS` em `lib/comp/sheets-export.ts` — dono do contrato;
  `validateReportPayload` exige kinds↔rows; `summaryHeader`/`summary`/
  `note` reservados — não emitidos, mantidos p/ compat) e o `.gs` (v2.1)
  formata POR KIND em lote (getRangeList): moeda `R$ #,##0.00`, percentual
  `0.0"%"` (aspas — valor já vem 0–100; 1 casa desde v3.4: 2 casas eram ruído
  e 0 casas criaria a ilusão de fronteira de faixa, com 79,6% exibido como
  80% numa faixa ≥80% que não se aplicou), bold/fundos em headers/seções
  (`planHeader` no fundo claro dos headers; `memberTotal` no fundo da seção,
  fechando o bloco) e SEM merge (`clear()` não desfaz merge — re-export
  deixaria merges órfãos). LARGURA (v3.4): `autoResizeColumns` ajusta ao
  conteúdo, com TETO (`LARGURA_MAX_`) — sem ele a coluna de prosa cresce
  centenas de px e joga o resto para fora da tela; quem estoura é fixada no
  teto e recebe `setWrap`. BORDAS (v3.3/v3.4): o card de cada pessoa
  (`section` → `memberTotal`) e o resumo da folha levam caixa externa +
  divisórias VERTICAIS, sem nenhuma horizontal interna; cada tabela de
  registros do detalhe leva caixa externa e régua horizontal SÓ sob o
  cabeçalho. **Vocabulário (27/08/2026):** toda frase visível dos TRÊS
  exports nasce SÓ em `commission-label.ts` (`sheetFactorNote`/
  `sheetCommissionSumNote`/`sheetTotalNote`/`sheetSummaryNote`/
  `sheetCompetenciaNote`/`sheetApuracaoNote`/`sheetStatusNote`/
  `sheetGeneratedNote`/`SHEET_LEGEND`/`SHEET_*`/`detail*`), no registro de
  QUEM LÊ e não de quem modelou: "fator" → "indicador", "alvo" → "meta"
  (a frase-muleta "Alvos são metas" saiu da grade — legenda que só traduz o
  próprio vocabulário é sintoma, não ajuda), "gatilho" → "o que define a
  faixa", "recorte"/"operando" → linguagem comum, ⇒/≥/≠ por extenso, "Base"
  do detalhe → "Origem" (colidia com "Base variável" na MESMA planilha) e
  "Vale (R$)" → "Quanto gerou (R$)" ("vale" é lido como vale-refeição num
  documento que circula no RH). Ausência de jargão PINADA em
  `lib/export/comp-sheet.test.ts`/`comp.test.ts`/`commission-label.test.ts`. Escopo `minha` não menciona pessoa:
  `section` = nome do plano, sem `planHeader`, fecho "Total do mês" com 2+
  planos (colunas numéricas NÃO deslocam — o mapa kind→coluna do script
  independe de escopo). Degradação bidirecional na transição: script v1 ×
  payload v2 = grid cru com título; script v2 × ticket v1 (rota devolve
  `kinds: null`) = rendering simples antigo; script 2.0 × payload novo =
  kinds novos como texto puro e total da seção sem R$ (republicar p/ os
  estilos). `compReportValues` foi REMOVIDO (era o grid espelho do CSV).
  CSV e demonstrativo derivam do MESMO `statementBreakdown`
  (`lib/export/comp.ts`); desde 27/08/2026 o CSV NÃO é mais byte-idêntico à
  v1.0 (pino atualizado de propósito): ele é lido pelas mesmas pessoas e
  falava o registro interno, e agora consome as frases `sheet*` — a ORDEM e a
  quantidade de colunas seguem pinadas, que é o que quebraria integração de
  terceiro. O PDF idem: o `entryMemoryLines` saiu do `comp-report-print`
  porque o `CompPlanCard` passou a renderizar a memória EM TELA (antes o
  colaborador só via a explicação do próprio número se imprimisse), e a
  impressão ganhou a mesma legenda da planilha — papel não tem tooltip. Atualização do script
  publicado: nova VERSÃO da MESMA implantação (URL /exec não muda — runbook
  em `supabase/README.md`).
  **Detalhamento por REGISTRO — tela e planilha do mesmo núcleo (payload v3,
  16/08/2026).** A pergunta "quais registros compõem o realizado deste
  membro × fator × mês" tem um dono só: `lib/comp/detail.ts`. Ele serve o
  painel "Registros que contam" da tela (`comp-detail-panel.tsx` sobre
  `detail-actions.ts` — gates sessão/área/**admin**; abre pelo botão
  "Registros" que cada pessoa tem na grade de Lançamentos e nos cards da Visão
  geral, `records-button.tsx`, sempre à vista e com a contagem de ajustes — e
  também pelo Realizado, na grade por ÍCONE próprio porque o duplo-clique da
  célula já é o override manual) e as abas
  `Det-<Nome>` do export (`lib/export/comp-detail-sheet.ts`). Tela e planilha
  nunca divergem porque o recorte nasce num choke point único,
  `factorRecordQuery`, que ESPELHA o que `recomputePlanMonth` manda ao
  `runCalculatedWidget`: período do mês apurado (`apuracaoRef` →
  `monthPeriod`), `factor.filters` e, por ÚLTIMO, o filtro de membro do
  `memberFilterFor` (helper IMPORTADO do engine, nunca reimplementado). A
  consulta é o funil canônico do modo lista (`runRecordListWindow`, client
  RLS do usuário — nunca service role), que já traz predicado de sub-fonte,
  coluna de data por fonte, nome→id de FK, grupo canônico e a regra 0052.
  **A listagem é EVIDÊNCIA, não a fonte do número:** o realizado continua
  saindo de `computeEntry` sobre o snapshot do `runCalculatedWidget` e
  aparece AO LADO da soma das linhas (confronto NUMÉRICO, sem frase);
  `listedSum` só
  existe para soma/contagem (média/mín/máx não se reconstroem por adição) e
  a coluna de valor sai dos operandos `agg:` da fórmula (`parseAggRef`;
  contagem não vira coluna — a evidência é a própria linha). Divergência
  ESTRUTURAL entre lista e agregação vira aviso visível, nunca silêncio:
  filtro em campo que o modo lista descarta (`listFilterFieldSupported`,
  exportado ao lado do `filterColumn` que o derruba) e operando que agrega um
  campo `unified:`/`match:` (bloco sem Σ, em vez de um número errado).
  **Em que mês cada registro conta (27/11/2026; outro mês em 22/12/2026):**
  por padrão todo registro conta no mês da data dele. No painel, por
  indicador, o admin pode dizer que um registro NÃO CONTA ou que conta em
  OUTRO MÊS. A regra tem um dono só, `lib/comp/record-routing.ts` (puro:
  engine, detalhamento, gravação e tela derivam dele), e a escolha é dado do
  LANÇAMENTO, nunca do plano: `comp_entries.inputs.excluded[factorId]` = ids
  UUID que não contam naquele mês (teto `MAX_EXCLUDED_PER_FACTOR`) e
  `inputs.moved[factorId]` = `{ id: "AAAA-MM" }`, guardado no lançamento de
  ORIGEM, onde a escolha foi feita (teto `MAX_MOVED_PER_FACTOR`). O mês é
  sempre o do LANÇAMENTO, nunca o apurado. *Cálculo:* registro levado conta SÓ
  no destino, seja qual for a data dele. A consulta de um mês pula os
  desmarcados, os levados daqui E os trazidos para cá (um `id neq` por
  registro, `skipRecordFilters`, na MESMA consulta — o RPC aceita `id` desde a
  0153 e não tem "not in"); os trazidos entram numa parcela à parte
  (`runCalculatedWidget` → `extraLegs`), buscados pelo id, com as mesmas
  condições do indicador e da pessoa e sem recorte de mês (`anyMonthPeriod`,
  que segue sendo um período para a coluna de data por fonte e a regra 0052
  valerem). As parcelas se somam na BASIS, nunca no valor da fórmula — uma
  razão continua saindo Σ/Σ. Pular também os trazidos é o que evita a conta em
  dobro quando a data do registro é corrigida para dentro do mês de destino. O
  recompute lê os movimentos de QUALQUER mês do plano (`loadRecordMoves` — é o
  destino que precisa saber o que foi levado para ele) e, se essa leitura
  falha, NÃO calcula: seguir sem ela pagaria o registro no mês errado. Sem
  escolha nenhuma, as consultas são as de antes; RPCs INTOCADOS. Como o
  realizado muda, a comissão que o fator dispara ou embasa muda junto.
  *Gravação:* SÓ por `saveRecordRoutes` → `saveRecordRouting`
  (`record-routing-save.ts`), que recebe o DELTA (só os registros mexidos, então
  nada fora da tela se perde), reescreve a escolha original em vez de empilhar
  outra, recusa destino fora da vigência do plano (o registro não contaria em
  lugar nenhum) e recalcula aquela pessoa em cada mês AFETADO que já tem número.
  Mês de destino ainda sem cálculo volta em `pending` (a escolha está guardada e
  entra quando ele for calculado) e mês já publicado em `republish` (o espelho
  só muda ao publicar de novo) — a tela diz os três, e também o mês recalculado
  em que alguma consulta falhou (`failed`).
  *Listagem:* NÃO esconde quem não conta (é ela que permite desfazer). Cada
  linha leva `excluded`/`movedTo`/`movedFrom`, fica fora do Σ e do "Vale", e a
  contagem confrontada é a de quem CONTA (`countedTotal`; lista truncada com
  registro fora da conta não confronta). Os trazidos vêm primeiro; um trazido
  que não atende mais às condições do indicador vira aviso, nunca some calado. A
  aba `Det-<Nome>` omite quem não conta e diz quantos saíram, para onde foram e
  de onde vieram. Levar um registro para o mês de OUTRO plano não existe.
  **Só na comissão (22/12/2026):** a mesma escolha pode valer para uma COMISSÃO
  sem valer para o indicador — tirar uma venda do pagamento, ou pagá-la em
  outro mês, com a meta e o atingimento intactos. Vive em
  `inputs.commissionRoutes[blockId]` = `{ id: "none" | "AAAA-MM" }`, no
  lançamento de ORIGEM, ao lado de `excluded`/`moved`. *Ausência = a comissão
  acompanha o indicador* (todo lançamento anterior segue byte-equivalente);
  `"none"` não paga em mês nenhum; o próprio mês de origem é a comissão FIXADA
  ali, seja qual for a escolha do indicador. `commissionFactorIds` diz o que uma
  comissão conta: o indicador-base e, com `tierBy: "realized"`, também o que
  define a faixa. Comissão que não conta registro (valor fixo pelo atingimento)
  não tem escolha própria e não aparece na tela. *A regra da faixa:* com
  `tierBy: "attainment"` a faixa vem SEMPRE do indicador, porque é a meta; com
  `"realized"` ela vem da quantidade da própria comissão — sem isso, a venda
  levada para um mês em que o indicador está zerado não acharia faixa e não
  seria paga em mês nenhum. Levada para outro mês, é paga com a faixa que a
  pessoa atingir LÁ. *Cálculo:* o engine consulta de novo só quando a rota da
  comissão difere da do indicador (`sameRoute`) e guarda o cru em
  `realized["com:<bloco>:<fator>@<origem>"]` (`commissionOriginKey`; derivado
  relê cada origem com a escolha da comissão). `computeEntry` usa essa
  quantidade só na base e na faixa da comissão e marca `ownRecords`, que a
  memória de cálculo diz por extenso; realizado digitado à mão continua
  vencendo. Consulta que falha vira null + `errors["com:<bloco>"]`, com aviso na
  célula da comissão — nunca o número do indicador no lugar.
  *Tela:* no lugar de "todos × só este", o rodapé lista as COMISSÕES e os
  INDICADORES que os registros escolhidos afetam de fato. Quem diz é o servidor
  (`impact`, em `loadFactorDetail`): de que indicadores e comissões cada
  registro participa — derivado incluso, pela conta líquida — e onde conta hoje
  em cada um. O padrão marca as comissões e deixa os indicadores de fora (a
  meta não muda sem alguém marcar); voltar ao mês do registro marca tudo, porque
  desfazer é desfazer em todo lugar. Cada registro leva só os itens de que
  participa. *Gravação* (`applyRouteChanges`): mudar SÓ o indicador FIXA a
  comissão que o acompanhava onde ela estava, senão tirar a venda da meta
  tiraria o pagamento junto, calado; e escolha de comissão igual à do indicador
  é descartada (volta a acompanhá-lo). *Listagem:* registro trazido só pela
  comissão aparece no mês de destino com `origin`, fora da soma e da contagem do
  indicador, e o "Vale" segue quem paga. Na aba `Det-<Nome>` ele entra marcado
  "só na comissão, fora do subtotal".
  **Adicional da comissão (22/12/2026):** o registro sai da conta padrão da
  comissão e é pago numa linha própria, ao lado do bônus, com a conta e o motivo
  dele. Existe porque somar a venda trazida à base do bloco faz parecer que ela
  contou como as outras. Vive em
  `inputs.commissionExtras[blockId][recordId]` = `{ reason?, rate? }`, no
  lançamento de ORIGEM e SEMPRE junto do destino em `commissionRoutes` (é lá que
  está o mês; adicional do próprio mês grava o próprio mês). Só vale em comissão
  que multiplica registros (`commissionTakesExtra`: base = indicador, e não valor
  fixo); nas outras a tela não oferece a opção, ou avisa. *Roteamento:*
  `commissionRoute` devolve o registro em `extras`, e `routeSkipIds` o tira da
  base E da faixa por realizado do bloco. *Cálculo:* o engine mede cada um
  SOZINHO (um `runFactor` só com aquele id, com as condições do indicador e o
  crédito da pessoa; derivado relê as origens) e guarda o cru em
  `computed.extras` (`{ blockId, recordId, title, from?, amount, reason?,
  rate? }`). O `computeEntry` recebe essa lista no 8º parâmetro e paga
  `amount` × (`rate` própria ?? taxa da faixa do MÊS EM QUE É PAGO). Quem lê
  um lançamento tem de passá-la: sem ela o total sairia menor, calado
  (guarda estática em `model.test.ts`). *Totais:* total = indicadores + comissão
  + adicionais + bônus; `overrides.commission` troca só a comissão padrão e
  `overrides.total` vence tudo; na fórmula livre o adicional entra dentro de
  `comp:comissao`, e no espelho dentro de `rem_comissao` (senão base + comissão
  + bônus não fechariam com o publicado). *Exibição:* a frase sai só de
  `commissionExtraMemory`/`commissionExtraText` (`commission-label.ts`); grade
  com a coluna "Adicional" antes de "Bônus", que só existe em mês com adicional;
  cartões, PDF, CSV e planilha com uma linha por registro acima do bônus. Na
  planilha o kind é o `bonus` que já existia: não é preciso republicar o `.gs`.
  *Gravação:* o motivo tem até `MAX_EXTRA_REASON` caracteres, a taxa respeita os
  mesmos limites da faixa do plano, e campo que ninguém tocou mantém o que cada
  registro já tinha.
  **Indicador DERIVADO (27/11/2026):** `factor.realizedFrom = "indicators"`
  troca a origem do realizado — em vez de consultar registros, a `formula` do
  fator é uma conta de contexto "record" sobre o realizado EFETIVO (override
  ?? cru) de outros indicadores do MESMO plano (`comp:f:<id>:realizado`).
  Existe porque "tudo menos X" não se escreve com filtro: `neq` derruba as
  linhas com o campo VAZIO (centenas de vendas sem Fonte, toda a Venda Site),
  então "Vendas sem Outbound" é `[Vendas Totais] − [Vendas Outbound]`, e o
  Outbound conta no atingimento (gatilho = Totais) sem ser pago duas vezes
  (a tabela incide sobre o derivado, o Outbound tem bloco próprio). O engine
  NÃO consulta o derivado; `resolveDerivedRealized` (model.ts) o avalia em
  `computeEntry` ANTES do laço — logo vale em todo call site, tela e export.
  Origem null (falha/não consultada) deixa o derivado null, nunca "0" —
  senão o Outbound faltando seria pago pela tabela; o engine copia a falha da
  origem para `errors[derivado]`. Só indicador de REGISTROS é origem
  (`derivedFactorCatalog` — catálogo ÚNICO do editor e do savePlan; sem
  cadeia nem ciclo); o parse descarta fontes/condições/membro do derivado e
  NÃO rejeita refs (a régua com mensagem é o `validateCompPlanSave`; ref fora
  do catálogo só fica sem valor ⇒ null). No detalhamento, derivado LINEAR
  (só ± origens — `linearOriginCoefficients`) lista os registros das origens
  com o valor LÍQUIDO por registro (Σ coeficiente × valor; quem se anula — a
  venda Outbound em Totais − Outbound — sai); conta não linear (razão,
  constante) não tem registros e mostra `detailDerivedNote`. **Desmarcar é POR
  INDICADOR e o derivado é pela COMPOSIÇÃO (28/11/2026):** desmarcar a venda
  Outbound no Outbound fazia ela reaparecer no derivado (Totais − Outbound,
  paga pela tabela). A 1ª correção (desmarcado valendo para o lançamento
  inteiro) a tirava também do atingimento — errado. A regra certa: o
  desmarcado sai SÓ do indicador onde se clicou (`inputs.excluded[factorId]`;
  o "*" `EXCLUDED_ALL_KEY` gravado naquela versão é legado que vale para
  todos e o save o desfaz), e o derivado lê cada origem pelo recorte DELA com
  as escolhas DO DERIVADO (o que não conta e o que conta em outro mês) — o
  engine grava esse valor em `computed.realized[derivedOriginKey(D, O)]` (só
  consulta de novo quando as escolhas diferem, `sameRoute`; iguais
  reaproveitam). Desmarcar no Outbound tira a venda
  do pagamento de 50% e a mantém no atingimento de Totais, sem devolvê-la ao
  "sem Outbound"; override de uma origem também não vaza mais. No
  detalhamento a composição usa o valor CRU das origens e a marcação do
  próprio derivado. **Grade
  de Lançamentos objetiva (28/11/2026):** as colunas de cada indicador saem
  de `factorGridColumns` (`lib/comp/grid-columns.ts`, puro, por PLANO):
  Meta/Ating. só se ele tem peso, dispara faixa por atingimento ou a fórmula
  do total lê alvo/atingimento; Valor só com peso (ou a fórmula do total lê o
  valor); Remun. (faixa aplicada) + Recebe (o que os blocos pagam,
  `factorCommissionCell`) quando ele é BASE de comissão. A IA de
  remuneração recusa `formulaTexto` para derivado (o catálogo dela é o
  agregado). **Duplicar:** "Duplicar indicador" copia o rascunho com id novo e
  métrica AUTO; `duplicatePlan` copia o plano GRAVADO DESLIGADO (dois planos
  ativos com os mesmos membros pagariam em dobro) via `savePlan`, com
  `duplicatePlanConfig` (métricas AUTO — `goals` é por métrica, dividir a
  métrica faria a meta da cópia mudar a do original — e sem `presetKey`).
  **O recorte é por OPERANDO (correção de 16/08/2026).** A primeira versão
  montava UMA consulta por fator e errava por três motivos ao mesmo tempo:
  trazia todos os registros do responsável (as condições de um `SOMASE` ficavam
  de fora), enchia a lista de linhas "R$ 0,00" (registros com o campo agregado
  vazio, que o banco ignora) e às vezes devolvia "0 registros" com realizado
  positivo (operando com escopo de fonte ou campo `calculado_agg` aninhado, que
  agregam sobre uma base fora de `factor.sources`). A causa raiz é que o
  realizado nunca sai de uma consulta só: `runCalculatedWidget` decompõe a
  fórmula em operandos e dispara uma consulta por recorte distinto. Então
  `factorOperands` repete a MESMA sequência do choke point (`expandAggFormula`
  → `lowerSourceScopedOperands` → `basisKeysFor` →
  `basisMetric`/`parseCondBasisKey`) e `operandRecordQuery` monta, por
  operando: universo `factor.sources ∪ formulaScopedSources` — operando com
  escopo roda SÓ na fonte dele e janela pela coluna de data DELA
  (`scopedAuxPeriod`, o mesmo helper da perna auxiliar do engine) — e filtros
  na ordem `factor.filters` → membro → `condFilters` (SOMASE/predicado do
  escopo) → **campo preenchido**. Esse último recorte é lido do SQL da RPC, não
  inventado: `sum`/`avg` operam sobre `nullif(campo,'')::numeric` e
  `count(campo)` conta `nullif(campo,'')`, logo campo vazio não contribui;
  `count(*)` não filtra nada, porque ali o recorte É a linha. Registro com
  valor ZERO permanece na lista — ele conta na quantidade e soma zero, e
  escondê-lo faria a contagem listada divergir da oficial. Chaves de basis do
  mesmo recorte colapsam num operando só (uma MÉDIA emite `sum:` e `count:`
  sobre a mesma consulta e não deve virar dois blocos). Cada operando vira um
  bloco com subtotal próprio, e a **conferência só compara quando existe um
  número único a confrontar** (`listedForCompare`, preenchido apenas quando a
  fórmula é um operando puro: Σ para soma, contagem do recorte para contagem) —
  fórmula que combina operandos (ou bloco fundido pela engrenagem) simplesmente
  não exibe o confronto, em vez do alarme falso de divergência que a primeira
  versão produzia.
  **Memória de cálculo no lugar da prosa, e agrupamento configurável
  (17/08/2026).** A listagem certa ainda não dizia COMO aquilo vira dinheiro.
  O elo passou a ter um módulo puro só dele, `lib/comp/payout-math.ts`:
  `commissionRolesOf` acha os blocos que o fator dispara e/ou embasa (não
  existia helper fator → comissão), `tierLadder` devolve a escada COMPLETA de
  `resolveCommissionTiers` com a faixa aplicada marcada — as faixas NÃO
  alcançadas ficam visíveis, porque sem elas o valor pago parece arbitrário —
  e `unitValue`/`resolvedUnitValue` respondem quanto UMA unidade vale:
  `per_unit` paga o `amount` da faixa por unidade, `pct` paga a taxa, e um
  fator com peso vale `base × peso/100 ÷ alvo` por unidade de realizado. O
  módulo devolve `null` sempre que a relação NÃO é linear (cap/piso ATIVO,
  payout ou atingimento com override manual, alvo ausente, fator só-gatilho,
  comissão `flat`) — ali um "cada X vale Y" seria mentira, e "—" é a resposta
  honesta. Nada disso recalcula comissão: tudo deriva do breakdown que o
  `computeEntry` já produziu. Com isso a coluna de texto do detalhamento deixa
  de ser prosa: cabeçalho do fator leva a conta do payout
  (`factorPayoutFormula`), a escada aparece
  em uma linha por faixa e cada REGISTRO ganha a coluna "Vale (R$)" com sua
  contribuição. Quando as faixas são por ATINGIMENTO, a escada declara a
  **meta**: `commissionDetail` recebe o breakdown do fator-GATILHO e leva
  `triggerTarget`/`triggerRealized` ao detalhe, o que rende a linha "Meta de
  Reuniões: 20 · realizado 3 = 15%" (`detailTargetNote`) e o absoluto ao lado
  de cada degrau ("A partir de 50% (10)") — sem alvo apurado o degrau segue só
  no percentual, porque inventar o absoluto seria pior que omiti-lo. Antes a
  escada dizia "não alcançada" sem nunca revelar o alvo. A comissão aparece UMA vez, dentro do fator que a
  **dispara** (onde a escada explica o número dele); o fator que serve só de
  BASE não repete o bloco, e o bloco de nível de plano ficou como FALLBACK — só
  entra a comissão que nenhum fator exibiu, para ela nunca sumir da
  conferência. Antes saíam três cópias da mesma escada quando gatilho e base
  eram fatores distintos. A conferência virou numérica: realizado e somado lado a
  lado com `DETAIL_DIVERGE_MARK` discreto, e `detailReconcileNote`/
  `DETAIL_COMBINED_NOTE` saíram do módulo de frases.
  O **agrupamento dos blocos** é configuração POR PLANO
  (`config.detailGrouping.byFactor[factorId] = { into, folded }`: `into` é o
  bloco PRINCIPAL que recebe, `folded` são os operandos somados nele, e quem
  fica fora dos dois mantém bloco próprio; ausente = cada operando separado, o
  comportamento anterior). Ela é aplicada por
  `groupOperands`/`mergeOperandBlocks` DEPOIS da
  consulta — a fusão é de APRESENTAÇÃO: cada operando continua sendo
  consultado no próprio recorte (é assim que o cálculo funciona), só a
  exibição soma, e o confronto fica desligado. **As linhas colapsam por
  registro** (`collapseRowsByRecord`): como os operandos consultam os MESMOS
  registros mudando só o campo agregado, concatenar as listas fazia a mesma
  empresa aparecer uma vez por operando (uma linha de MRR, outra de
  Implementação, outra de Adicional). Agora é uma linha por registro com o
  valor somado das partes; o `total` conta registros DISTINTOS — só com a lista
  truncada ele volta a ser a soma das partes, porque aí o distinto do recorte
  inteiro não é conhecido — e a coluna "Operando" deixou de existir, já que a
  linha fundida não tem origem única. No lugar dela entrou **"Descrição"**: as
  parcelas do registro por CAMPO (`CompDetailRecordRow.parts` →
  `detailRowPartsNote`, "R$ 1.000,00 de Implementação + R$ 3.000,00 de MRR do
  contrato"), porque a coluna de valor mostra o rótulo do principal e o dinheiro
  pode ter vindo de outro campo. Parcela ZERO fica de fora — "R$ 0,00 de X" é o
  mesmo ruído que tirou os registros vazios da lista.
  **Operando sem registros não vira bloco:** o núcleo o descarta e sobe os
  avisos dele para o fator; quando nenhum sobra, `operands` fica vazio e os
  consumidores emitem UMA declaração de vazio do fator — em vez de um
  "· 0 registros no recorte" por soma. O bloco fundido herda o rótulo e a coluna de valor do
  principal e marca `mergedFrom` — o sinal de fusão para os consumidores, que
  antes comparavam o rótulo com um texto fixo. O Σ só vira número único quando
  as partes compartilham unidade: dobrar uma contagem numa soma em R$ produz
  `sumParts` (as parcelas à vista), nunca um total que soma laranja com banana.
  **Conserto de 17/08/2026:** a primeira versão gravava
  `separateByFactor` (quem tem bloco próprio) e juntava os DEMAIS entre si —
  o que num fator de 2 operandos nunca fundia nada: desmarcar um deixava um
  sobrando (grupo de um = o próprio bloco) e desmarcar os dois esvaziava a
  lista, que o save descartava por não distinguir "vazio" de "sem config". Daí
  a regra dura de hoje: entrada sem nada dobrado CAI, no parse e no save. O
  formato legado segue lido e é convertido em `resolveFactorGrouping` (não no
  parse — só ali existe a lista de operandos), com o não-listado dobrando no
  primeiro listado, que é o que o usuário esperava ao desmarcar. A cláusula no `parseCompPlanConfig` é LENIENTE por
  decisão — chave de fator órfã ou lista inválida some e o config segue vivo,
  porque perder a preferência de exibição não pode derrubar um plano — e o
  `save()` do plan-editor RE-EMITE a chave: o save grava o objeto PARSEADO, e
  sem isso a config sumiria no primeiro save do editor (a mesma armadilha do
  `presetKey`). A UI é uma engrenagem no `CompPlanCard`, via prop OPCIONAL
  `onOpenGrouping` (ausente = card idêntico, mantendo a visão do vendedor
  limpa), abrindo o `comp-grouping-dialog.tsx`; as chaves dos operandos vêm do
  servidor pelo MESMO `factorOperands` que monta os blocos (`loadPlanOperands`),
  nunca adivinhadas pelo cliente — senão o que se marca não seria o que se vê. No payload, `details` leva uma aba por colaborador e `links`
  (paralelo às rows) o NOME da aba alvo — o `gid` só existe dentro do Apps
  Script, então a fórmula `=HYPERLINK("#gid=…")` é montada LÁ, o que obriga o
  script a rodar em DUAS PASSADAS (cria/limpa tudo, colhe os ids, depois
  escreve). O nome vem de `detailTabName` (puro e determinístico — o cliente
  chega aos mesmos nomes que o servidor); a action monta a matriz no
  SERVIDOR (os registros não existem no cliente), anula link sem aba
  correspondente e degrada BEST-EFFORT: falha ou teto ⇒ a planilha do mês sai
  assim mesmo, com aviso. Abas `Det-*` fora do payload são APAGADAS a cada
  export (só com payload v3 — um ticket v2 em trânsito não varre o que não
  conhece), e o bloco de cada pessoa passa a abrir/fechar visualmente
  (`memberTotal` agora SEMPRE emitido; com um único plano ele substitui o
  `blockTotal`; 2 linhas `blank`; fundo, borda e altura no `.gs` v3.0).
  Frases do detalhe nascem em `commission-label.ts` com prefixo
  `detail*`/`DETAIL_*` (não `sheet*`: são compartilhadas pelos dois
  consumidores). O botão de export SAIU da tela do vendedor — a RLS de
  `records` dele não alcança registros de fator casado por `memberField` e o
  detalhe sairia silenciosamente parcial (o valor `minha` segue no contrato e
  na constraint por causa dos `comp_sheet_links` já gravados). Fiscalizado
  por `lib/comp/sheets-export.test.ts`
  + `lib/comp/detail.test.ts` + `lib/comp/payout-math.test.ts`
  + `tests/apps-script-sheets.test.ts` (o `.gs`
  rodado num `vm` com stubs do SpreadsheetApp — é a única cobertura possível
  de um script que só existe publicado) + `lib/export/comp-sheet.test.ts` +
  `lib/export/comp-detail-sheet.test.ts` + os pinos do CSV em
  `lib/export/comp.test.ts` + casos de botão/gatilho nos testes das telas.
- **Critério de crédito por membro (28/09/2026).** O recorte de membro de um
  fator deixou de ser sempre "os registros do membro": `factor.memberCredit`
  (id CANÔNICO → modo; ausente = próprio + equipe, byte-idêntico) escolhe,
  POR MEMBRO dentro do indicador, entre `all` (sem filtro de membro — valem só
  `factor.sources`/`factor.filters`; ex.: gestor que ganha sobre 100% do que
  qualquer pessoa ou canal vendeu), `unassigned` (só registros com o campo de
  crédito — Responsável ou `memberField` — vazio) e `own_and_unassigned`
  (próprio + equipe SOMADO aos vazios). `memberScopeFor`
  (`lib/comp/engine.ts`) devolve o recorte como ALTERNATIVAS DISJUNTAS de
  filtros; o vazio é `is_null` e, em `custom:`, também `eq ""` (o texto vazio
  do jsonb). Como o filtro do RPC só faz E, a UNIÃO é resolvida no choke
  point: `runCalculatedWidget` aceita `filterAlternatives`, resolve a basis
  (principal e de comparação) uma vez por alternativa e a dobra com
  `foldBasis`. A basis só tem chaves `sum:`/`count:`/`aggif:` (MÉDIA vira
  sum+count), todas aditivas, então o resultado é exato até em fórmula com
  divisão (Σnum/Σden — somar os resultados por alternativa daria a soma das
  razões, errado); chave nula em qualquer perna anula a chave. Base manual é
  preenchida uma vez, depois do fold. O detalhamento usa o MESMO
  `memberScopeFor`: `operandRecordQuery` devolve uma config por alternativa,
  as listas se juntam e as contagens somam, com o aviso `detailCreditNote`
  (o de equipe só nos critérios que a usam). O plan-editor mostra
  "Crédito por membro" (critério + equipe) e RE-EMITE `memberCredit`.
- **Match de membro por campo, alvo padrão e alvo em moeda (31/07/2026).**
  Três extensões POR FATOR, todas resolvidas no engine/modelo (RPCs
  intocados): (a) `factor.memberField` (ref de campo texto/seleção, ex.
  `custom:sdr_reuniao`) troca o filtro injetado do recompute por
  `<campo> in (display_names do grupo canônico do membro)` — `memberFilterFor`
  no engine monta o CONJUNTO DE NOMES (canônico + apelidos, inativos
  inclusos, via `expandResponsibleIds` + nameById de TODOS os responsáveis);
  match exato (`in`, sem `_ci` — os dois lados vêm dos nomes do
  Bitrix/responsáveis); membro sem nome ⇒ `errors[fid]` (célula isola, NUNCA
  consulta sem filtro); `expandResponsibleFilters` segue exclusivo do
  `responsible_id`, intocado. O `savePlan` valida o ref contra
  `buildAvailableFields` (numérico/data/sintético/agregado recusados). (b)
  `factor.defaultTarget` = alvo FALLBACK quando não há linha de `goals` p/
  membro×mês (meta "por sub-operação"). `factor.memberTargets` (id CANÔNICO →
  alvo, 26/11/2026) é a meta padrão POR MEMBRO, editada no plano ("Meta por
  membro"): efetivo = `goals ?? memberTargets[membro] ?? defaultTarget`;
  digitar na célula grava goal (override durável do mês), limpar DELETA e
  volta ao padrão; `CompFactorBreakdown.targetSource`
  ("goal"|"member"|"default"|null) alimenta o itálico/tooltip da grade; nenhum
  dos dois padrões vira linha de goals, e o save do plan-editor RE-EMITE
  `memberTargets` (regra do presetKey). (c)
  `factor.targetCurrency` (`^[A-Z]{3}$`, habilitada em `currencies`) = moeda
  em que alvo/defaultTarget são DIGITADOS; a conversão a BRL acontece NA
  LEITURA: os callers resolvem `targetRates` (moeda → R$/un. no trimestre do
  fim do mês — `resolveTargetRates` no recompute;
  `loadTargetRatesForConfig` com fast path sem consulta p/ plano só-BRL em
  deriveTotal/publish/pages) e passam o 7º arg do `computeEntry` (que segue
  PURO); taxa ausente ⇒ `targetBRL` null + atingimento null +
  `targetRateMissing` (erro visível na grade/vendedor — NUNCA converter 1:1).
  O realizado já era convertido a BRL pelo choke point (moeda `fixed BRL` +
  rates) — nada muda nele. Grade/vendedor exibem o alvo na moeda digitada com
  o convertido no tooltip ("mostrar os dois"). `config.presetKey` (identidade
  de plano criado por preset — §4.7) é parseado explicitamente e RE-EMITIDO
  pelo save do plan-editor.
- **Condições do recorte por fator (01/08/2026).** `factor.filters`
  (WidgetFilter[], "Condições do recorte" no plan-editor) é o recorte
  configurável do realizado — ex.: gatilho de reuniões contando SÓ as de uma
  origem, sem código novo; um fator de peso 0 com recorte próprio serve de
  gatilho dedicado de comissão. O recompute o aplica ANTES do filtro de
  membro, na MESMA chamada `runCalculatedWidget`
  (`[...(factor.filters ?? []), memberFilter]` — pipeline completo: tokens de
  data, nome→id de FK, canon, fontes-alvo e as pernas auxiliares de operando
  escopado, que também recebem os filtros do widget). Parse do model
  FAIL-CLOSED e restrito aos 10 operadores de UI de `FILTER_OPS` (nunca lista
  paralela; internos `eq_ci`/`*_num` rejeitados), `in` normalizado p/ array
  de strings (string legada com vírgulas aceita), op sem valor perde o valor,
  `sources` POR-FILTRO é DESCARTADO (o universo da consulta é
  `factor.sources`) e teto `MAX_FACTOR_FILTERS`. O `savePlan` valida campo
  contra `buildAvailableFields` (sintético/agregado recusados) e exige valor
  nos ops com valor; `operation_id` é PROIBIDO (coluna derivada possivelmente
  NULL — a tradução viva de operação do §4.10 não passa pelo recompute;
  filtre por responsável ou campo do registro). O save do editor RE-EMITE os
  filtros (regra do presetKey — sem isso o round-trip os destruiria) e a
  prévia da fórmula os aplica; valor de relação grava NOME
  (`FilterValuePicker` storeAs "label", resolvido em runtime — §4.10),
  etapa/seleção gravam o rótulo.
- **Validação por fator no save (02/08/2026).** O `save()` do plan-editor
  valida a identidade básica de CADA fator com mensagem própria ANTES de
  montar o config — nome vazio, peso vazio (a mensagem diz que 0 vale: fator
  só de gatilho/base de comissão) e fórmula vazia; antes, esses três morriam
  no parse fail-closed do `savePlan` com o genérico "Configuração do plano
  inválida." (o sentinel `weightPct: -1` foi removido; o parse do servidor
  segue como muralha, nunca como UX). No servidor, o `savePlan` também
  rejeita campo de membro que não existe em NENHUMA fonte EFETIVA do fator —
  `memberFieldSourceError` (`lib/comp/member-field.ts`), helper puro sobre
  `formulaSourceKeys` (`lib/widgets/fields.ts`, o MESMO coletor interno do
  `source` efetivo — nunca coletor paralelo): fontes efetivas =
  `factor.sources` ∪ fontes tocadas pelos operandos da fórmula (fatores do
  preset usam `sources: []` + refs `@fonte`); sub-fonte conta pelo
  record_type da PAI; presente em ALGUMA fonte passa (perna sem o campo não
  credita ninguém — design aceito, ex. SDR Responsável × Vendas Site);
  fail-open sem fontes resolvíveis ou campo sem applies_to. Motivação: campo
  de texto de OUTRA fonte (ex. "SDR da Reunião", de lead, num fator de
  vendas) era aceito, salvava e computava 0 em SILÊNCIO para todo membro.
- **Vigência do plano e meta em período (03/12/2026).** `config.vigencia:
  {from?, to?}` ("YYYY-MM", inclusivos, meses de LANÇAMENTO; ausente = todo
  mês) é o que permite à MESMA pessoa/grupo ter planos diferentes em meses
  diferentes e registrar o passado por outro critério sem reescrever o
  presente: cada plano guarda a própria config e só entra nos meses que cobre
  (`planCoversMonth`, `lib/comp/model.ts` — dono único; parse fail-closed,
  from > to é erro). Filtra a Visão geral, o ramo do vendedor e o detalhamento
  (`loadCompDetail`); Recalcular/Publicar fora da vigência são RECUSADOS (o
  passado por outro critério = plano novo com a vigência dele). Sem migração
  (jsonb); o save do editor RE-EMITE a chave (regra do presetKey). Vigências
  sobrepostas são legítimas (grupos distintos). A meta já era linha de `goals`
  por membro × mês; `saveTargetRange` só a grava numa faixa de meses chamando
  `saveTarget` por mês (dono único da conversão apuração/goals/re-derive),
  pulando meses fora da vigência (teto 36). Duplicar plano continua gerando
  chaves de meta AUTO (metas não vazam entre planos). Fora do v1: contrato da
  IA (`plano.vigencia`).
- **Apuração sobre o mês anterior (31/07/2026).** `config.apuracao:
  "mes_anterior"` faz o lançamento do mês M (pagamento) apurar
  realizado/metas/taxas sobre M-1 — caso Zapper: a variável paga em Julho
  refere-se a Junho; os 5 planos do preset nascem com a chave e plano NOVO no
  editor default a ela (o parse NORMALIZA `"mes_corrente"` para ausência —
  ausente = mês do lançamento, compat). Contrato ANTI-DUPLA-CONVERSÃO:
  `year`/`month` em toda assinatura pública é SEMPRE o mês do LANÇAMENTO; o
  deslocamento acontece via `apuracaoRef` (helper puro do model, rollover de
  janeiro) DENTRO de `loadTargetsByMember`/`loadTargetRatesForConfig` e nos
  pontos únicos `monthPeriod` do `recomputePlanMonth` e key de goals do
  `saveTarget` (a célula de alvo do lançamento M edita a meta de M-1 — mesma
  linha que a área Metas mostra em M-1) — call site NUNCA passa mês já
  deslocado (`rederiveEntryTotal`/`deriveTotal`/`publishMonth` seguem falando
  M; o loader desloca de novo lá dentro — deslocar no caller leria M-2).
  Identidade da entry (`period_year/month`), leitura/insert de entries e o
  espelho (`closed_at`/título = mês de PAGAMENTO) ficam em M. O recompute
  carimba a janela apurada em `computed.ref` ({year, month} — snapshot legado
  sem a chave: a UI deriva do config); grade/vendedor exibem o badge
  "Apurado sobre <mês>" e o save do editor RE-EMITE a chave (regra do
  presetKey). Planos já criados NÃO são alcançados pelo ensure do preset —
  backfill via SQL (PR da entrega).
- **Fórmula livre de total.** `config.totalFormula` avalia por
  `evaluateFormula` sobre o mapa `comp:*` montado em `computeEntry`
  (`comp:f:<fid>:realizado|alvo|ating|valor`, `comp:base`, `comp:bonus`,
  `comp:fatores`, `comp:comissao` quando há comissão) — variáveis JÁ efetivas
  (overrides aplicados = sincronia total). Catálogo/validação em
  `compOperandCatalog` + kind "record" (módulo único; SOMASE proibido com
  mensagem própria). Resultado não-numérico ⇒ total null ("—" + aviso;
  Publicar pula a linha). `overrides.total` vence os dois modos.
- **Publicar (espelho em Base).** `publishMonth` materializa 1 registro por
  responsável×mês numa base manual "Remuneração" (`lib/comp/mirror.ts`:
  `data_sources` key `remuneracao` com sufixo em colisão global, ponteiro em
  `sync_config` 'remuneracao_mirror', field defs fixas `rem_base`/`rem_bonus`/
  `rem_comissao`/`rem_atingimento`/`rem_plano` com
  `editable_by_roles: ["admin"]`; `rem_comissao` fica vazio em plano sem
  comissão — nunca 0 fabricado; `rem_atingimento` é média ponderada pelos
  pesos e cai em média SIMPLES quando TODOS os pesos são 0 — planos
  só-comissão do preset Remuneração Variável). A escrita
  é SÓ por `createRecord`/`updateRecord` com o client RLS do admin (invariante
  25) — `core__value` = total, `core__closed_at` = último dia do mês
  (`YYYY-MM-DD`; o `coerceCore` ancora em Brasília — invariante 11),
  `responsible_id` canônico. Dedup por `comp_entries.mirror_record_id` (FK
  `on delete set null` ⇒ registro apagado à mão é recriado no próximo
  Publicar); NUNCA por `source_id` (o ramo manual da RLS exige null). Todos os
  widgets/dashboards funcionam sobre a base sem código novo; a visibilidade do
  vendedor segue a RLS normal de `records` (sem `view_all_records` vê só as
  próprias linhas — consequência deliberada de publicar).
- **Acesso.** `AREA_GATES.remuneracao = {}` — a page ramifica: admin gere;
  demais papéis veem "Minha remuneração" (read-only). RLS: `comp_plans` select
  org-wide (o vendedor precisa do DESENHO do plano; org que considere a base
  default sensível deixa-a nula e digita por pessoa); `comp_entries` select =
  admin OU `responsible_id in (select auth_responsible_ids())` (grupo
  canônico, 0101); escrita admin-only nas duas. Tabelas raiz org-scoped com
  carimbo na action (padrão 0111); fora de `PASSTHROUGH_TABLES`.
- **Recurso SOB DEMANDA por org (0114, 31/07/2026).** A Remuneração é config
  CUSTOM feita sob demanda (Zapper): `org_features` (uma linha por org, jsonb
  `{"remuneracao": true}`; select p/ membros, ESCRITA service-role-only) +
  catálogo/parse fail-closed em `lib/config/org-features.ts` (sem linha/chave
  = OFF; só `true` literal liga). O gate vive em `lib/auth/access.ts`
  (`AREA_FEATURES`): feature-off vence TUDO — inclusive override allow —
  na page (`requireSettingsArea`/`checkSettingsArea`), na ESCRITA
  (`isSettingsAreaDenied`), no card/sub-aba de Operação
  (`allowedOperacaoCards` via `checkSettingsArea` — desde 05/08/2026 a
  Remuneração vive em `/operacao/remuneracao`, fora do settings layout) e na
  matriz de Acessos (linha some). O preset "Remuneração Variável" carrega
  `requiresFeature: "remuneracao"` (`PresetDashboard`): some da lista de
  Presets, `applyPreset` barra com erro amigável e `generatePresets` PULA —
  os dois caminhos são alcançáveis por action direta, o filtro da lista não
  basta. Habilitação SÓ pelo console `/owner` (toggle por org →
  `setOrgFeatureAction`, requireOwner + service role; org_admin NUNCA se
  auto-habilita). Desligar o feature esconde área/preset e barra escrita —
  NUNCA apaga nem esconde dados (planos/entradas/espelho seguem com a RLS da
  0112; a Zapper é semeada ON na própria migração). Precedência completa
  documentada: feature-off > deny > allow > gate de papel.

Testes: `lib/comp/model.test.ts` (parse fail-closed, precedência de overrides,
cap/floor, fórmula livre, catálogo comp:*, faixas de comissão — seleção `>=`,
membro > plano, comp:comissao sem soma automática), `lib/comp/engine.test.ts`
(1 RPC por célula com canon expandido, alvos de goals dobrados, update nunca
toca inputs, erro isolado, total por membro com tabela própria),
`lib/comp/mirror.test.ts` (builders do form, rem_comissao) e
`lib/metas/upsert.test.ts` (find-then-update, registry). Ver invariante 26.

**Validação do save extraída (08/09/2026).** As checagens de `savePlan`
(rótulos de fator únicos, bounds de peso e de faixa, `factor.sources` ⊆
catálogo, `memberField` textual e da fonte certa, `operation_id` proibido nos
`filters`, fórmula pelo catálogo agregado real, moeda habilitada, resolução do
sentinela `metricKey: "__auto__"`) moravam INLINE na action, misturadas com a
escrita. Foram para `lib/comp/plan-validate.ts`
(`validateCompPlanSave(supabase, orgId, {name, config})`), que devolve a config
com `metricKey` resolvido + os `metricDefs` do registry. O `savePlan` chama o
módulo e segue sendo a MURALHA — nada é escrito sem passar por ele.

O motivo é a regra do §4.17: o parse fail-closed de `model.ts` é muralha
ESTRUTURAL contra jsonb adulterado, mas desconhece o banco — e devolve sempre
"Configuração do plano inválida", inútil para um laço de autocorreção. Um
segundo consumidor (a prévia do assistente de IA de remuneração) teria de
repetir as checagens, que é a régua paralela que a invariante 25 proíbe.
Precedente literal: `PROFILE_OPS`/`NO_VALUE_OPS` de
`lib/config/operation-profile.ts`. Na mesma extração, os bounds viraram
constantes EXPORTADAS (`MAX_ABS_VALUE`, `MAX_WEIGHT_PCT`,
`MAX_TIER_ATTAINMENT_PCT`, `MAX_TIER_RATE_PCT`, `AUTO_METRIC_KEY`) — o SPEC da
IA vai derivá-los, e o teste de paridade precisa de algo a fiscalizar.

Fiscalizado por `lib/comp/plan-validate.test.ts` (fake client fail-closed, sem
banco). Para que um módulo `server-only` fosse exercitável, o Vitest passou a
aliasar `server-only` para um stub vazio (`tests/setup/server-only.ts`): o
pacote real é guarda do BUNDLE client, aplicada pelo `next build` — sob Node
ele só empurrava o código a largar a marca para virar testável.

O segundo consumidor chegou junto: o escopo `remuneracao` do painel de IA da
Operação (§4.22) usa o MESMO módulo — o contrato só traduz nomes e texto de
fórmula para uma config completa, e escreve por `savePlan`/`saveTarget`.

### 4.19 Mapeamentos de valores (de-para, 0117 — 07/08/2026)

Substitui os caches "Map Cargos"/"Map Segmentos" do dashboard antigo em Apps
Script: um **domínio** liga um campo CRU de uma base aos campos ALVO derivados,
e a tabela `value_mappings` guarda as entradas do de-para (unicidade por
`organization_id + domain + raw_norm`; `raw_norm = lower(trim(valor))` —
byte-igual à chave do cache antigo).

- **Domínios em CÓDIGO** (`lib/mappings/domains.ts`, puro): hoje `cargo`
  (`custom:cargo` do Meetime → `cargo_area` + `cargo_nivel`) e `segmento`
  (`custom:segmento` → `segmento_classificado`), ambos na base
  `meetime_outbound`. Valor sem entrada (ou vazio) recebe o fallback
  `"Não Classificado"`; só o valor NÃO-vazio sem entrada é PENDÊNCIA. O
  planejamento (`planMappingWrites`) é puro e devolve só DIFERENÇAS —
  aplicar N vezes não reescreve nada.
- **Aplicação = ESPELHO DERIVADO** (`lib/mappings/apply.ts` —
  `applyValueMappings`, service role com org EXPLÍCITA em toda consulta):
  merge em `custom_fields` com carimbos `field_modified_at[campo]` +
  `locally_modified_at` (protege do re-import/reconcile), SEM audit/webhook
  (mesma família da alocação-como-campo), mock nunca recebe escrita, UM
  `recalcFormulaFieldsForRecords` ao final. Os campos alvo são
  `field_definitions` locais (texto) garantidos por `ensureMappingFields`
  (ensure-if-absent). RPCs de widget INTOCADOS — o de-para nunca desce ao SQL
  das consultas.
- **Notificação por TAREFA** (`lib/mappings/notify.ts` — `syncUnmappedTasks`):
  UMA tarefa aberta por domínio, criada em nome do org_admin
  (`created_by` = admin ⇒ só ele a vê no sino, `notifyMeFilter`); pendência
  nova ATUALIZA a descrição; zero pendências AUTO-COMPLETA; webhooks
  `task.*` emitidos à mão (insert cru não passa pelas actions). Textos puros
  em `lib/mappings/messages.ts`.
- **Hooks**: caudas do import CSV (`finalizeCsvImport(recordType)`) e da rota
  `/api/ingest/[source]` chamam `maybeApplyMappingsAfterImport` (best-effort,
  nunca lança) quando o `record_type` pertence a um domínio; as actions da
  página reaplicam o domínio tocado a cada edição.
- **UI**: card de Operação org-específico `/operacao/mapeamentos` (feature
  `mapeamentos` em `org_features`, área `mapeamentos` com gate admin —
  precedência feature-off > deny > allow > papel). Página lista pendências
  (com classificação inline), mapeamentos (busca/edição/exclusão) e "Aplicar
  agora"; loaders em `lib/mappings/overview.ts` (client do usuário, RLS).
  **Save em background coalescedor (08/08/2026)**: o gestor
  (`mappings-manager.tsx`) segue o padrão `useBackgroundSave` do §4.10 — sem
  transition global: "Mapear"/editar/adicionar/excluir aplicam o otimista na
  hora (pendência some da lista; revert granular por linha + toast na falha)
  e uma fila COALESCEDORA por domínio junta os saves em sequência numa única
  chamada `saveMappings` (action em LOTE: UM upsert + UMA reaplicação;
  flushes/tarefas do mesmo domínio se ENCADEIAM — nunca duas reaplicações em
  paralelo, o que duplicaria varredura e deixaria `syncUnmappedTasks` gravar
  pendência stale). O botão **"Mapear preenchidos (N)"** salva todas as
  pendências com rascunho válido de uma vez pela mesma fila (⇒ mesma chamada
  única). As 3 actions ganharam opt-out `{ revalidate: false }` (o cliente
  reconcilia pelo refresh debounced do hook). Fiscalizado por
  `components/operacao/mappings-manager.test.tsx`.
- **Seed**: `supabase/apply/seed-value-mappings.sql` (importado dos CSVs do
  dashboard antigo; `on conflict do nothing` — nunca sobrescreve edições).
- **Classificação AUTOMÁTICA (07/08/2026)**: o registry ganha `suggest` por
  domínio (port FIEL do classificador V5 do Apps Script —
  `lib/mappings/classify/cargo.ts` com keywords 40% + contexto 50% + padrões
  10% + 24 overrides + nível hierárquico; `segmento.ts` com pesos/exclusões
  + tech verticals + genéricos) e `options` por target (categorias
  canônicas). Na aplicação, valor sem entrada passa pelo sugestor EFETIVO
  (varredura leve `collectRawValues` + `autoClassifyValues` puro): resultado
  classificável vira entrada **`origin='auto'`** (0118 — upsert
  `ignoreDuplicates`, nunca sobrescreve manual/seed/IA) e a pendência fica só
  com o que a heurística não resolveu — mesmo comportamento do Apps Script,
  que gravava o cache automaticamente. `origin`
  (`manual|seed|auto|ai`) é informativa (badge na página) e nunca muda o
  lookup. Paridade com o legado pinada em
  `lib/mappings/classify/classify.test.ts` (casos reais do cache).
- **Motor APRENDIDO (banco de palavras — genérico p/ qualquer domínio)**:
  `lib/mappings/classify/learned.ts` constrói um índice token → categoria a
  partir das PRÓPRIAS entradas do domínio (`buildWordBank`) e sugere por
  votos ponderados pela PUREZA do token com thresholds conservadores
  (`MIN_EVIDENCE`/`MIN_PURITY`/`MIN_SINGLE_TOKEN_COUNT` — sem confiança ⇒
  pendência, nunca chuta; match exato por norm vence). O sugestor EFETIVO é
  `composeSuggester(domain, index)` (domains.ts): classificador ESPECÍFICO
  (V5) primeiro, banco aprendido como fallback — e como ÚNICO motor de
  domínio novo SEM classificador codificado. É a RETROALIMENTAÇÃO: cada
  correção manual/IA ensina a rodada seguinte (pinado em
  `learned.test.ts`). Domínio futuro de reclassificação = entrada no
  registry, zero código de classificação.
- **Domínios DINÂMICOS (0119 — 07/08/2026)**: a tabela `mapping_domains`
  guarda domínios criados pela UI (aba **Campos → Reclassificações**) — a
  LINHA é o registry do domínio: `key` (= `value_mappings.domain` das
  entradas; passa no MESMO check de slug da 0117), bases raiz
  (`record_types`), campo cru (`raw_field_key`, check de slug como defesa —
  o valor é interpolado em select PostgREST) e `targets` jsonb
  (`fieldKey`/`label`/`options` canônicas — nunca lista paralela). O registry
  EFETIVO em runtime é **código ∪ banco** (`lib/mappings/registry.ts` —
  `loadMappingDomains(db, orgId)`, org SEMPRE explícita; parse FAIL-CLOSED
  linha a linha, malformada é ignorada com aviso; colisão de key: código
  VENCE, e a action de criação também barra). Domínio dinâmico NÃO tem
  classificador codificado — o motor aprendido é o único sugestor dele.
  Consumidores (apply/overview/notify/actions/IA) recebem os domínios JÁ
  carregados — `messages.ts`/`notify.ts` recebem rótulos/domínios por
  parâmetro, nunca resolvem `MAPPING_DOMAINS` por conta. CRUD nas actions da
  aba (`app/(app)/campos/reclassificacoes-actions.ts` — gate admin + área
  `mapeamentos`; key IMUTÁVEL na edição; alvo homônimo existente precisa ser
  texto; máx. 3 targets; salvar aplica na hora): excluir domínio EXCLUI as
  entradas do de-para e fecha a tarefa de pendências, mas PRESERVA os campos
  alvo e os valores já materializados (padrão "desligar nunca apaga dados").
  A aba carrega o overview LAZY (1ª ativação) e some com a área/feature
  negada (slot opcional, padrão da aba Moedas). RLS: select da org, escrita
  admin; NUNCA policy anon.
- **Export do domínio p/ trabalho externo** (`lib/mappings/export.ts`, puro):
  CSV = TEMPLATE das pendências (`valor;<fieldKeys>` com saídas vazias —
  byte-compatível com `csvToClassifyJson`, o arquivo preenchido cola de volta
  no assistente) e JSON = dump de trabalho (categorias aceitas + mapeados
  como exemplos + pendências). Round-trip pinado em
  `lib/mappings/export.test.ts`.
- **Dropdowns**: os inputs de classificação usam `<Input list>` + `datalist`
  (padrão do repo — sugestão + valor livre) com `optionsByTarget` do
  overview = canônicas do domínio ∪ valores já usados nas entradas.
- **Assistente de IA "Classificar com IA"** (padrão §4.17; modelo
  manage-operations): contrato `mapeamentos-classify` v1
  (`lib/import/mappings/{types,validate,instructions}.ts` — valor DEVE ser
  um pendente, categorias DEVEM ser as aceitas, teto por resposta, mensagens
  pt-BR que guiam o laço; SPEC derivado das constantes e fiscalizado por
  `instructions.test.ts`); core `lib/ai/classify-mappings.ts` com as 4
  funções do padrão (gate admin + área `mapeamentos`; apply RE-VALIDA com
  contexto fresco, grava `origin='ai'` pelos mesmos upserts da página e
  reaplica o domínio + tarefas); UI `mappings-ai-sheet.tsx` com prévia
  **EDITÁVEL** (datalist por target + remover item) e o fluxo copiar-prompt
  → colar-JSON (funciona SEM IA configurada). No fluxo COLADO, a resposta
  também pode vir em **CSV** (`valor,<campos>` — fieldKey ou rótulo no
  cabeçalho): `lib/import/mappings/csv.ts` converte ao MESMO contrato antes
  do validador (nenhuma regra duplicada); o laço do chat interno segue
  JSON-only.

O preset **"Outbound — Pré-Vendas"** (`lib/presets/outbound.ts`) consome os
campos derivados na aba Perfil e porta as regras de jul/2026+ do dashboard
legado: RR/RQ = leads Bitrix com `custom:fonte = "Outro"` alocados pela Data
Reunião ≥ 01/07/2026 (subs `ob_rr`/`ob_rq`; `ob_noshow` pela mudança de etapa
— o Bitrix não preenche DR no no-show), funil/perfil/esforço sobre a base
`meetime_outbound` (sub `ganhos_meetime` compartilhada com os dashboards
feitos à mão), tier por `Quantidade de contas` (campo calculado
`tier_contas`), origem da reunião via `match:meetime_outbound:…` (regra de
match "Meets Outbound") e meta mensal na chave `rq_outbound` do registry.
Testes: `lib/mappings/domains.test.ts` (catálogo, normalização, plano
idempotente, mensagens), `lib/mappings/registry.test.ts` (parse fail-closed,
merge código ∪ banco), `lib/mappings/export.test.ts` (round-trip do CSV
template) e `lib/presets/outbound.test.ts` (estrutura, regra jul/2026 pinada,
fórmulas validadas nos catálogos reais). Ver invariante 28.

### 4.20 Dimensão condicional (`Dimension.caseFormula` — 07/08/2026)

Uma dimensão de widget AGREGADO pode carregar uma **expressão condicional**
(fórmula `SE`/`E`/`OU` do avaliador único de `lib/records/formulas`) que
reclassifica os valores em rótulos e agrupa por eles — ex.:
`Se([Fruta]="Mamão";"Doce";Se([Fruta]="Pera";"Dura";"Outros"))`. É a versão
"ad-hoc, só de exibição" do de-para do §4.19 (que MATERIALIZA campos): nada é
gravado em registro — a reclassificação vive na config do widget e resolve em
runtime. **100% engine, RPCs intocados** (não aciona a invariante 1):

- **Helpers ÚNICOS** em `lib/widgets/case-dim.ts` — gates
  (`caseDimActive`/`dimNeedsCaseFold`/`dimNeedsCaseExpand`), avaliação
  (`caseDimValue` — coerção numérica do texto cru do RPC, espelho da
  semântica `*_num`; resultado `null` — SE sem "senão", ref ausente —
  PRESERVA o valor cru; booleano vira "VERDADEIRO"/"FALSO") e o plano de
  expansão (`planCaseExpansion`). Engine, bucket-merge, UI e validador de
  import derivam TODOS daqui — nunca duplique os gates.
- **Mecanismo SIMPLES** (refs SÓ do próprio campo da dim): o RPC agrupa pelo
  valor cru como hoje e `mergeRowsByBucket` funde valor→rótulo na MESMA
  passada dos buckets custom/apelidos (`caseIdx` — fold pelo
  `foldRowGroup`, métricas/`__money`/basis das calculadas).
- **Mecanismo ROBUSTO** (refs de MAIS campos — `E`/`OU` entre campos): o
  engine troca o payload de dims de TODOS os RPCs da rodada
  (principal/aux monetária/pernas por métrica/comparação) pelas dims CRUAS
  expandidas (`planCaseExpansion` — o campo da dim + as refs extras) e
  `contractCaseRows` (bucket-merge) contrai as linhas de volta ao shape da
  config ANTES do merge por bucket, avaliando a expressão por TUPLA de refs
  e fundindo os grupos que caem no mesmo rótulo. Os laços de tupla da rodada
  (bdMap, pernas, condValueByKey) usam `rpcDims.length` — as linhas cruas
  têm as colunas expandidas.
- **Exclusões**: mutuamente exclusiva com `transform`/`dateAgg` (com eles
  presentes a expressão fica INERTE — `caseDimActive` — nunca meio-aplicada);
  proibida em campo de data/relação e com refs de data/relação/`today` na
  expressão; fora do escopo: modo lista, kanban. A UI (`DimensionRow`, seção
  recolhível "Expressão condicional") só oferece quando capaz, limpa a
  expressão ao trocar campo/formato (nunca fica órfã) e exibe aviso com
  "Limpar" para expressão órfã vinda de JSON antigo; só fórmula VÁLIDA
  persiste (FormulaEditor + `validateFormulaForContext`, contexto record).
- **Import/export da IA**: a dim aceita `case_formula_text` (texto estilo
  planilha, preferido) OU `caseFormula` tokens (round-trip do export);
  incompatibilidade remove com AVISO (padrão closedWeek) e o SPEC documenta
  como ponto MANUAL da seção Dimensões (chave de DIMENSÃO — fora dos
  dicionários de settings-docs).

Testes: `lib/widgets/case-dim.test.ts` (gates, avaliação, fold, expansão/
contração) + blocos em `lib/widgets/engine.test.ts` (simples e robusto de
ponta a ponta com cliente fake) + `lib/import/dashboard/validate.test.ts`
(texto→tokens, remoções com aviso, round-trip). Ver invariante 29.

### 4.21 Lixeira de registros e seleção em massa em /registros (07/08/2026)

**Lixeira (soft delete, 30 dias — migração 0121).** Excluir registro deixou
de ser hard delete em TODO o app: `records.deleted_at` (+ `deleted_by`) marca
a linha como "na lixeira" e as três actions de
`lib/records/trash-actions.ts` (`trashRecordsBulk`/`restoreRecordsBulk`/
`purgeRecordsPermanently` — contrato por item de `bulk-helpers`, teto 200,
client RLS, sem revalidatePath) são o ÚNICO caminho de escrita:

- **Permissão**: as três são ADMIN-only (gate único `trashGateError`, espelho
  da `records_delete`) E o banco reforça — o trigger
  `enforce_records_trash_guard` (0121) rejeita mudança de `deleted_at` sem
  papel admin (escape: GUC `app.allow_protected_change`, padrão 0089).
  Trash/restore são UPDATE (cairiam na `records_update` de qualquer editor —
  o trigger fecha a escalação); RLS intocada (precedente 0087). Escritores
  service-role (sync/mappings/automações/alocação) nunca incluem
  `deleted_at` no payload — trigger inerte; a purga é DELETE (fora do
  trigger). Para abrir a editores um dia: mudar `trashGateError` E o trigger
  JUNTOS. Mock nunca vai à lixeira (pulado por item).
- **Leitura**: a lixeira some de TODA consulta. No banco, a 0121 recriou
  `run_widget_query` + `run_widget_query_snapshot` com o predicado
  `deleted_at is null` ESPELHADO (paridade byte a byte mantida —
  `snapshot_records` ganhou uma coluna `deleted_at` SEMPRE NULL só para o
  predicado e o filtro do engine resolverem no dataset congelado; a CAPTURA
  `snapshot_refresh_copy` exclui a lixeira das linhas de DADOS e o ramo
  PARTNER-only segue sem filtro — colunas `match:` resolvem parceiro na
  lixeira, limitação documentada; a purga cascateia `record_matches` e se
  auto-corrige) e `registros_populated_refs` filtrado. No app, o funil
  `buildRecordListQuery` (modo lista/kanban/agenda/card/prévia da IA) e os
  leitores diretos (/registros, export CSV, buscas de vínculo/match,
  auto-match, sonda de período, amostras da IA, mapeamentos,
  auto-operações, related-count, leitura fresca do bulk-update) aplicam
  `.is("deleted_at", null)`. **Intencionalmente SEM filtro**: upserts do
  sync/import (atualizam a linha trashed in-place SEM ressuscitar — é o que
  torna o soft delete reconcile-safe), lookups de rótulo por id, hidratação
  de matches, caminhos single-record por id explícito e o join de título em
  tarefas (tarefas de registro na lixeira seguem visíveis até a purga).
- **UI/ciclo**: `/registros/lixeira` (page admin-only; link no header de
  /registros) lista com "Expira em N dias" (`lib/records/trash.ts`, TTL 30d
  como defesa em profundidade) + Restaurar + Excluir definitivamente
  (ConfirmDialog; predicado `deleted_at not null` no DELETE — registro ativo
  nunca é hard-deleted pela action, padrão `deleteBoardPermanently`). Purga
  física diária por `supabase/apply/pg-cron-purge-records-trash.sql` (03:35
  UTC, SQL puro; cascatas levam audit/tarefas/comentários/placements/
  conexões). Webhooks: `record.deleted` ao ENVIAR à lixeira, novo
  `record.restored` ao restaurar, purga silenciosa; trash/restore AUDITAM
  (`audit_log`, campo `deleted_at`, origin 'app'). O "Excluir" do kanban
  passou a chamar `trashRecordsBulk` (deleteRecordsBulk foi removido).

**Seleção em massa em /registros (records-table v2.2).** Checkboxes na 1ª
coluna (só com `canEditValues`/`canDeleteRecords`; select-all da página no
header, Esc limpa, prune contra os ids vivos a cada re-render RSC —
precedentes do kanban) + barra flutuante `RecordsBulkBar`:

- **Editar campos** (manual) — `BulkEditSheet`: campos/valores/"limpar"
  escolhidos na UI viram o MESMO contrato registros-update
  (`serializeRecordsUpdate([], changes)`) em **modo seleção**
  (`validateRecordsUpdate(raw, ctx, { selection: true })` — `filtros`
  proibido; resto idêntico), prévia server-side obrigatória e apply pelos
  MESMOS cores/actions da IA — validador/coerção/choke point únicos
  (`updateRecordValuesBulk`), nunca caminho paralelo.
- **Editar com IA** — `RecordsAiUpdateSheet` com prop `selection`: os 4
  fluxos (chat/copiar-prompt/colar-JSON/aplicar) chamam os cores de seleção
  (`generateRecordsSelectionUpdateCore` etc., `lib/ai/update-records.ts`);
  os IDS viajam como ARGUMENTO das actions (nunca no JSON — a IA não os
  conhece); `resolveSelection` lê os selecionados direto (RLS +
  `record_type` da base + fora da lixeira, cap 200) e serve prévia manual,
  prévia da IA e apply; amostras do prompt = os PRÓPRIOS selecionados
  (`SELECTION_SAMPLE_ROWS`); SPEC derivado
  (`RECORDS_UPDATE_SELECTION_SPEC`) fiscalizado por
  `update-instructions.test.ts`. Painel de prévia compartilhado
  (`update-preview.tsx`) entre os dois sheets.
- **Excluir** — AlertDialog ("vão para a Lixeira… 30 dias") →
  `trashRecordsBulk`. Pós-ação: limpar seleção + `emitDataChanged` +
  refresh debounced.

**Duplo clique + hover-pan (records-table v2.1).** O painel de edição virou
UMA instância CONTROLADA içada (`RecordEditSheet` com
`open`/`onOpenChange`/`hideTrigger`; `key` por id reseta o form) — duplo
clique no corpo da linha (fora de `INTERACTIVE_SELECTOR` — sem guarda de
`getSelection`: dblclick seleciona a palavra sob o cursor por padrão) e o
lápis abrem o mesmo painel. A tabela ganhou hover-edge pan
(`useHoverEdgePan`, engageMs 180 — o DashboardGrid usa 2000 desde 01/09/2026):
ponteiro parado nas bordas/cantos rola nos 2 eixos; suspenso sobre controles
interativos, com botão pressionado (drag-pan em voo) e com qualquer sheet da
tela aberto.

Testes: `lib/records/trash.test.ts` +
`components/registros/records-table.selection.test.tsx` + blocos de modo
seleção em `update-validate.test.ts`/`update-instructions.test.ts` +
`tests/rpc-parity.test.ts` (paridade segue byte a byte). Ver invariante 30.

### 4.22 Janela de IA da Operação (0124, 08/09/2026)

Os assistentes de IA do produto sempre foram `<Sheet>` por tela: você abre,
resolve uma coisa, fecha, e a conversa morre ali. Dentro de `/operacao` isso
não servia — quem está apurando remuneração ou classificando um de-para volta
ao mesmo assunto várias vezes no dia, e Remuneração não tinha assistente
nenhum. Entra um **painel lateral persistido, escopado pela sub-área aberta**:
a janela acompanha a troca de sub-aba, e cada área tem a própria conversa
salva.

**Registry em código, partido em dois.** `lib/ai/operacao/scopes.ts` é
metadata PURA e client-safe (`key` = chave de ÁREA histórica, `label`,
`adminOnly`, `href`, `placeholder`) — o painel é client e precisa dela;
`lib/operacao/cards.ts` não serve de molde direto porque importa
`checkSettingsArea` e é server-only. `lib/ai/operacao/handlers.ts` é o lado
`server-only`: gate, contexto, prompt, validação, apply e o `restore`
OPCIONAL. Escopo sem entrada ⇒ nenhum painel (Agenda e Tarefas ficam de
fora). Escopo novo segue a checklist de `cards.ts` MAIS o par
validador + teste de paridade.

**O handler não implementa nada.** Ele é uma ponte para os cores que já
existem — o escopo `mapeamentos` delega inteiro a `lib/ai/classify-mappings.ts`
(zero contrato novo, zero validador novo). O sheet "Classificar com IA" da
tela CONTINUA existindo: ele é a porta do fluxo offline (CSV/colar) e da
prévia editável célula a célula; o painel é a porta conversacional. Mesmo
core, duas superfícies.

**Sessão (0124).** `operacao_ai_sessions` espelha a 0098, com duas diferenças
que a natureza do lugar impõe:

1. **`organization_id` está na PK** — `(organization_id, user_id, scope)`. Na
   0098 a chave é (user, dashboard) e o dashboard já é de uma org. Aqui o
   escopo é uma chave de registry em CÓDIGO, a mesma em toda org: sem a org na
   chave, um usuário multi-org que gera uma prévia na org A, troca de org pelo
   cookie e reabre a tela na org B cairia na MESMA linha — veria o `pending`
   (payload de escrita!) e o `undo_snapshot` da org A e os sobrescreveria. A
   RLS não pega, ele é membro das duas. Precedente literal: a 0123 moveu
   `organization_id` para dentro da PK de `currencies` pela mesma razão.
2. **Não há trigger de stamp de org** — não existe linha-pai de onde derivar.
   A action carimba com `getActiveOrgId()` e o `with check` é a única muralha
   (padrão de `value_mappings`/`currencies`). Por isso o gate **falha ALTO**
   sem org ativa, em vez de deixar a linha cair no default da org legada.

`pending` carrega o **alvo** (`{ target, json, summary[] }`): a linha é por
ESCOPO, não por plano/domínio, então sem ele uma prévia gerada com o domínio X
seria aplicada no Y depois que o usuário trocasse de aba. O apply recebe o
alvo da UI e RECUSA quando diverge; o painel avisa antes. `undo_snapshot` não
tem FK — o alvo pode sumir, e o `restore` responde amigável em vez de recriar
algo por baixo.

**Sub-escopo.** O painel vive no layout e não enxerga o estado das telas. O
domínio ativo de Mapeamentos é `useState` local e não está na URL, então só um
contexto resolve: `components/operacao/ai-scope-context.tsx`, com o provider no
layout e `usePublishOperacaoAiTarget` na tela. Mecanismo único — telas cujo
recorte está na URL publicam dali. O sub-escopo viaja no CORPO do POST (a rota
é `[scope]`, não `[scope]/[target]`).

**Turno e gate.** `runOperacaoAiTurnCore` (`lib/ai/operacao/session.ts`) é o
gêmeo de `runAiEditTurnCore`, com os mesmos caps (30 turnos guardados, 100
entradas de chat, 10 ao modelo) e a mesma reinjeção de `PRÉVIA PENDENTE` — que
só volta ao modelo quando é do MESMO alvo. A rota de streaming
`app/api/operacao/[scope]/ai-turn/route.ts` espelha a do dashboard (NDJSON,
`x-accel-buffering: no`, origin == host). O gate soma `checkSettingsArea`
(que já embute feature-off > deny > allow > papel) ao papel de escrita: a área
`remuneracao` NÃO tem gate de papel e a page ramifica para "Minha
remuneração", então sem `adminOnly` um vendedor veria um painel de escrita que
o servidor recusaria a cada turno. O layout aplica a mesma régua para decidir
o que montar.

**Carga é evento, nunca efeito.** O painel carrega a sessão ao ABRIR, e a
troca de sub-aba REMONTA o componente (`key={scope.key}` no mount) — conversa
nova, estado novo. Um efeito reagindo à mudança de escopo cairia na regra
`react-hooks/set-state-in-effect`; a remontagem resolve sem exceção de lint.

**Escopo `remuneracao` — contrato `remuneracao-edit` v1 (08/09/2026).** O
segundo escopo é o primeiro com contrato PRÓPRIO
(`lib/import/comp/{types,instructions,validate}.ts`, core
`lib/ai/comp-plan.ts`). Duas seções opcionais numa resposta: `plano` (DELTA do
`comp_plans.config`) e `metas` (células membro × fator do mês aberto). O ALVO é
`"<planId>:<ano>-<mes>"`, publicado pelo `remuneracao-manager` com o mês do
SERVIDOR (nunca o rascunho da navegação — a IA gravaria num mês que o usuário
ainda não confirmou) e vazio na "Visão geral".

O que o validador do contrato faz é TRADUZIR — nomes, rótulos e texto de
fórmula viram um `CompPlanConfig` completo mesclado sobre o existente. Ele
nunca repete uma checagem de `validateCompPlanSave`: a régua de validade é o
módulo compartilhado (§4.18), e a MURALHA segue sendo o `savePlan`. O que é só
do contrato:

- **Ids nunca viajam.** Membro por `display_name` (resolvido para o id
  CANÔNICO), operação por nome, fator e bloco de comissão pelo RÓTULO. Fator
  casado por rótulo HERDA `id` e `metricKey` — regenerá-los orfanaria
  `inputs.overrides.factors`, `detailGrouping.byFactor` e as linhas de `goals`
  de todos os meses já lançados. Fator novo ganha id no servidor e o sentinela
  `metricKey: "__auto__"`, que o `savePlan` resolve; bloco novo herda `id` e
  `memberTiers` do bloco de mesmo rótulo.
- **É DELTA, não estado.** O merge parte da config atual, então `presetKey`,
  `filters` do recorte, `memberTeams` e `detailGrouping` sobrevivem a um apply
  que não os mencione — mesma razão pela qual o `save()` do plan-editor os
  re-emite. `ativo` default é o estado ATUAL do plano, não `true`: um delta
  silencioso não reativa plano desativado. `comissoes`, quando presente, é a
  lista COMPLETA.
- **Fórmula em TEXTO** (precedente `campos-create`), tokenizada pelo MESMO
  `buildAggOperandCatalog` do savePlan; a do total, pelo `compOperandCatalog`
  do config RESULTANTE.
- **Apply só por choke point**: plano por `savePlan`, cada meta por
  **`saveTarget`** — é ele que canonicaliza o responsável e aplica o
  deslocamento `apuracaoRef` (o call site fala sempre o mês do LANÇAMENTO;
  `upsertGoalTarget` cru gravaria em M-2 num plano `mes_anterior`). O apply
  RE-VALIDA sobre a config FRESCA (outro admin pode ter mexido entre a prévia e
  o Aplicar) e o resultado é POR ITEM. Meta com `valor: null` EXCLUI a linha de
  `goals` — nunca `target = 0`, que envenena o atingimento.
- **Desfazer** guarda o plano inteiro pré-apply e o valor ANTERIOR de cada meta
  tocada (lido por `loadTargetsByMember`, o mesmo caminho da grade), e restaura
  pelos MESMOS choke points. Ressalva honesta que a UI diz: a métrica de meta
  criada por um fator novo PERMANECE no registry (`registerGoalMetrics` é
  aditivo) — o Desfazer restaura o plano, não o catálogo.

Testes: `lib/ai/operacao/scopes.test.ts` (roteamento por pathname — prefixo de
ROTA, não de string; lista permitida do servidor respeitada; toda key é uma
chave de `AREA_GATES`); `lib/import/comp/instructions.test.ts` (paridade do
SPEC com as constantes reais + o EXEMPLO rodando no validador REAL) e
`lib/import/comp/validate.test.ts` (as perdas silenciosas que o merge impede).

### 4.23 Workflow: a fábrica de fluxos (0125–0126, 0130, 09/09/2026)

**A fábrica passou a fabricar (09/09/2026).** Até aqui `/operacao/workflow`
tinha quatro abas e nenhum botão de criar: a única action era
`saveWorkflowSchema`, o card só ligava/desligava passos que alguém escrevera no
jsonb, e uma automação de Base — que a 0127 tornou possível no motor — não tinha
porta de entrada em tela nenhuma. Três correções:

- **Duas abas: Esquemas e Execuções.** Automações e fluxos do sistema deixaram
  de ser abas e viraram LINHAS da mesma lista, com filtro por tipo. A
  unificação é de TELA: a regra continua sendo linha de `automation_rules`
  (editável dentro do quadro também) e o fluxo do sistema continua sendo código
  — nada virou `workflow_schemas`. A montagem é pura em `lib/workflow/catalog.ts`
  (`buildWorkflowCatalog`), com o que está QUEBRADO na frente: regra com
  `last_error` ou jsonb que não passou no parse, e esquema com `definition`
  nula, que precisa aparecer justamente por não rodar.
- **Criar, duplicar, excluir e CONSTRUIR.** `createWorkflowSchema` deriva a
  `key` do rótulo (`workflowKeyFromLabel` + sufixo na colisão — o usuário nomeia
  o fluxo, não a identidade) e o fluxo nasce DESLIGADO e vazio. O card virou
  editor: campos (tipo, obrigatoriedade, opções, `sourceRef`) e passos
  (tipo do catálogo, conexão pela CHAVE, e os `params` por tipo). O construtor
  **não valida nada por conta própria** — ele roda o MESMO
  `parseWorkflowDefinition`, que é puro e client-safe, e só grava quando a
  definição fecha; enquanto não fecha, segura o rascunho na tela e diz o que
  falta. Mandar ao servidor um passo pela metade encheria a tela de
  "configuração inválida" enquanto a pessoa trabalha.
  O `deleteWorkflowSchema` obrigou a corrigir o seed: `ensureDefaultWorkflowSchemas`
  era ensure-if-absent por `key`, então excluir o esquema de fábrica e voltar à
  página o traria de volta. Agora semeia **uma vez por org**, marcado em
  `sync_config` ('workflow_seeded') — sem isso, "excluir" seria uma promessa que
  a tela desmente na visita seguinte.
- **A porta da automação sem quadro.** "Nova automação" escolhe a Base e abre o
  MESMO `AutomationsSheet` do quadro (`owner` passou de `KanbanOwner` para
  `AutomationOwner`). Sem colunas, "Mover para a coluna" e a condição "parado na
  coluna" aparecem DESABILITADAS com motivo, nunca escondidas. Automação de
  QUADRO não ganha porta aqui: o painel do quadro já cria, e uma segunda porta
  para a mesma coisa é a régua paralela que a invariante 25 proíbe.

**O que a 0126 corrigiu.** A 0125 tratou todo esquema como formulário e o
renderizou DENTRO de `/operacao/workflow`, na mesma tela onde se configura o
esquema. Quem só queria lançar um lead atravessava a oficina para chegar à
ferramenta. O modelo certo é: **o Workflow é a fábrica; o que ele produz vive
fora dele.**

Um esquema declara um **gatilho**, e o gatilho decide a **superfície**:

| Gatilho | O que é | Onde vive |
| --- | --- | --- |
| `form` | uma pessoa preenche | página própria (`/operacao/f/<chave>`) + card em Operação |
| `automacao` | condição sobre registros | nenhuma tela — é mecanismo |

`workflow_schemas.trigger_kind` e `show_card` (0126) carregam isso. `show_card`
separa "tem página" de "aparece no hub de todo mundo": formulário de uso
pontual existe só pelo link.

**A URL é a entrega.** O gestor copia `/operacao/f/bitrix_lead_form` e manda ao
time — o SDR abre e lança, sem passar por configuração nenhuma. Por isso a
página é magra de propósito (só o `WorkflowRunner`) e o manager da fábrica
exibe o link com um botão de copiar, montado no CLIENTE
(`window.location.origin`: o servidor não sabe por qual domínio o usuário
chegou, e um link com host errado é pior que link nenhum).

**A rota fica sob `/operacao/f/`, nunca `/operacao/<chave>`.** A chave é
escolhida pelo usuário: um formulário chamado "agenda" sequestraria a Agenda.
`lib/operacao/form-routes.ts` é o dono da rota e é **PURO** — separado de
`cards.ts` (que importa `checkSettingsArea` e é server-only) pelo mesmo motivo
que `lib/ai/operacao/scopes.ts` existe: o manager é client e precisa montar a
mesma URL. Um teste pina a ausência de importações nesse arquivo, porque a
primeira versão puxava de `cards.ts` e quebrou o build.

**Catálogo de cards com DUAS fontes.** `allowedOperacaoCards()` funde os
módulos em CÓDIGO (Agenda, Tarefas, Remuneração, Mapeamentos, Workflow) com os
formulários de `workflow_schemas`. Isso amenda a regra antiga ("cards de
Operação são catálogo em código"), e a amenda preserva o espírito dela: nenhum
card do hub tem menu "⋮" nem UI de exclusão — criar e excluir formulário
acontece só dentro do Workflow. O hub nunca destrói nada. Card de formulário
herda a área `workflow`, então feature-off some com os dois de uma vez; a key
ganha o namespace `form:` para nunca colidir com a de um módulo, e a consulta
só roda quando a área já passou.

**A tela do formulário tem duas colunas (12/09/2026).** À esquerda o
formulário; à direita os registros que a Base de destino recebeu nos últimos 7
dias, com link para a entidade no portal. Quem lança em série não tinha como
saber se o de agora já foi lançado, nem conferir o que acabou de mandar, sem sair
da tela e ir a `/registros`.

O painel é **genérico**, não "a lista de leads": a Base sai do passo
`record.create` habilitado do esquema, por `formTargetSource`
(`lib/workflow/recent-records.ts`) — o MESMO resolvedor que a action de execução
passou a usar, com o mesmo gate `manualEntry`. Formulário que só fala com o CRM
não tem painel, e nada é dito: não há nada de errado a comunicar.

Três decisões:

- **Só STRING atravessa para o cliente.** A consulta é `runRecordList` sobre um
  `WidgetConfig` sintético (precedente de `lib/agenda/data.ts`) com período em
  `source_created_at`, e a formatação acontece no servidor
  (`recordCellValue`/`coreCellValue`). O que viaja é
  `{ id, title, when, responsible, url }` — nenhum `RecordRow` cruza o boundary,
  então nenhum valor de campo restrito (`visible_to_roles`) pode vazar no payload
  RSC. A peneira do `redactRestrictedFields` deixa de ser algo de que alguém
  precise lembrar (ver `docs/seguranca.md`).
- **O link é montado no servidor.** Reusa `bitrixEntityUrl`
  (`lib/workflow/steps/bitrix.ts`), que já existia para o retorno do lançamento
  e deriva o portal da credencial do webhook — credencial que NUNCA atravessa
  para o cliente. A entidade sai de `bitrixEntityOfSource` (`lib/sources.ts`):
  `data_sources.bitrix_activity_owner` quando declarado, senão os dois builtins
  do CRM respondem por si (`lead`→lead, `negocio`→deal). Sem par no CRM ou sem
  portal configurado não há link — nunca um href chutado.
- **A atualização vem do event bus.** O runner já emitia `emitDataChanged` no
  sucesso, então o painel assina `useDataChanged` e re-busca por uma action
  curta. É **silenciosa** por regra (§4.10): o sync roda a cada minuto e também
  alimenta o bus, então piscar a lista a cada tick leria como defeito. Só a
  primeira carga e o botão "Atualizar" mostram feedback.

Visibilidade é a RLS de `records` — vendedor sem `view_all_records` vê só os
próprios lançamentos. Nada de service role.

**Preencher com IA (contrato `formulario-preencher` v1, 12/09/2026).** A pessoa
descreve o lead em uma ou duas frases e a IA aloca cada informação nos campos.
Ela **não lança**: o resultado vai para as CAIXAS e quem cria é o clique em
Lançar, pelo `runWorkflow` intocado. É a forma mais forte da invariante 25 — não
existe um "apply" irmão para auditar, porque não existe caminho de escrita novo.

- Contrato em `lib/import/workflow-form/` (`types`/`validate`/`instructions`),
  no molde de `lib/import/records/`: SPEC DERIVADO de `WORKFLOW_FIELD_TYPES`
  (`satisfies` — tipo de campo novo sem regra não compila) e o EXEMPLO do
  enunciado rodando pelo validador REAL nos testes.
- Campo de **seleção** valida ESTRITO contra `loadWorkflowOptions` — o mesmo
  catálogo vivo que a tela usa — e a grafia devolvida é a DELE. Sem isso a IA
  inventaria uma Fonte plausível, o formulário aceitaria e o CRM recusaria o lead
  no fim da fila, longe da causa. Campo de seleção cuja lista está VAZIA (o sync
  não rodou) é OMITIDO do catálogo: oferecê-lo garantiria um valor inventado.
- Campo que a IA não preencheu é AUSÊNCIA, não erro — **mesmo sendo
  obrigatório**. Barrar no validador esconderia o resto do preenchimento, que
  estava certo; quem cobra obrigatório é o envio, que é onde a decisão de lançar
  acontece.
- O turno entra por **rota** (`app/api/operacao/workflow/ai-fill/route.ts`), não
  por Server Action, pelo motivo de sempre (o Next serializa actions por
  cliente): as vítimas aqui seriam justamente o envio do formulário e o refetch
  do painel de recentes. Mesmo esqueleto NDJSON das outras três (anti-CSRF
  `origin === host`, `{"type":"state"}` por último, `x-accel-buffering: no`) e o
  mesmo leitor `readNdjsonTurn`. Diferente delas, este turno é SEM ESTADO: não há
  tabela, a conversa vive no cliente.
- Como o preenchimento chega à tela: o runner guarda `filled` e bumpa o
  `formKey`, que é o mecanismo que já remontava os campos depois de um
  lançamento. Os inputs seguem NÃO-controlados — a IA escolhe com que valor a
  caixa nasce, não o que ela é. Sem IA configurada na org o gatilho não aparece
  (precedente do `RecordsAiInsertSheet`).

**E-mail padrão do formulário de leads (12/09/2026).** Lead sem e-mail vai com
`sememail@sememail.com` em vez de deixar o campo vazio no CRM. É só DADO — o
`defaultValue` do campo no esquema —, e o motor já fazia as duas metades sem
mudança: `FieldInput` inicializa a caixa com ele, e `readForm` cai nele quando o
campo chega VAZIO (vale para quem apaga o conteúdo antes de enviar). Atenção ao
alcance: `ensureDefaultWorkflowSchemas` semeia UMA vez por org (marcador
`workflow_seeded`) e de propósito não faz ensure-if-absent depois —
ressuscitaria esquema excluído. Então a org que já existe só pega isto pelo
runbook `supabase/apply/backfill-lead-form-email.sql`, que é idempotente e não
sobrescreve endereço escolhido à mão.

---

### 4.23.0 A ação `run_schema`: o gatilho automático (0130, 09/09/2026)

Um esquema não é "criar leads": é **uma sequência de alterações, dentro e fora
do sistema**. Criar um lead no Bitrix é uma das possibilidades; alterar uma
entidade num CRM, atualizar campos do registro local ou encadear as duas é
igualmente o caso de uso. Por isso o vocabulário de passos tem as duas
naturezas — `bitrix.entity.add`/`record.create` criam, `bitrix.entity.update`/
`record.update` alteram — e nenhuma delas foi escrita do zero: o update do CRM é
a mesma chamada que o `drainWritebackQueue` já fazia
(`client.call("crm.lead.update", { id, fields })`), e o `record.update` monta
`FieldWrite[]` e chama **`executeFieldWrites`**, o executor único do `set_field`
(carimbos, recalc, audit `origin='automation'`, webhook).

**O núcleo é um só.** `runWorkflowCore` (`lib/workflow/run.ts`) é dono do
contexto do servidor, do histórico em `workflow_runs`, do recálculo e do
webhook; `runWorkflow` (a action do formulário) e o executor da automação são
wrappers com identidade diferente — precedente literal de
`runAiEditTurnCore`/`generateDashboardCore`. Um esquema não pode se comportar
diferente conforme quem o disparou.

**Quem responde o formulário quando não há ninguém.** O campo do esquema ganhou
`sourceRef` (ref do campo do registro) e a regra pode sobrescrever campo a campo
(`map`). Precedência: `map` da regra → `sourceRef` do esquema → `defaultValue`.
A resolução é PURA, em `decideActions`, como o valor do `set_field` e o prazo do
`create_task` — o planejador entrega payload pronto e o executor só escreve.
`refs.ts` ficou intocado (sem escopo novo, sem mexer no `REF_RE`).

**A trava, e por que ela não é uma só.** O tick roda a cada minuto. Criar é
irreversível: o registro é consumido UMA vez por regra, para sempre. Alterar
não: "quando o registro entrar nesta condição, atualize o campo lá fora" deve
disparar de novo quando a condição voltar — a mesma semântica do `set_field`,
que escreve quando o valor atual difere do alvo. A natureza sai dos PASSOS
(`schemaIsIrreversible`, derivado do `creates` do registry — não há interruptor
para desalinhar do que o esquema faz):

| Esquema | `payload_hash` | Efeito |
| --- | --- | --- |
| irreversível (tem passo de criação) | `''` | tudo colapsa numa linha: uma execução por registro |
| repetível (só alterações) | hash da entrada | reexecuta só quando o que seria enviado MUDA |

O índice `uq_workflow_runs_per_automation` (0130) é a trava de verdade, e
`runWorkflowCore` **reivindica antes de executar**: insere `status='iniciado'` e
só então roda. Processo morto no meio deixa `iniciado`, que segura a trava de
propósito — não se sabe o que chegou ao destino, e repetir às cegas é
exatamente o que a trava impede. A corrida entre o tick e o "Executar agora"
esbarra no 23505, tratado como **no-op** (nem sucesso, nem falha), como o 23505
do `create_task`. O sentinela `''` em vez de NULL é deliberado: NULL num índice
único é distinto de si mesmo, e a trava do esquema irreversível não travaria
nada.

**Teto próprio:** `MAX_SCHEMA_RUNS_PER_RUN = 5` por rodada, ainda descontado do
`MAX_ACTIONS_PER_RUN` (200). Efeito fora do sistema merece um limite que caiba
num engano.

**Ensaio antes de armar.** `simulate` ausente no jsonb parseia como **true** —
uma regra que escreve fora do sistema não nasce armada por omissão de chave. No
ensaio cada passo resolve o payload e o devolve em `WorkflowStepOutcome.payload`
sem nenhuma escrita; a ref para um passo anterior recebe o sentinela
`#simulado:<stepId>`, nunca um id inventado. A leitura do schema de campos do
CRM continua acontecendo (é read-only e é o que torna a prévia fiel).

**Falhou: notifica, não repete sozinho.** A execução falha não volta à fila por
conta própria — uma entidade duplicada num sistema externo é sujeira que alguém
limpa à mão; uma que faltou aparece. Para não virar silêncio,
`lib/workflow/notify.ts` mantém UMA tarefa aberta por regra (molde do de-para:
service role, org explícita, webhook `task.*` à mão, auto-completa em zero
falhas), e a aba **Execuções** do Workflow tem o "Tentar de novo": um admin
carimba `released_at` e o registro volta à fila, sem apagar a linha histórica.
Liberar não reexecuta — o motor continua sendo o tick.

**Pré-voo antes da reivindicação:** o que dá para checar uma vez por regra
(esquema existe, está ligado, é `automacao`, definição válida) vira erro de
regra ANTES de gastar a trava — esquema mal configurado não queima o registro.
Simetria com a 0126: `runWorkflow` recusa esquema que não seja `form`;
`run_schema` recusa o que não seja `automacao`.

**A IA do quadro RECUSA `run_schema`.** O parse a aceita (é regra válida), mas
uma regra que dispara efeito fora do sistema é criada à mão — e por isso a ação
também fica fora do SPEC.

---

### 4.23.1 O motor (0125)

Faltava uma superfície para **lançar** dados num sistema externo a partir do
dashboard. O que existia era o checkbox "Criar também no Bitrix" da criação de
registro (`createRecord` → `createBitrixEntity`): um efeito colateral de criar
um REGISTRO, com a entidade e o conjunto de campos fixos no código, e sem os
passos de Empresa e Contato — o lead nascia solto no CRM.

A tentação era escrever a rotina: um formulário de lead, três chamadas
encadeadas, `SOURCE_ID` numa constante. É o que faz a referência que originou
o pedido, e funciona — para um portal, uma organização e um tipo de dado. O
segundo caso de uso (outro CRM, outro destino, outro tipo de informação)
recomeçaria do zero.

Então o fluxo virou **dado**. Um esquema (`workflow_schemas.definition`) é um
FORMULÁRIO mais uma sequência de PASSOS, e o motor não sabe o que é um lead.

**O formulário é PLANO — e isso é arquitetura, não estética.** Quem lança vê
uma lista única de campos: nome da empresa, nome do contato, telefone, e-mail,
fonte, informações da fonte, comentários. Não vê abas por entidade, não vê os
passos, e não precisa saber que o CRM guarda empresa, contato e lead em três
lugares. O destrinchar é dos passos, e cada um puxa o que precisa da MESMA
resposta por referência: `{{form.empresa}}` alimenta o `TITLE` da company E o
`COMPANY_TITLE` do lead. Consequência: `form.fields` não tem `entity` nem
`group` — o campo não sabe em qual passo será usado, e é exatamente isso que
permite trocar os passos sem tocar no formulário. Um teste pina a ausência
dessas chaves.

**Refs, não código.** `lib/workflow/refs.ts` resolve `{{form.<key>}}`,
`{{steps.<id>.id}}` e `{{ctx.<key>}}` por regex sobre um contexto TIPADO — sem
`eval`, sem `Function`, e com o escopo fechado em três raízes (`{{process.env}}`
é ref desconhecida, não uma janela para o processo). Ref desconhecida resolve
VAZIO com aviso, nunca o texto cru: `"{{form.telefone}}"` chegando dentro do
campo PHONE de um CRM é pior que um telefone vazio e ainda cala o erro. Passo
PULADO resolve vazio SEM aviso — essa é a diferença que faz desligar um passo
funcionar: o lead sai sem `COMPANY_ID` em vez de com um `undefined`.

**Segredo por CHAVE DE REGISTRY, jamais por nome vindo do dado.** O esquema
grava `"connection": "bitrix_webhook"`, e `lib/workflow/connections.ts` mapeia
essa chave para um getter tipado de `lib/env.ts`. Se o JSON guardasse o nome da
variável, o executor faria `process.env[<string gravável por admin>]` — leitura
arbitrária do ambiente do servidor, e quem edita um esquema leria
`SUPABASE_SERVICE_ROLE_KEY`. As chaves seguem nas Environment Variables da
Vercel; a UI mostra o nome e um booleano de presença, nunca o valor. O parse
recusa conexão fora do registry, então o esquema inválido nem chega ao
executor. Conexão nova = entrada no registry + getter em `lib/env.ts`.

**Parse FAIL-CLOSED.** Versão errada, tipo de passo desconhecido, id duplicado,
`linkSourceIdFrom` apontando para passo inexistente (gravaria a linha local sem
`source_id` e o sync criaria uma DUPLICATA) — qualquer um derruba o esquema
inteiro. A UI diz "configuração inválida"; não existe fluxo meio-aplicado. O
`saveWorkflowSchema` reparseia antes de gravar: um jsonb que o parse recusa
deixaria o esquema inutilizável e sem UI para consertar.

**Sem transação, por isso resultado POR PASSO.** Cada `crm.*.add` é uma chamada
isolada — o CRM não oferece nada melhor, e é o mesmo desenho da referência. O
executor para no primeiro erro (insistir criaria órfãos) e devolve o que cada
passo fez; `workflow_runs` grava isso inclusive no erro. Uma execução `partial`
(empresa criada, lead falhou) é dita a QUALQUER usuário, não só ao admin:
reenviar às cegas duplicaria o que já foi.

**O que o executor NÃO faz:** gate. Sessão, área, permissão, responsável e base
de destino são resolvidos na server action, e só então o fluxo roda. O
responsável vem do servidor — sem `view_all_records` é forçado ao vínculo do
próprio usuário, espelhando a RLS `records_insert`, e o id nunca viaja pelo
formulário (o dropdown grava NOME, convenção dos filtros do construtor).

**Registro local.** O passo `record.create` escreve com o client RLS do
usuário — nunca service role. A muralha é o ramo 2 de `records_insert` (0091),
que já autoriza exatamente esta forma: `source_system='bitrix'` +
`source_id` + base com `manual_entry`. `last_synced_at = null` protege os
campos preenchidos, e o par `(source_system, source_id)` faz o próximo sync
ADOTAR a linha em vez de duplicá-la. Campos calculados saem do choke point
único (`recalcFormulaFieldsForRecords`), não de uma cópia de `applyCalcFields`.

**Opções vêm do que o sistema JÁ computou.** Fonte sai das `options` do campo
`fonte`; Etapa, das `options` da linha core `stage`; Responsável, dos ativos
principais. Zero chamada ao CRM para desenhar um dropdown. Custo aceito e
visível: lista vazia significa "o sync ainda não rodou desde a atualização", e
a tela diz isso — melhor que inventar a lista a partir dos valores que por
acaso apareceram nos registros.

**A correção que veio junto: `crm_status` esperava CÓDIGO.** `toBitrixValue`
convertia `enumeration` (rótulo → id) mas deixava `SOURCE_ID` e `STATUS_ID`
caírem no `default:` — mandávamos "CEO-Led Outbound" onde o Bitrix quer
`UC_EN7PZM`. Isso afetava o **write-back já em produção**, não só o código
novo. Agora `BitrixLookups.statusCodes()` expõe o mapa inverso (que já estava
carregado), `syncFieldCatalog` o materializa em `sync_config.bitrix_status_codes`
(mapa vazio NUNCA sobrescreve um cache bom) e `toBitrixValue` ganhou o caso —
com o mapa OPCIONAL, então todo call site antigo segue byte-idêntico.

**A lista leva a uma TELA de construção (09/09/2026).** A primeira versão
mostrava a automação na lista e não deixava editá-la: o card oferecia
ligar/desligar, "Executar agora" e um link "abrir o quadro" — que só existe
quando a regra TEM quadro. Uma regra de BASE (0127) não tem, então dentro do
Workflow ela era ineditável. Agora cada linha leva a
`/operacao/workflow/[item]`, endereçada pelo id que o catálogo JÁ emite com
namespace (`schema:<uuid>` / `rule:<uuid>`) — sem chave nova e sem consultar as
duas tabelas para descobrir o tipo.

O editor de regra saiu de dentro do sheet do quadro para
`components/kanban/automation-rule-editor.tsx`: o sheet e a tela renderizam o
MESMO componente, com o mesmo banco de peças (campos de
`getAutomationFieldOptions`, operadores de `FILTER_OPS`, catálogo de ações).
Duas telas com dois editores seriam a régua paralela da invariante 25 — e
divergiriam no primeiro campo novo. O que o host fornece são as listas que
dependem do CONTEXTO (há quadro? colunas "Personalizar"?) e o que fazer ao
salvar; o editor não sabe onde está. Regra cujo jsonb não passou no parse
fail-closed NÃO abre o construtor: um formulário em branco, ao salvar,
sobrescreveria o que está gravado.

A fileira de filtros por tipo virou SEÇÕES da mesma lista (a classificação
segue sendo `catalogItemFilter`), e "Nova automação" + "Novo fluxo" viraram um
**"Novo esquema"** só, com três respostas para a mesma pergunta — formulário,
passo a passo automático, ou regra sobre uma Base. Criar navega para a tela:
criar e cair numa lista era o que fazia a fábrica parecer inacabada.

**Automações da organização, num lugar só.** Até aqui uma regra só era visível
de dentro do quadro dela, e as de Base (0127) não têm quadro para abrir: "o que
este sistema mexe sozinho nos meus registros?" não tinha resposta. A aba
Automações do Workflow lista todas (`lib/workflow/automations-overview.ts`),
com o dono em linguagem humana ("Base Leads", "Quadro Parceiros") e as
quebradas no topo — são as que exigem alguém.

É uma VISÃO. Ligar/desligar e "Executar agora" chamam `saveAutomation` e
`runAutomationsNow`, os MESMOS choke points do painel do quadro, que continua
existindo (é lá que faz sentido criar "quando entrar nesta coluna", com as
colunas à vista). Duas superfícies, um núcleo — o precedente do de-para, cujo
sheet e painel de IA compartilham o mesmo core. A leitura usa o client do
USUÁRIO: a RLS decide o que ele enxerga, nada de service role.

**Fluxos do sistema (`lib/workflow/system-schemas.ts`).** "Quais automações
este sistema roda sozinho?" não tinha resposta em lugar nenhum: sync, write-back,
automações do kanban, de-para, auto-match, webhooks, ingestão e snapshots
estavam espalhados por tick de cron, hook pós-sync e fila em background, cada um
configurado numa tela diferente — e alguns sem tela. A aba os EXIBE com passos
legíveis e leva a onde cada um se configura. **Não é reimplementação**: nenhuma
entrada é executada pelo motor; o código continua sendo a verdade e este arquivo
é a descrição dele. Um teste pina que toda rota e todo caminho de código citados
existem — descrição apodrece calada.

**Gates.** Área `workflow` (chave HISTÓRICA a partir de 08/09/2026) sem gate de
papel, como `remuneracao`: a page ramifica — todos EXECUTAM, só admin
CONFIGURA. Feature `workflow` em `org_features`, ligada só pelo `/owner`.

Testes: `lib/workflow/{types,refs,connections,execute,system-schemas}.test.ts`,
`lib/workflow/steps/bitrix.test.ts` e
`lib/workflow/seeds/bitrix-lead-form.test.ts` (o par fechado formulário ↔
passos: todo campo perguntado é consumido, toda ref citada existe).

### 4.24 Atributos, série periódica e a Tree (0131-0134, 09/09/2026)

Um dashboard mostrava NÚMEROS; não mostrava CONDUTA. Olhando a tabela de deals
ninguém sabia se o vendedor está acompanhando o lead, quando falou pela última
vez, o que anotou. Esta entrega fecha esse buraco com quatro peças que se
encaixam - e nenhuma delas é do caso "deals em Nutrição": esse caso é montado
por CONFIGURAÇÃO, no construtor que já existe (a receita passo a passo está no
[manual de manutenção](./manual-de-manutencao.md)).

**Atributos do registro (0131) - o primitivo que faltava.** Um atributo é uma
funcionalidade de Operação PENDURADA num registro. O primeiro é o `tree`; o
desenho aceita o segundo sem migração porque o catálogo é
`lib/attributes/registry.ts` - módulo PURO e client-safe, precedente literal de
`lib/operacao/cards.ts` x `lib/ai/operacao/scopes.ts`. Atributo novo = uma
entrada ali mais a superfície; nada de linha de configuração para EXISTIR.
`record_attributes` guarda só a instância (`record_id` x `attribute_key`,
único), quem a concedeu (`granted_by_rule_id`, `on delete set null` - apagar a
regra não apaga o histórico do lead) e o `status`.

**Pausar NÃO é excluir** (pedido explícito): `status='pausado'` mantém a linha,
o histórico e a árvore inteira; quem para de produzir é a automação, que
consulta o status. A RLS de leitura é TRANSITIVA (quem enxerga o registro
enxerga o atributo - `exists` sob as policies de `records`, precedente
`comments` 0066) e a de escrita é admin/gestor OU o RESPONSÁVEL do registro
(via `auth_responsible_ids()`): o pedido diz "gerenciáveis pelo admin também,
além do próprio responsável", e pausar o próprio acompanhamento é decisão de
quem acompanha.

**Série de tarefas periódicas (0132) - a ocorrência é DERIVADA.** A ocorrência
quinzenal não podia ser um passo de `run_schema` nem um `create_task`: a trava
da 0130 consome o registro uma vez para sempre (esquema que CRIA) ou reexecuta
quando o payload muda; a da 0129 permite UMA tarefa aberta por regra x
registro. Uma série precisa do contrário - rodar todo dia sem escrever, e
escrever quando vira a quinzena. A trava certa é POR OCORRÊNCIA:

```
occurrence = floor((hoje - âncora) / cadência)
```

O tick calcula qual ocorrência é devida hoje e tenta criá-la; repetir esbarra em
`uq_tasks_series_occurrence` e é NO-OP (23505 nunca vira `last_error` - o
precedente literal da 0129). **Nada de "última execução" gravada**: por ser
derivada, tick que não rodou (deploy, janela de manutenção, org pausada) não
DESSINCRONIZA a série - a sequência é uma função do calendário, e a ocorrência
que ninguém abriu continua existindo como fato (é ela que vira o galho vazio na
árvore). O índice é DELIBERADAMENTE sem `completed_at is null`, ao contrário do
da 0129: ali a trava é "uma tarefa ABERTA por vez" (concluída, a regra cobra de
novo); aqui é "a 3ª quinzena aconteceu uma vez na vida".

A âncora é o **gatilho secundário** do pedido - `field_changed`, `created` ou
um campo de data - e a janela (`from`/`until`) aceita tanto uma ref quanto uma
DATA ABSOLUTA, que é o "prazo de término independente de variável".

**A âncora `field_changed` lê o HISTÓRICO, nunca `field_modified_at`
(0135, 09/09/2026).** A primeira versão lia `records.field_modified_at`, e isso
era um erro de desenho que só apareceu com dado real: naquele jsonb,
`field_modified_at` significa "editado LOCALMENTE depois do último sync -
não sobrescreva" (`isProtected`, `lib/sync/shared.ts`), e quem escreve nele é
só o app. Para todo campo que vem do Bitrix ele fica vazio para sempre - nos
36 deals em Nutrição, `field_modified_at->>'stage'` era null em TODOS, e a
série nunca teve de onde contar: a regra rodava a cada minuto e desistia na
primeira linha, sem erro nenhum para denunciar.

E não dá para "consertar" mandando o sync carimbar aquela coluna: isso marcaria
todo campo sincronizado como PROTEGIDO e o sync pararia de atualizar qualquer
coisa. Os dois significados não cabem na mesma coluna.

O fato certo já estava gravado em `audit_log`, que o sync alimenta a cada valor
que muda (`lib/sync/bitrix/sync.ts`, `audits.push`): 21.341 mudanças de `stage`
com origem `sync_bitrix`. É fonte AGNÓSTICA de quem mudou - sync, app ou
automação entram na mesma tabela -, que é exatamente a semântica de "desde que
mudou de etapa". `lib/records/field-history.ts` (`loadFieldHistory`) é o dono
único dessa leitura: batelado por rodada no molde de `loadSeriesOccurrences`,
combinando audit e `field_modified_at` pelo MAIOR timestamp (a edição local
cujo audit tenha sido podado ainda conta). A **condição de tempo
`field_changed` do motor 0109 sofria do mesmo furo** em silêncio e passou pela
mesma correção. A 0135 é só o índice `(record_id, field, changed_at desc)` - o
`idx_audit_record` existente não recorta por campo.

Registro sem histórico não cobra: `anchorFallback` ("nenhum", o padrão, ou
"criacao") diz o que fazer, e nenhuma das duas opções inventa uma data.

**As ocorrências FUTURAS (09/09/2026).** `dueOccurrence` é limitada a hoje por
construção, então a série só abria a ocorrência do dia - num ciclo quinzenal, o
vendedor passava 15 dias sem ver nada e sem poder remarcar o que vinha.
`occurrencesAhead` (pura, irmã de `occurrencesUntil`) devolve a devida agora
MAIS as `lookahead` seguintes; `planSeriesTask` passou a devolver uma LISTA.
Criar adiantado é seguro porque a trava é por ocorrência: repetir é 23505, que
já é no-op, e o executor já era um laço. **Nunca anda para trás**: ocorrência de
ciclo anterior ao que está em aberto não é criada retroativamente - ela segue
aparecendo na Tree como galho vazio, que é onde a falta de acompanhamento deve
aparecer, e não como uma tarefa vencida fabricada hoje.

**A reposição por CONCLUSÃO (10/09/2026).** A janela acima anda pelo TEMPO:
concluir uma ocorrência não repõe nada, e num ciclo quinzenal o vendedor ficava
com uma a menos na tela até virar o ciclo. `occurrencesToOpen` substitui
`occurrencesAhead` no caminho do tick e mantém `lookahead` ocorrências FUTURAS
**abertas** — concluiu uma, a seguinte do calendário entra no lugar. As datas
continuam saindo do calendário (âncora + n × cadência): concluir três seguidas
não antecipa nada, só revela o que vem depois. Para isso o fato
`CardFacts.seriesOccurrences` deixou de ser `"<ruleId>:<n>"` e passou a carregar
o estado de conclusão de cada ocorrência. O padrão de `lookahead` passou de 5
para 3, e ele é configurável na regra ("Quantas adiantar").

**A revogação (10/09/2026).** Registro que deixa de casar as CONDIÇÕES da regra
(o deal saiu de Nutrição) devolve as ocorrências ainda não concluídas:
`decideActions` emite `revokedSeries` no ramo `!matched`, e
`executeSeriesRevocations` apaga as abertas e enfileira o `delete` da atividade
no CRM. As CONCLUÍDAS ficam — são histórico, e a Tree as desenha. O atributo do
registro também fica: pausar ≠ excluir. A revogação é segura porque no escopo de
Base o universo é a Base INTEIRA sem teto (`runRecordList` usa `fetchAll` quando
não há `settings.limit`), então "está no universo e não casou" é conclusão
firme; registro ausente do universo nunca é revogado. Pausar o atributo ou
desligar a cadência para um recorte **não** revoga: ali a regra continua
casando, ela só não gera nada — parar de pedir e apagar o que já foi pedido são
decisões diferentes.

**A antecedência do espelho (10/09/2026).** A ocorrência nasce aqui assim que a
janela a planeja, mas mandá-la ao CRM na mesma hora encheria a timeline do
negócio de tarefa de meses à frente. `SeriesConfig.mirrorLeadDays` (padrão 3,
configurável em "Espelhar com (dias)") adia o espelho: `executeAutomationSeries`
só chama `mirrorTaskAfterWrite` quando `mirrorDueNow` aprova, e
`enqueueDueTaskMirrors` (varredor do tick, imediatamente ANTES do dreno)
enfileira as que amadureceram. Idempotente por construção: só olha tarefas sem
`bitrix_activity_id`, e `uq_task_queue_pending` impede a segunda ordem.

**Pausar agora PARA de verdade.** O `status='pausado'` do atributo era escrito
pelo executor e não era lido por linha nenhuma do motor - a promessa da 0131
não tinha implementação. `CardFacts.pausedAttributes` (batelado, só quando
alguma regra ativa concede atributo) faz `decideActions` pular o registro.

**A cascata da cadência (`lib/series/cadence.ts`) resolve DOIS pedidos de uma
vez**, com regras de travessia diferentes de propósito:

- **cadência**: vence o PRIMEIRO escopo alcançado que traga um número - a
  precedência é declarada no esquema (ex.: `record` > `responsible` >
  `field:stage`), então "este deal é semanal" ganha de "João é mensal";
- **ligado/desligado**: `active=false` em QUALQUER escopo alcançado desliga -
  um "não" é mais forte que um "sim". É isso que faz "ativar/desativar por
  responsável" funcionar sem que uma exceção de registro o ressuscite.

O padrão vive no ESQUEMA e as exceções são DADO (`series_settings`, uma linha
por escopo): mudar a cadência de um deal ou desligar a série de um vendedor não
abre o construtor - e não reescreve a regra que vale para todo mundo.

**A Tree (0133) é DERIVADA; a tabela guarda só a exceção.** Os nós são FATOS
que já existem - as ocorrências (calculadas por `occurrencesUntil`, então a que
ninguém fez também aparece), as tarefas, os comentários (0066) e as alterações
do `audit_log`. `tree_nodes` guarda exclusivamente o que NÃO é derivável: o nó
LIVRE (o mapa mental, digitado) e o `parent_ref` de um nó RE-PENDURADO à mão.
É isso que permite as três formas (`por_ocorrencia`, `por_tipo`, `livre`) sobre
os MESMOS fatos, sem migrar dado, e o re-pendurar COMPÕE com qualquer uma delas
(a forma dá o parentesco derivado; a exceção vence). Desfazer é apagar uma
linha.

A derivação é pura (`lib/tree/derive.ts`) e o I/O fica em `lib/tree/load.ts`:
uma tarefa da SÉRIE funde no nó da própria ocorrência em vez de virar um segundo
nó ao lado dela, e um fato anterior à primeira ocorrência pendura NA primeira -
nada some por cair fora de janela.

**O widget Tree (0134)** é `visual_type` novo com o CHECK recriado inteiro
(precedente exato da 0100). Render em HTML/CSS, não SVG: os nós têm texto de
tamanho variável e AÇÕES dentro (anotar, agendar, pausar) - um
`<foreignObject>` por nó custaria mais do que a linha de conexão vale, e as
linhas são bordas. O refetch segue a regra da origem (§4.10): o event bus
recarrega em SILÊNCIO, porque o sync roda a cada minuto e uma árvore que pisca
sozinha lê como defeito.

**A visualização ROOT (0148, 30/09/2026)** desenha a MESMA árvore num canvas
para mostrar o que depende de quê — o caminho de um planejamento até o
resultado, ou as etapas de uma rotina. Convenção: **um galho depende dos
filhos** (o Resultado no alto, os primeiros passos nas folhas). Decisões:

- **Nada de modelo novo.** A árvore segue derivada e `tree_nodes` guarda só
  exceção — agora também a GEOMETRIA: `offset_x`/`offset_y` são deslocamento
  RELATIVO ao slot que o layout calcula (somado ao dos ancestrais — arrastar
  um galho leva o subgalho; "Voltar ao lugar" zera) e `direction` (`h`/`v`) é
  para onde o galho abre, POR GALHO. Numa linha de exceção, `parent_ref` null
  passou a significar "sem exceção de pai" (só geometria) — nenhum escritor
  jamais gravou null ali; `'-'` segue "raiz". O parse é único e puro
  (`lib/tree/rows.ts`) para as duas leituras (registro e mapa).
- **Layout puro e determinístico** (`lib/tree/root-layout.ts`): cartão de
  tamanho FIXO, caixa por subárvore, pai centrado no bloco dos filhos, sem
  medir o DOM. Os NÓS seguem HTML; só os CONECTORES são SVG — com posição
  livre, uma borda não liga dois pontos arbitrários. É a única emenda à regra
  de cima, e vale só na Root.
- **Arrasto por pointer events** (o canvas tem zoom/pan, e o DnD nativo não
  sabe de nenhum dos dois): soltar no vazio grava o offset; SOBRE outro nó
  re-pendura (`setTreeNodeParent`, dono ÚNICO do re-pendurar — anotação e
  tarefa de mapa mudam a PRÓPRIA linha, fato derivado grava a exceção; o
  offset zera porque o slot mudou). O descendente nunca é alvo, e o
  `deriveTree` ganhou GUARDA DE CICLO (o parentesco é decidido inteiro antes
  de montar os filhos; o membro cuja exceção fechou o laço cai na raiz) —
  antes duas exceções cruzadas sumiam com os dois nós. Recolhido é
  preferência de QUEM OLHA (localStorage); posição e direção são da árvore.
- **Galho novo de qualquer nó**, pelos choke points de sempre: ANOTAÇÃO
  (`createTreeNote` — pertence à Tree; texto livre, etapa checável ou
  Resultado esperado via `status`/`is_goal`), TAREFA (`TaskForm` →
  `createTask`, depois `setTreeNodeParent`/`attachTaskToMap`) e COMENTÁRIO
  (`addTreeNote` → `createComment`, feed do registro). No mapa Livre o
  comentário fica DESABILITADO com motivo (`branchKindDisabledReason`). As
  ações do nó são as MESMAS nas duas visualizações (`tree-node-parts.tsx`).
- **Leitura do caminho** (`lib/tree/path.ts`, puro): progresso = checáveis
  ABAIXO do nó; selecionar ilumina a subida até o Resultado mais próximo (ou a
  raiz) e o que está abaixo, com "faltam N".
- **Fonte Livre ligada.** O escopo `livre` da 0133 nunca tinha loader:
  `loadMapTree(mapKey)` lê anotações e tarefas penduradas (hidratadas pela RLS
  de `tasks`; a que sumiu some, e os filhos sobem). A chave é normalizada por
  `normalizeMapKey` no construtor E no servidor (`parseTreeScope`). As escritas
  no escopo de registro conferem que o registro é VISÍVEL antes de gravar — o
  WITH CHECK da 0133 aceita `created_by = uid` em qualquer `scope_id`.

**Root v1.1 (01/10/2026): criar e editar DENTRO do canvas.** O uso real
mostrou dois defeitos e um pedido:

- **O filtro escondia a branch recém-criada.** `TreeSettings.showKinds` sem
  `note` fazia a anotação nascer e sumir no mesmo instante. A anotação saiu de
  `TREE_FILTERABLE_KINDS` e entrou em `TREE_ALWAYS_VISIBLE_KINDS`, que o
  `filterKinds` NUNCA recorta: ela não é fato do histórico, é a estrutura que a
  pessoa desenha. Tarefa/comentário criados com o tipo filtrado avisam por
  toast em vez de sumirem calados.
- **O compositor ficava atrás da tela cheia.** Ele morava no widget, FORA do
  portal. A criação na Root virou um RASCUNHO dentro do próprio canvas: o nó
  falso `draft:new` entra no layout por `insertNode` (`lib/tree/path.ts`),
  então a prévia aparece exatamente onde a branch vai ficar, com a caixa de
  texto focada. Gatilhos: o "+" do card, o clique direito no vazio (branch
  independente NAQUELE ponto) e o botão "Nova branch independente". Como o
  servidor decide o slot pela DATA, a branch independente salva é levada de
  volta ao ponto da prévia gravando o deslocamento como geometria (o mesmo
  offset relativo do arrasto). O compositor do widget segue só na Lista.
- **Toda branch nasce anotação; o clique direito decide o tipo.**
  `convertTreeNote` cria o item pelo dono dele (`createComment`/`createTask`,
  invariante 25), herda o pai e a geometria, re-pendura os FILHOS
  (`parent_ref = 'note:<id>'` → o ref novo) e só então apaga a anotação —
  último passo, então falha no meio nunca perde nada. O menu de contexto é
  próprio (coordenada livre, dentro do portal) e não rouba o foco da caixa de
  texto.
- **O texto se digita no card**: anotação por `updateTreeNote`, comentário por
  `updateComment` (dono de 0066, emite `comment.updated`). Tarefa segue pelo
  editor de tarefa.
- Vocabulário de tela: "branch" no lugar de "galho".

**O foco do painel liga a tabela ao widget (09/09/2026).** A primeira versão
entregou o widget Tree sem a seção de configuração dele e sem nenhuma ligação
com o clique da linha: `settings.tree` não tinha como ser preenchido por
tela nenhuma, e o widget renderizava o vazio para sempre. Agora o construtor
tem a seção, e `record-focus-context.tsx` carrega o registro em foco do painel
— a tabela PUBLICA no clique, todo widget Tree sem registro fixo CONSOME.

O foco é **efêmero**, e isso é decisão, não economia: ele não vai para
`dashboard_table_cells` como `__qf__`/`__pw__`, porque aquelas são escolhas de
configuração compartilhadas entre todos que abrem o painel, e um registro em
foco é um momento de análise de UMA pessoa — persistir faria o clique de um
mudar a tela de todos, ao vivo. O contexto conta os SEGUIDORES (widgets Tree
que seguem o foco) porque é essa contagem que decide o destino do clique: com
Tree no painel ele foca; sem Tree, abre a barra lateral. Fora de um provider o
hook devolve um objeto inerte — a tabela também roda no viewer de snapshot, e
ali não há foco.

**A troca de registro é IMEDIATA, e o payload carrega o escopo dele
(09/09/2026).** A primeira versão só trocava `data` depois do await e não
limpava o anterior: clicar em outro lead deixava em tela a árvore E O NOME do
lead anterior até o novo payload chegar — não era demora, era informação errada.
O `focus.title` (que a tabela publica no clique) existia e era ignorado.

A correção não é `setState` dentro de efeito, que a regra do projeto proíbe: o
payload guarda o ESCOPO a que pertence (`registro|forma|ordem|janela`) e o
render descarta o que é de outro escopo — a árvore antiga some no mesmo frame
do clique, e o cabeçalho mostra o nome que veio do clique enquanto carrega. O
carimbo do event bus NÃO entra na chave, e é por isso que o tick do sync segue
silencioso (§4.10). `loadRecordTree` também caiu de 6 idas ao banco para 3
(registro ∥ atributo; `tree_nodes` no mesmo `Promise.all` dos fatos).

**A árvore vem em JANELA, cortada por OCORRÊNCIA (09/09/2026).** Um
acompanhamento quinzenal de dois anos tem ~50 galhos. `TreeWindow`
(`{order, limit}`) recorta a lista de ocorrências ANTES de qualquer fato ser
lido, e as bordas de data daí resultantes filtram tarefas/anotações/alterações;
`deriveTree` continua puro e sem saber de paginação. Cortar por linha solta em
vez de por ocorrência deixaria galhos sem tronco — e a regra que já existia (o
fato anterior à primeira ocorrência pendura NELA) é o que garante que uma janela
que começa na 5ª ocorrência não orfane nada. Registro sem série pagina pelos
próprios fatos.

**O clique da linha da tabela** é `RecordListSettings.rowAction`, configurado em
"Opções avançadas" do construtor. Ausente = `none`: toda tabela existente segue
byte-idêntica. Os três modos são `detalhe` (todos os campos, SOMENTE LEITURA -
editar continua em /registros, com o formulário inteiro; um segundo editor
aqui seria a régua paralela da invariante 25), `tarefas` e `atributo` (hoje a
Tree). O clique ignora o que acontece DENTRO de um controle
(`input`/`select`/`button`/`a`), então a edição in-place da célula não é
sequestrada.

**A TAREFA, porém, é editável nas duas superfícies (09/09/2026) - e isso não
contradiz o parágrafo acima.** "Somente leitura" vale para o DETALHE do
registro, onde um segundo editor de campos duplicaria as guardas de escrita de
/registros. Uma tarefa é outra coisa: ela já tem UM editor no app
(`components/tarefas/task-sheet.tsx`, consumido por 13 pontos - /tarefas,
kanban, agenda, feed), e reusá-lo é o oposto de uma régua paralela.

O que existia antes era o problema: o nó da Tree mostrava título e uma data
crua, e o "agendar tarefa" era um `Input` de título só - o `dueDate` que a
action aceitava nunca era enviado, então toda tarefa criada pela árvore nascia
SEM PRAZO. Hoje o nó com `refId` (a tarefa, e também a ocorrência já fundida com
uma) abre o `TaskSheet` com a linha real; a ocorrência PREVISTA que ainda não
virou tarefa abre o mesmo editor já com a data dela. `addTreeTask` foi REMOVIDA:
inseria em `tasks` por fora do choke point e por isso só sabia gravar três
campos. A barra lateral trocou a projeção de 4 campos pelo `TaskList` canônico
(concluir, editar, DueBadge), e `loadRecordTree`/`loadRowPanel` passaram a
devolver as `TaskRow` inteiras e os responsáveis (o `TaskFormContext`), dentro
dos `Promise.all` que já existiam.

**A tarefa espelhada no Bitrix (0136, 09/09/2026).** A tarefa daqui pode virar
uma ATIVIDADE do CRM (`crm.activity.add`, TYPE_ID 6 / PROVIDER_ID CRM_TODO),
pendurada no negócio - o mesmo objeto que o time lê no feed do deal, ao lado
dos comentários e das mudanças de etapa. Não é o módulo Tasks do Bitrix: uma
tarefa de acompanhamento pertence à conversa do negócio, não a uma lista
paralela.

É FILA com dreno no tick que já existe, no molde do write-back (0032): a
chamada externa não pode ficar no caminho de quem salva a tarefa, senão o
portal fora do ar vira tarefa não criada AQUI. A `bitrix_writeback_queue` não
servia - `entity` tem CHECK ('deal','lead'), `record_id` é NOT NULL com FK para
`records` (uma tarefa não é registro), o dreno é fixo em `crm.*.update`, e ela
modela ATUALIZAÇÃO DE CAMPO, nunca devolvendo o id de algo criado.

Idempotência em duas camadas, como nas 0129/0130/0132: `uq_task_queue_pending`
`(task_id, op) where status='pending'` (salvar três vezes enfileira UMA
atualização) e `tasks.bitrix_activity_id`. Sem o id externo o dreno criaria a
mesma atividade a cada rodada, e não haveria como fechar lá a tarefa concluída
aqui - concluir manda `crm.activity.update` com `COMPLETED: 'Y'`.

A configuração é em CASCATA, do geral para o específico, resolvida no módulo
puro `lib/tasks/mirror-config.ts`:

1. **Base** - `data_sources.bitrix_activity_owner` ('deal' | 'lead' | null),
   em Configurações → Bases;
2. **automação/série** - `mirrorBitrix` no jsonb da ação, no editor da regra;
3. **tarefa** - o seletor do formulário.

`"herdar"` é o padrão e **não** equivale a `"nunca"`: é a ausência de decisão, e
é o que faz ligar o espelho na Base alcançar as séries que já rodam sem
editá-las. Nenhum nível atravessa o piso - sem registro com par no CRM não há
`OWNER_ID` onde pendurar a atividade, e a decisão devolve o MOTIVO para a tela
explicar em vez de só desabilitar. Toda Base nasce com o espelho desligado.

**A árvore passa a conduzir, não só a mostrar (10/09/2026).** Quatro lacunas
que só apareceram com o uso, e que têm a mesma raiz: a Tree sabia exibir o
acompanhamento e quase não sabia mexer nele.

*Criar uma segunda sequência.* Dava para ajustar a cadência DESTE registro e
pausar o atributo; criar outra série exigia sair para o Workflow. Agora o
cabeçalho tem "Nova sequência" e o nó de cada tronco tem o lápis, os dois
abrindo o MESMO `AutomationRuleEditor` do painel do quadro e da tela do
Workflow — `components/dashboards/charts/tree-series-sheet.tsx` é só o HOST
(catálogo, semente e o que fazer no salvar), o papel que
`workflow-rule-screen.tsx` cumpre lá. O dono é a **Base** do registro
(`AutomationOwner {kind:"source"}`), não o registro: uma série é uma regra que
vale para todos os que casarem as condições, e é por isso que ela nasce
DESLIGADA — ligar é dizer "isto vale para a Base inteira". O gate é o de
`saveAutomation` (admin para dono de Base); a RLS da 0127 segue sendo a
muralha, e a Tree esconde os botões de quem não pode em vez de deixar falhar no
save.

*Vários troncos.* Sem isso a sequência recém-criada não apareceria: o atributo
é ÚNICO por registro (`uq_record_attributes_record_key`) e o upsert do executor
é `ignoreDuplicates`, então a segunda série nunca chega a ser
`granted_by_rule_id` — ela existia só como tarefas soltas, sem tronco e sem a
ocorrência que ninguém abriu. `loadRecordTreeFacts` passou a receber `ruleIds`,
montados de `granted_by_rule_id` ∪ os `automation_rule_id` DISTINTOS das
próprias tarefas do registro (o fato, não um segundo registro de participação),
e o id do fato ganhou o namespace da regra (`occ:<ruleId>:<n>` — sem ele a 3ª
ocorrência de duas séries seria o mesmo nó). No `deriveTree`, com duas ou mais
séries cada uma ganha um nó SINTÉTICO `series:<key>` por cima das ocorrências
dela (o mesmo mecanismo do `kind:<k>` de `por_tipo`); **com UMA série a saída é
byte-idêntica à anterior**, e é isso que o teste pina. Os fatos que não são de
série (comentário, tarefa avulsa, alteração) seguem pendurando na ocorrência da
série PRIMÁRIA: reparti-los entre troncos exigiria inventar a qual sequência um
comentário "pertence", e ele não pertence a nenhuma — aconteceu num dia, e o dia
cai na janela de todas. O nó de sequência não é filtrável nem selecionável (não
é fato de ninguém).

*Concluir ou excluir uma ocorrência pergunta o que fazer com as demais.* Fechar
a 3ª quinzena e ver a 4ª e a 5ª ainda ali é o certo quase sempre, e o
exatamente errado quando o motivo foi "este lead não recebe mais
acompanhamento" — e aí a saída era apagar ocorrência por ocorrência enquanto o
tick recriava as futuras. `useTaskRowActions` é o dono único de concluir /
reabrir / excluir, então a pergunta entrou LÁ e vale em toda tela que lista
tarefa, não só na árvore: é a mesma decisão. "Encerrar" faz as duas metades —
apaga as ocorrências ABERTAS daquela série neste registro (mesma sequência de
`deleteTasksBulk`: lê o `bitrix_activity_id` antes do delete, enfileira o
`delete` do espelho depois de a RLS deixar passar) e grava `active:false` no
escopo do registro em `series_settings`. Só uma das metades seria um botão cujo
efeito some sozinho, ou uma tela que continua cobrando o que já foi decidido.
Concluídas nunca são tocadas e o atributo fica (pausar ≠ excluir): encerrar tira
o PREVISTO, não o que aconteceu. Reabrir não pergunta — ele não tira nada de
ninguém —, e "Retomar" no nó da sequência desfaz o desligamento (as apagadas não
voltam, e a tela diz isso).

Isso trouxe uma mudança de invariante em `resolveCadence`: o escopo `record`
passa a ser SEMPRE consultado na travessia do LIGA/DESLIGA, declarado ou não em
`overrideScopes`. Quem clica em "encerrar" na árvore não abriu o construtor e
não tem como saber quais escopos a regra declarou; um "não" que depende de
declaração prévia é um "não" que falha em silêncio. A travessia da CADÊNCIA
segue exigindo a declaração — lá a precedência é decisão do esquema.

*Concluir virou uma PALAVRA.* A v1.2 do `task-list` apostou que uma caixa
nativa (concluir) e um `<Checkbox>` do shadcn (selecionar) lado a lado se
distinguiriam pela forma. Não se distinguiram. `TaskCompleteButton` renderiza
"Concluir"/"Reabrir" e diz o que faz sem depender do `aria-label`; a caixa que
sobra é só a de seleção.

*Um defeito antigo, corrigido no caminho.* `lib/tree/load.ts` resolvia a
âncora SEM o `anchorFallback` da série — o executor o passa desde a 0132
(`evaluate.ts`), a árvore não. Uma série com "contar da criação" abria tarefas
que a Tree desenhava SOLTAS: sem tronco, e sem a ocorrência que ninguém abriu,
que é justamente o que ela existe para mostrar.

**"Comentar" e o "Salvar e analisar" (10/09/2026).** O verbo mudou (o anterior
não é o que esta organização fala) e mora em `TREE_COMMENT_VERB`, ao lado do
substantivo em `TREE_NODE_KIND_LABELS` — literal de tela é como a palavra errada
se espalhou por 37 arquivos na 0137. Junto, um defeito antigo: `NodeCard`
passava o nó clicado e `TreeWidget` o descartava, então "Comentar aqui" na 3ª
ocorrência fazia exatamente o mesmo que o botão do cabeçalho (o comentário nasce
com `created_at = now()` e pendurava na ocorrência de HOJE). O rascunho passou a
carregar o nó, e a EXCEÇÃO de parentesco é gravada logo após o `createComment`
por `setTreeParent` — a action existia desde a 0133 e não tinha um chamador
sequer.

O botão "Salvar e analisar" grava o comentário e pede à IA que decida se ele
pede um próximo passo com data. **O contrato é o `tarefas-edit` que já existe** —
mesmo formato, mesma versão, MESMO `validateTasksEdit`. O que esta superfície
tem de próprio é o ENUNCIADO (`lib/import/tasks/analyze-instructions.ts`, que
REUSA `buildTasksPromptText` e acrescenta o comentário, o contexto do registro,
a data de hoje em Brasília e a régua de prazo) e duas restrições que o core
impõe DEPOIS de validar: no máximo uma ação, e só `criar` — `editar`/`concluir`
mexeriam numa tarefa que ninguém mandou mexer, a partir de um texto que a pessoa
escreveu para si mesma.

**As quatro ações (10/09/2026).** A primeira versão propunha só `criar`, e o
comentário real raramente é só isso: "ele pediu para adiar a proposta para
sexta e cancelar a demo de amanhã" é um editar e um excluir, e a IA respondia
sugerindo uma TERCEIRA tarefa. Hoje a proposta cobre `criar`/`editar`/
`concluir`/`excluir`, até `MAX_COMMENT_TASK_ACTIONS` (3) por comentário — três
porque o cartão é de UM clique, e uma lista longa ali é uma lista que ninguém
lê antes de clicar.

`excluir` **não existia** no contrato, e a ausência era deliberada (precedente
do contrato de operações). Ela entra como MODO da superfície —
`validateTasksEdit(raw, ctx, { allowDelete: true })` —, o precedente literal do
`{ selection: true }` de `validateRecordsUpdate`: um validador só, com um flag,
nunca um segundo contrato. `/operacao/tarefas` segue sem exclusão, que é onde a
decisão foi tomada: numa tela de lista, apagar em lote a partir de linguagem
natural é destrutivo demais. Pelo mesmo motivo o SPEC é FUNÇÃO do modo
(`tasksSpec({ allowDelete })`) — a regra "NÃO existe ação de exclusão" e a que
ensina a usá-la não podem estar no mesmo prompt, e `TASKS_SPEC` segue
byte-idêntico para a outra tela.

**Ocorrência de série não se exclui por aqui.** Excluir uma sem desligar a
série NÃO GRUDA: `uq_tasks_series_occurrence` só impede recriar enquanto a
linha existe, então o tick reabre a ocorrência no minuto seguinte e a pessoa
acha que a ação falhou. Encerrar de verdade são as duas metades
(`endRecordSeries`), e isso é decisão humana no `TaskSeriesScopeDialog`. A
recusa vive no VALIDADOR, junto do ramo de `excluir` — é parte do que a ação
significa —, alimentada por `TasksEditContext.tasks[].fromSeries`. Editar
(remarcar) e concluir persistem e seguem permitidos.

**O executor por ação é compartilhado** (`lib/ai/apply-task-action.ts`,
extraído de `applyTasksCore`): é ele que guarda as duas armadilhas que custaram
caro — o `updateTask` monta o UPDATE do FormData INTEIRO (então o apply parte
da LINHA ATUAL e sobrepõe o delta, senão mudar só a data apaga descrição,
responsável e o vínculo com o registro) e a fase é choke point PRÓPRIO
(`moveTaskPhase`). Uma segunda cópia reencontraria as duas uma a uma. O
`recordId` do `criar` vai como ARGUMENTO, nunca do JSON — o contrato não
carrega vínculo com registro de propósito, e a tarefa nascida de um comentário
precisa nascer na árvore daquele. O apply devolve resultado POR ITEM: falha de
uma não aborta as outras.

**Decidir, não perguntar (11/09/2026).** O caso que forçou a mudança: "O Oscar
me pediu para contactar no final de outubro", num registro cuja série tem três
ocorrências abertas. A resposta foi *"existem múltiplas tarefas com o título
Acompanhar deal em Nutrição, especifique a data"*. Duas coisas erradas de uma
vez, e a primeira é estrutural: **o alvo era só o TÍTULO**, e numa série todas
as ocorrências se chamam igual — com as 3 abertas do padrão (`lookahead`),
`editar`/`concluir`/`excluir` caíam SEMPRE no ramo de ambiguidade. O verbo
`excluir` entregue na véspera nunca funcionou justamente nas tarefas de que a
Tree é feita.

A saída é uma segunda coordenada no alvo: **`tarefa_data`** (`YYYY-MM-DD`, ou
`null` para a sem prazo), filtrada em `resolveAlvo` ANTES do teste de
ambiguidade. O catálogo já publicava o prazo por tarefa; faltava o contrato
deixar a IA usá-lo. Não pode se chamar `data` porque em `editar` esse nome já é
a data NOVA. A ambiguidade segue ERRO quando nem a data resolve (mesmo título,
mesmo dia) — aí é empate de verdade —, e a mensagem sem a chave passou a ENSINAR
a saída em vez de mandar renomear a tarefa na tela, coisa que numa série não se
pode fazer. A chave vale nas DUAS superfícies: homônimo existe em
/operacao/tarefas também, e é um contrato só. `serializeTasksEdit` a devolve ao
fio quando foi ela que desempatou, senão a prévia reinjetada cairia de novo no
erro que acabou de resolver.

A segunda coisa errada era a pergunta. Quem escreve um comentário não está dando
uma ordem, e devolver "especifique qual" transforma um atalho de um clique em
trabalho que a pessoa não tinha antes de escrever. A régua de escolha ficou no
ENUNCIADO (é julgamento, não validade) e é PRÓPRIA desta superfície — em
/operacao/tarefas houve ordem direta, e ali perguntar segue certo: em geral a
relevante é a PRÓXIMA a vencer; quando o comentário empurra o assunto para uma
data, são relevantes todas as que venceriam antes dela; na dúvida, age sobre a
mais próxima e diz em `notas` o que deixou de fora. Recusar só no empate real.

**`adiar_sequencia`: a primitiva honesta (11/09/2026).** "Contactar no fim de
outubro" sobre uma série não é N edições de tarefa. Remarcar as três ocorrências
para 31/10 empilha três tarefas iguais no mesmo dia, e o tick abre a quarta
assim mesmo — o que a frase quer dizer é *"não me peça isso até lá"*, uma
decisão sobre a SEQUÊNCIA. O verbo entra atrás do modo `allowSeries` (mesmo
molde de um-validador-um-flag), com a série resolvida pelo RÓTULO contra o
catálogo fresco; a `key` nunca vem do JSON. `TasksEditContext.series` só é
publicado quando o registro TEM série e o usuário pode gravar a exceção
(admin/gestor, a RLS da 0132) — propor o que ele não poderia aplicar seria um
cartão que só falha depois do clique.

O apply vai por `snoozeRecordSeries` (`lib/tasks/actions.ts`), que é o mesmo par
de metades do `endRecordSeries` — extraído para `dropOpenOccurrences`, não
copiado: apaga as ocorrências ABERTAS que venceriam ANTES do dia combinado
(lendo `bitrix_activity_id` antes do delete, invariante 38; as posteriores já
estão onde deveriam) e grava `active:false` + `snooze_until` na linha de escopo
`record`. As duas metades, ou nenhuma: só a primeira o tick desfaz, e só a
segunda deixa a tela pedindo o que já se adiou.

O `snooze_until` (0139) foi desenhado para NÃO abrir ramo novo em lugar nenhum:
a linha com `active = false` + `snooze_until = D` vale como "desligada ATÉ D", e
a travessia de liga/desliga de `resolveCadence` só ganhou a condição
`hoje < snooze_until`. `occurrencesToOpen` e o tick ficam intocados — a série
volta sozinha porque a exceção EXPIROU, não porque alguém a religou, e uma
rodada perdida nunca deixa um registro adiado para sempre. Consequência
assumida: ao vencer o adiamento, a ocorrência devida naquele dia do calendário
nasce com o prazo dela, que pode estar alguns dias atrás — é o calendário sendo
honesto, e antecipar a data seria inventar um combinado que ninguém fez.

A régua de prazo: **o prazo dito no comentário vence sempre**; sem prazo dito,
o intervalo usual de follow-up numa venda SMB de SaaS (proposta enviada: 2 dias
úteis; sem resposta: 3–5 dias; reunião marcada: a véspera; objeção de momento:
a data citada ou 30 dias; nutrição: 14 dias), sempre como data ABSOLUTA.

Duas decisões de desenho que valem registrar. A primeira: `acoes: []` é
RESPOSTA, não erro — a pergunta é "vale agendar?", e "não" é o caso mais comum.
Como `validateTasksEdit` recusa a lista vazia (e recusa com razão: em
/operacao/tarefas a pessoa PEDIU alguma coisa), o core a reconhece ANTES do
validador, em `readEmptyAnswer` — que não interpreta ação nenhuma, só reconhece
o envelope. Sem esse caminho, o laço tentaria três vezes e devolveria erro para
o comportamento certo. A segunda: o apply NÃO chama `applyTasksCore`, porque o
contrato `tarefas-edit` não carrega vínculo com REGISTRO (é decisão dele) e a
tarefa que nasce de um comentário precisa nascer NA ÁRVORE daquele registro — o
`record_id` entra no FormData do lado de cá, e o choke point segue sendo
`createTask`. A IA nunca escreve (invariante 25): o cartão "Agendar «título»
para dd/mm?" é um clique de gente, e quem re-valida com catálogo fresco e grava
é o servidor.

**O dock das sugestões (11/09/2026).** O terceiro defeito do mesmo relato:
*nada na tela dizia que a análise estava acontecendo*. O spinner existia, mas
`submitDraft` chamava `setDraft(null)` ANTES de disparar a IA — e o compositor,
que o continha, desmontava no mesmo frame. A tela ficava literalmente muda.

Mover o feedback para outro canto do widget não resolveria o resto do pedido:
poder responder à IA sem escrever um comentário novo, e manter VÁRIAS conversas
em andamento para comentar no próximo registro enquanto a análise do anterior
roda. Nada disso cabe num estado do widget Tree, que segue o registro em foco
(remonta a cada clique da tabela) e some ao trocar de aba. O estado subiu para
`AiSuggestionsProvider` (`components/dashboards/ai-suggestions-context.tsx`),
montado ao lado do `RecordFocusProvider` no `dashboard-client`, e a tela é o
`AiSuggestionsDock`: um pop-up flutuante, NÃO modal (a pessoa continua
trabalhando), minimizável para um botão com a contagem do que espera decisão, e
UM só para todas as conversas — com três análises em curso, três cartões
empilhados cobririam o painel, então a moldura é a mesma e `‹ 2/3 ›` troca o
conteúdo. O log é o `AiChatLog` que o painel de dashboards e o sheet da Home já
usam; um segundo componente de conversa seria a régua paralela da invariante 25,
e este já sabe desenhar o estado "gerando".

**O turno não é Server Action, e isso não é detalhe de transporte
(11/09/2026).** A primeira versão do dock chamava `runCommentThread` como
action, e o defeito apareceu no uso: *enquanto a IA analisava um comentário, a
Tree não carregava outro registro*. A causa é do Next, e está na doc desta
versão — *"dispatches Server Actions one at a time per client… use a Route
Handler for non-mutation requests"*. Um turno dura até 240s
(`AI_LOOP_TURN_BUDGET_MS`), `loadRecordTree` também é action, e ela ficava na
fila atrás dele; valia para o painel inteiro (filtro rápido, salvar widget,
kanban). Era o oposto do que o dock existe para fazer.

O turno passou para `/api/tree/ai-turn`, o terceiro da mesma família
(`/api/dashboards/[id]/ai-turn`, `/api/operacao/[scope]/ai-turn`), rodando o
MESMO `runCommentThreadCore` e recuperando à mão o **anti-CSRF**
(`origin === host`) que a action tinha embutido — a única proteção que se perde
ao sair dela. Só o turno saiu: abrir o fio é um insert, e aplicar/descartar são
mutações, que é o caso em que a doc manda ficar na action.

O formato é NDJSON com o estado SEMPRE na última linha (inclusive em erro de
gate), e não é enfeite: um POST de dois minutos sem byte trafegando apanha de
timeout de ociosidade em proxy — daí também o `x-accel-buffering: no`. Como o
cano passou a existir, o `onThought` do laço de geração chega ao `busyDetail`
que o `AiChatLog` já tinha, e a espera deixou de ser opaca; o raciocínio é
guardado POR FIO (`thoughts: Map`), porque duas conversas podem transmitir ao
mesmo tempo e um campo só as misturaria. O laço de leitura tem dono ÚNICO,
`readNdjsonTurn` (`lib/ai/read-ndjson-turn.ts`): ele estava copiado byte a byte
nos dois painéis, e este seria a terceira cópia.

A conversa é PERSISTIDA em `tree_ai_threads` (0139), no molde da 0124 — com uma
diferença: lá a chave é o escopo (uma sessão por tela), aqui são várias
simultâneas por usuário, então a linha tem `id` próprio. Como na 0098, o
SERVIDOR é dono dos turnos e da prévia: a réplica manda só o texto dela, e
`applyCommentThreadCore` lê o JSON da LINHA (nunca de um argumento) e
RE-VALIDA com catálogo fresco. A prévia pendente entra no enunciado do turno
seguinte com a semântica "a sua resposta SUBSTITUI esta proposta inteira" — a
mesma do painel de dashboards; sem ela, "só a próxima" chegaria sem o que está
corrigindo. Abrir o fio e rodar o turno são DUAS actions de propósito: a
primeira é rápida e grava a linha com o comentário já dentro, que é o que o dock
mostra enquanto a IA trabalha (e o que faz um F5 no meio da análise reencontrar
a conversa em vez de perdê-la). Falha parcial no apply mantém o fio ABERTO: é
nele que se pede o conserto do que não entrou.

Testes: `lib/attributes/registry.test.ts`, `lib/series/{occurrence,cadence}.test.ts`
(incl. `occurrencesAhead` nunca andando para trás e o `anchorFallback`),
`lib/records/field-history.test.ts` (a data sai do audit mesmo com
`field_modified_at` vazio - o caso real dos 36 deals),
`lib/kanban/automations/series.test.ts` (a trava, o 23505 no-op, as 5 futuras,
o atributo pausado e a não-regressão das quatro ações existentes),
`lib/tree/{derive,selection}.test.ts` (as três formas sobre os mesmos fatos; o
nó re-pendurado vencendo a derivação; e, na v1.2, os vários troncos — com UMA
série a saída byte-idêntica, com duas o agrupador por série e o fato avulso na
primária),
`lib/import/tasks/analyze-instructions.test.ts` + `lib/ai/analyze-comment.test.ts`
(o enunciado reusando o SPEC em vez de copiá-lo; `readEmptyAnswer` e o
estreitamento para uma ação `criar`),
`components/kanban/automation-rule-editor.test.ts` (o round-trip da série, que
apagava `from`/`description`/`maxOccurrences`) e
`lib/{tasks/mirror-config,sync/bitrix/task-mirror}.test.ts` (a cascata dos três
níveis e a idempotência do dreno, com o cliente Bitrix dublado).

### 4.25 O Bitrix nos dois sentidos, e o vocabulário como dado (0137, 10/09/2026)

A 0136 entregou metade do espelho: a tarefa daqui vira atividade lá. Faltava
tudo o que acontece DO OUTRO LADO — concluir, apagar, criar, comentar.

**O obstáculo, e por que a solução óbvia não serve.** Concluir uma atividade
NÃO mexe no `DATE_MODIFY` do negócio. O reconcile inteiro é
`">=DATE_MODIFY": since` (`buildReconcilePlan`), então o deal cuja única
mudança foi "o vendedor fechou a tarefa" jamais volta na janela: a conclusão
feita lá é invisível para o sync.

A regra certa — *os registros com atividade pendente são conferidos
independentemente de período* — vale, mas o objeto a buscar **não é o deal**:
reler o deal não diz nada sobre as atividades dele. O que se lê fora do período
é a **lista de atividades daqueles donos** (`crm.activity.list` com
`@OWNER_ID`). E ela resolve duas coisas de uma vez, porque a EXCLUSÃO só se
detecta por ausência: a atividade apagada não emite evento nenhum, ela
simplesmente não volta na lista do dono.

**Por isso o inbound não é uma fase do plano.** O runner é passo a passo e não
guarda o que já viu entre páginas — não teria como distinguir "sumiu" de "está
na página seguinte". `syncBitrixActivitiesInbound`
(`lib/sync/bitrix/activity-inbound.ts`) lê o dono INTEIRO de uma vez, em lotes
de 40, com orçamento próprio, no molde de `runAutoMatchIncremental` e
`reconcileAllKanbanAllocationFields`.

**Onde ele roda (corrigido em 10/09/2026).** A 0137 pendurou o gancho no ramo
`phaseIndex >= plan.length` de `stepJob`, e esse ramo é INALCANÇÁVEL: o
`phase_index` só chega ao fim do plano no MESMO update que grava
`status:'done'`, e o passo seguinte volta no guard de estado terminal. O bloco
`if (done)` que de fato executa chamava os outros quatro ganchos pós-job e
esquecia esse — resultado, a leitura de volta nunca rodou, nem pelo tick, nem
pelo botão Reconciliar. Hoje ele roda em DOIS lugares, e a divisão é por
CUSTO no portal:

- **no tick de minuto**, com `{ comments: false }` — conciliar tarefas é UMA
  chamada de `crm.activity.list` por lote de 40 donos, então cabe;
- **no `if (done)` do job**, rodada completa (~1×/hora com o reconcile
  automático) — os comentários são uma chamada POR registro, e isso não cabe
  num tick de minuto.

Roda inclusive quando o job não escreveu nada: um job vazio é exatamente o caso
em que há conclusão esperando para ser lida.

**"Não vi" não é "não existe".** `listActivities` devolve `{ items, truncated }`:
a leitura pode parar antes do fim da lista (teto de 20 páginas, orçamento de
tempo). Com `truncated`, o ramo de EXCLUSÃO é pulado — conclusão e criação
seguem, porque dependem do que VOLTOU, não do que faltou. Sem essa guarda, um
dono com muitas atividades apagaria em definitivo as tarefas das páginas não
lidas.

**Quem escreve o quê** — a linha que evita o cabo de guerra:

| Fato | Dono |
| --- | --- |
| Título, descrição, prazo, responsável de tarefa já espelhada | **daqui** (o outbound leva) |
| `COMPLETED` de atividade existente | **de lá** |
| Atividade que sumiu da lista do dono | **de lá** — apaga a tarefa, de vez |
| Atividade CRM_TODO sem tarefa aqui | **de lá** — cria a tarefa |

O inbound **nunca** sobrescreve o conteúdo de uma tarefa que já tem
`bitrix_activity_id`. É isso que dispensa inventar um `isProtected` para
`tasks` (a invariante 36 explica por que `field_modified_at` não serviria), e é
isso que evita o pingue-pongue: o inbound escreve DIRETO, sem enfileirar de
volta.

**Escopo declarado:** só `PROVIDER_ID = 'CRM_TODO'` (TYPE_ID 6) vira tarefa —
o mesmo objeto que nós criamos. Ligação, e-mail e reunião também são
atividades no CRM, e importá-las encheria a lista de tarefas de coisa que
ninguém abriu. E só em Base com `bitrix_activity_owner` configurado.

**Três buracos do lado de SAÍDA, que viravam laço com o inbound.** Eles já
existiam como assimetria; com a leitura de volta viravam defeito permanente:

- `reopenTask`, `moveTaskPhase` e `rescheduleTask` não espelhavam. Reabrir aqui
  seria re-fechado pela leitura seguinte, **para sempre**. Os três passaram a
  enfileirar `update`.
- `deleteTask` não avisava o Bitrix, e apagava o `bitrix_activity_id` junto: a
  atividade ficava órfã no feed, e o inbound a reimportaria como tarefa nova.
  Agora a ordem `delete` é enfileirada ANTES do delete da linha — e a FK da
  fila virou `on delete set null` (0137) justamente para a ordem sobreviver;
  com o `cascade` da 0136, enfileirar depois sumia com a própria ordem.
- `uq_task_queue_pending` é `(task_id, op)`, e NULL não casa com NULL num
  índice único: as ordens sem tarefa ganharam índice parcial próprio por
  `activity_id`.

**Anotação ↔ comentário.** `createComment` (o choke point de 0066) enfileira
`comment_add`; a fila ganhou `target` com default `'task'`, para as linhas
gravadas pela 0136 não mudarem de significado. A leitura de volta puxa
`crm.timeline.comment.list` **só nos registros com o atributo `tree` ativo** —
é uma chamada por registro, e é neles que o acompanhamento é lido.
`comments.bitrix_comment_id` é o que impede o nosso próprio comentário de
voltar como uma segunda anotação. `comments` NÃO ganhou `organization_id`: é
transitiva ao registro desde a 0066 e a RLS depende disso; o inbound escopa
pelos registros da org.

**Atividades que nascem no Bitrix (09/10/2026, 0152).** O acompanhamento
passou a ser criado pela automação DO Bitrix, e a regra de série daqui foi
desligada. Três ajustes na leitura de volta (`activity-inbound.ts` v1.3):
- atividade CRM_TODO DESCONHECIDA só vira tarefa em registro com o atributo
  `tree` ATIVO. O dono que entra só por ter tarefa espelhada aberta continua
  conciliando conclusão/exclusão das tarefas já conhecidas, mas não importa o
  resto da timeline;
- concluída lá só entra se a conclusão (`LAST_UPDATED`, fallback `END_TIME`)
  cair a partir de `TREE_IMPORT_LOOKBACK_DAYS` (30) antes da ATIVAÇÃO do Tree
  (`record_attributes.config.activatedAt`, senão `created_at` — devolvida pela
  RPC `activity_inbound_owners` desde a 0152), e entra com essa data em
  `completed_at`, não com `now()`. Sem data de conclusão não entra;
- **carga inicial**: ligar o Tree (`grantRecordAttribute` na inserção,
  `setRecordAttributeStatus(…,'ativo')` ao retomar) grava `activatedAt` +
  `inboundLoad: 'pending'` e dispara `loadRecordActivitiesNow` por `after()` —
  quem clicou não espera. Ela reusa `reconcileOwnerBatch`/`pullComments` com um
  lote de um dono e grava `'done'`/`'error'`. Rede de segurança:
  `runPendingInitialLoads` no tick de sync, antes da rodada normal. A Tree lê o
  estado (`TreeData.inboundLoading`) e mostra uma faixa discreta, re-buscando
  em silêncio a cada 5 s até terminar.
Junto: série de regra DESLIGADA não projeta tronco na Tree
(`projectableSeries`, `lib/tree/series-rules.ts`) — o tick não criaria mais
aquelas ocorrências, e desenhá-las seria uma fila de ocorrências que nunca vão
existir.

**Atividades de TODOS os negócios (11/10/2026, 0154).** O filtro "Tem tarefa"
voltava vazio: só existiam tarefas dos registros com Tree ativo, e só do tipo
CRM_TODO. Os dois cortes da 0152 caíram (`activity-inbound.ts` v1.4):
- a regra de importação é ÚNICA (`shouldImportActivity`): QUALQUER dono,
  QUALQUER tipo (ligação, e-mail, reunião…); pendente entra sempre; concluída
  só se a conclusão for dos últimos `IMPORT_DONE_LOOKBACK_DAYS` (90) — sem data
  de conclusão não entra;
- concluída que nasceu lá entra **SOMENTE LEITURA** (`tasks.read_only`, 0154):
  o trigger `enforce_tasks_read_only` recusa UPDATE/DELETE de usuário
  autenticado (service role passa; a cascata da purga de registro também, por
  `pg_trigger_depth() > 1`). Reaberta lá, volta ao normal — `syncKnownTaskState`
  mexe na coluna só em tarefa com `created_by` nulo (a que nasceu lá). A tela
  troca concluir/editar/excluir pelo selo "Bitrix · somente leitura"
  (`useTaskRowActions().readOnly`), e a exclusão em massa pula a linha;
- **descoberta** (`lib/sync/bitrix/activity-discovery.ts`): a conciliação por
  dono só lê quem JÁ tem algo aqui, então a atividade nascida lá em negócio sem
  nada aqui não tinha porta de entrada. A descoberta varre
  `crm.activity.list` por ENTIDADE (as Bases com `bitrix_activity_owner`), sem
  lista de donos, em três fases com cursor em `sync_config`
  (`bitrix_activity_discovery`, por org): todas as pendentes (por ID), as
  concluídas de 90 dias, e daí em diante só o que mudou (`>=LAST_UPDATED`).
  Roda no tick de sync antes da leitura de volta, até 10 páginas por rodada; o
  cursor só anda pelo que foi PROCESSADO (página cortada pelo orçamento é
  relida). Exclusão segue com a conciliação por dono — todo registro com
  pendente importada passa a ser dono dela (`activity_inbound_owners`).

**Leads e processos inteligentes (11/10/2026, 0155).** A descoberta e a
conciliação por dono iteram as ENTIDADES das Bases que espelham (não mais o par
fixo deal/lead), com `OWNER_TYPE_ID` e o ID nativo pelos helpers de
`lib/sync/bitrix/entities.ts`. O cursor da descoberta guarda os tipos de dono
cobertos; tipo novo (lead ligado, processo aprovado) recomeça a fase 1 — sem
isso o cursor já estaria no incremental e as pendentes antigas do tipo novo
nunca entrariam. Reprocessar os tipos antigos é idempotente (§4.5).

**Fora de escopo, dito:** ler o feed inteiro do Bitrix (mudança de etapa já
chega pelo sync de campo, e reimportá-la duplicaria o `audit_log`) e espelhar
EDIÇÃO de comentário.

**O vocabulário virou dado.** Uma entrega anterior escreveu no código um
substantivo de domínio que esta organização não usa, e ele se espalhou por 37
arquivos — código, UI, testes e os quatro documentos. Rótulo errado no fonte
não é erro de digitação: ele reaparece em toda tela nova, e a correção seguinte
tem de varrer o repositório de novo. Duas defesas:

1. o substantivo de cada ocorrência é DADO — `SeriesConfig.noun` (a automação)
   e `tasks.occurrence_noun` (a tarefa individual), com padrão
   `DEFAULT_SERIES_NOUN = "Tarefa"` e UM dono da frase, `occurrenceLabel`
   (`lib/series/types.ts`). A cadeia é tarefa → série → padrão, e o título da
   tarefa continua vencendo tudo no tronco quando existe;
2. `lib/series/noun.test.ts` tem a guarda ESTÁTICA: nenhum `.ts`/`.tsx` fora de
   uma allowlist de dois arquivos (ambos DADO real de negócio — um segmento de
   mercado e o rótulo de um campo que existe no Bitrix) pode reintroduzir o
   radical.

**Junto, dois defeitos corrigidos.** A Tree não conseguia concluir nem excluir
nada: o único gesto por nó era abrir o `TaskSheet`, que por desenho só cria e
edita. Agora o nó reusa `useTaskRowActions` (o MESMO hook da lista de tarefas —
uma segunda cópia seria a régua paralela da invariante 25), a anotação tem
lixeira pelo `deleteComment` que já existia, e o nó livre ganhou
`deleteTreeNode` (a única ação de fato nova: `tree_nodes` só ganhava linha,
nunca perdia). Nó de "Alteração" segue sem ação — é fato do `audit_log`. E
`lib/tree/load.ts` lia `audit_log.created_at`, coluna que não existe (é
`changed_at`, 0006): o PostgREST errava, `changes` voltava null e **os nós de
alteração nunca apareceram**, em silêncio, desde que a Tree existe.
`addTreeNote` também passou a chamar `createComment` em vez de inserir direto —
ela não emitia `comment.created`, então nenhum webhook via a anotação feita
pela árvore.

Testes: `lib/sync/bitrix/activity-inbound.test.ts` (conclusão, reabertura,
exclusão por ausência, criação, o descarte do que não é CRM_TODO e a garantia
de que o título nosso não é sobrescrito), `lib/sync/bitrix/task-mirror.test.ts`
(as ordens `delete` e `comment_add`, com a de exclusão vivendo SEM tarefa),
`lib/series/noun.test.ts` (a cadeia do substantivo e a guarda estática) e
`components/dashboards/charts/tree-widget.test.ts` (as ações do nó vindo do
hook da lista, e o `changed_at`).

**Seleção múltipla, e o espelho que faltava no lote (10/09/2026).** Concluir e
excluir dez tarefas era dez cliques com um `router.refresh()` entre cada um. A
metade do servidor já existia — `completeTasksBulk`/`deleteTasksBulk` foram
construídas para a seleção do kanban e usadas só por ela —, mas **elas não
espelhavam no Bitrix**. Antes da 0137 isso era assimetria; depois virou
regressão: concluir em lote deixava as atividades ABERTAS no CRM e a leitura de
volta reabria todas na sincronização seguinte, e excluir deixava atividades
órfãs que o inbound reimportava como tarefas novas. As duas passaram a
enfileirar — o excluir lendo o `bitrix_activity_id` ANTES do delete (depois a
linha some) e enfileirando DEPOIS de a RLS deixar passar, a mesma sequência do
unitário. A resolução de Base é **em lote** (`loadMirrorOwners` +
`enqueueTaskMirrorMany`): `mirrorTaskAfterWrite` resolve por tarefa, e 200
itens dariam 400 consultas.

Do lado da tela, o `Set`/toggle/poda/Esc estava copiado em `records-table` e
`kanban-board`, e as quatro superfícies novas iam somar mais quatro cópias.
Ele virou `lib/feedback/use-bulk-selection.ts`, com duas regras que nenhum
consumidor deve reimplementar: a seleção é **podada contra os ids vivos**
(item que saiu da tela sai da seleção — ação em massa não mira o que ninguém
vê, e a poda é durante o render, nunca num efeito) e o universo do "selecionar
todas" é a **lista filtrada em tela**, jamais a consulta inteira. A pill
sticky virou `components/ui/bulk-bar-shell.tsx`, com os nomes acessíveis
(`role="toolbar"` / "Ações em massa") como contrato — é o que faz os testes de
seleção que já existiam valerem nas telas novas.

`TaskList` ganhou seleção por props **opcionais**: ele tem cinco consumidores e
só três a ligaram, então ausência = lista byte-idêntica (pinado em teste). A
caixa de selecionar é o `<Checkbox>` do shadcn, ao lado da caixa NATIVA de
concluir — duas caixas iguais lado a lado seriam armadilha; formas e rótulos
distintos, não.

Na **Tree** a cascata é tri-estado e vive num módulo puro
(`lib/tree/selection.ts`): marcar o pai marca o galho, e desmarcar um filho
deixa o pai parcial preservando os irmãos. Isso só fecha porque a fonte da
verdade são as **folhas** e o estado do pai é derivado — guardar "o pai está
marcado" tornaria esse gesto indecidível. Nó de **Alteração** nunca entra na
seleção (é fato do `audit_log`), e a seleção mista é repartida por tipo para a
action dona de cada um: `deleteTasksBulk`, `deleteCommentsBulk` (novo) e
`deleteTreeNodesBulk` (novo).

### 4.26 Base manual: números digitados que se misturam aos registros (0142, 17/09/2026)

**O problema.** Todo número que um widget calcula vem de `records`, via
`run_widget_query`. Há métricas que não valem o custo de virar registro: 5.261
contas alcançadas por e-mail em agosto é **um número**, não 5.261 linhas. Quem
analisava mensageria ficava com duas saídas ruins — cadastrar o que não quer
cadastrar, ou não falar do assunto no dashboard. O pedido concreto era mais
forte que "anotar em algum lugar": dividir registros vindos do Sync por um
número digitado à mão ("conversão = negócios fechados ÷ e-mails respondidos"),
o que obriga o número manual a ser um **operando de primeira classe**.

**A forma.** Dois objetos, e a distinção é load-bearing:

- **`manual_series`** — o DADO nomeado. A `key` é o `<chave>` do ref
  `manual:<chave>` que as fórmulas citam; o rótulo é editável, a chave não.
  Mudá-la orfanaria em silêncio toda fórmula gravada (mesma razão do
  `presetKey`).
- **`manual_entries`** — o LANÇAMENTO: valor, período próprio e, opcionalmente,
  responsável/operação. Vários lançamentos do mesmo dado SOMAM.

A base é **GLOBAL por organização, porém OCULTA**: não é linha de
`data_sources`, não tem `record_type` e nunca entra em `widgets.sources`. Por
isso não aciona `planSourceLegs` nem o par `run_widget_query`/`_snapshot`, que
ficam **INTOCADOS** (invariante 1) — toda a resolução é no ENGINE.

O índice único `(organization_id, series_id, period_start, period_end,
responsible_id, operation_id) nulls not distinct` é o que faz "ir atualizando
conforme o mês avança" ser um UPSERT em vez de uma segunda linha, na mão e pela
IA. `nulls not distinct` porque "sem operação" é UMA atribuição, não infinitas.

#### As quatro formas de contar (`lib/manual-base/spread.ts`)

"3520 mensagens em agosto" responde a perguntas diferentes conforme o recorte,
e a escolha é de quem lança — por isso vive na LINHA:

| modo | o que faz |
|---|---|
| `ancora` | vale INTEIRO na janela que contém o início do lançamento |
| `intersecao` | vale INTEIRO em toda janela que TOCA o lançamento (repete por bucket, de propósito — o rótulo da UI diz isso) |
| `contido` | vale só quando o lançamento cabe INTEIRO na janela |
| `diario` | valor ÷ dias do lançamento; só os dias dentro da janela contam |

"Janela" é a MESMA coisa em dois papéis: o período do dashboard e o bucket de
uma dimensão de data. Existe UMA função (`manualValueForWindow`) — duas
divergiriam no primeiro caso de borda. Tudo em strings `YYYY-MM-DD` de
Brasília; `Date` só aparece como aritmética sobre `Date.UTC` (invariante 11).

#### Como um lançamento casa com uma linha do RPC

`lib/manual-base/buckets.ts` caminha os **dias** do lançamento (recortados pelo
período) e agrupa por tupla. Caminhar dias, em vez de montar uma janela por
bucket, é o que faz `weekday` funcionar: as segundas-feiras de agosto não
formam um intervalo contíguo.

As chaves de bucket saem de `bucketCanonicalValue` (`lib/widgets/bucket-merge.ts`)
— o MESMO helper que espelha o `date_trunc`/`extract` das RPCs (invariante 7);
nunca monte um formato de bucket ali. E os DOIS lados são normalizados antes de
comparar: o PostgREST serializa um bucket mensal como `2026-08-01T00:00:00` e o
merge client-side como `2026-08-01`. Normalizar, em vez de adivinhar a
serialização, torna a costura imune a isso.

**Dimensões projetáveis:** qualquer DATA com transform, `responsible_id` e
`operation_id`. Qualquer outra (fase, campo personalizado, Base) faz a métrica
manual degradar para `"—"`. Um lançamento de mensageria não tem como se
repartir por `stage`, e um rateio inventado é pior que dizer "não sei".
`transform: "none"` também fica fora: o RPC agrupa por INSTANTE, e um
lançamento só tem dia.

#### No engine: basis, não const

`manual:<chave>` entra como **chave de basis** (`basisKeysFor`/`buildCtx`, molde
do `aggif:`), não como const abaixado igual ao `meta:`. A diferença decide o
subtotal: `foldBasis` é aditivo, e aditivo é o que uma QUANTIDADE quer — o
total do trimestre é a soma dos meses. Uma meta não pode somar; e-mails
enviados podem.

`basisMetric(key)` JAMAIS pode receber uma chave manual (viraria coluna
inexistente no RPC), então todo laço que a chama ramifica por
`isManualBasisKey` antes — os mesmos pontos em que já ramificava por
`isCondBasisKey`: `engine.ts` (5 sítios) e `formula-metric.ts` (2).

**Onde a aplicação roda é correção, não detalhe.** `applyManualBase`
(`lib/manual-base/resolve.ts`) é chamada no FIM de `computeRows`, DEPOIS de
`contractCaseRows` e `mergeRowsByBucket`. Uma dimensão `custom:` com transform
chega do RPC agrupada pelo valor CRU e só vira bucket no merge client-side;
aplicar antes faria duas linhas do mesmo mês receberem o mesmo valor manual, e
a fusão somaria as duas.

**Linhas sintéticas.** Um widget de mensageria tem métricas TODAS manuais: o RPC
devolve zero linhas e não haveria barra para desenhar. As tuplas que só existem
na Base manual viram linhas, com as métricas de registro em 0 (contagem) ou
`null`. É um desvio consciente da regra do `Metric.sources` ("grupo que só
existe na perna não vira linha"), e só liga quando há ref manual — widget
existente fica byte-idêntico. Como a rotulagem de FK e a ordenação acontecem
depois, em `runWidget`, a linha sintética sai rotulada e ordenada de graça.

**Caminho escalar.** `runCalculatedWidget` não tem dimensão: a janela é o
período DA INVOCAÇÃO (e o período de COMPARAÇÃO tem a dele — sem isso `VARPCT()`
compararia o número manual com ele mesmo e daria sempre 0%). Fórmula só de
operandos manuais resolve com **ZERO RPCs**, como a de meta.

**Onde degrada:** os caminhos por REGISTRO — modo lista
(`record-list-table.tsx`), "Agrupar período" (`runWidgetByPeriod`) e o
detalhamento da Remuneração (`lib/comp/detail.ts`) — pulam a chave: não há
registro a que atribuir o número. Operando ausente ⇒ `"—"`, a mesma degradação
documentada dos operandos com escopo nesses mesmos caminhos.

**A Remuneração não oferta o operando** (`plan-editor`/`plan-validate`/
`ai/comp-plan` passam `[]`): ali o resultado vira dinheiro na folha, e um
operando que o caminho de apuração não resolve viraria "—" (ou um total menor)
sem erro nenhum.

#### O catálogo obrigatório

`AggCatalogInput.manualSeries` é campo **OBRIGATÓRIO**, pela mesma razão do
`goalMetrics`: sítio esquecido tem de ser erro de compilação, nunca um save
rejeitando fórmula que o editor aceitou. Foram 14 sítios na introdução.
`buildManualFields` não existe como lista paralela — os refs saem de
`manualOperandRefs` (calc-metrics), e só de lá.

E o catálogo obrigatório **não bastou** (17/09/2026). O operando era ofertado
corretamente e **recusado no save**: `validateCondAggRefs` monta o allowlist dos
refs válidos FORA de SOMASE percorrendo o catálogo, e só recolhia `GOAL_GROUP` —
embora o comentário ao lado e o cabeçalho da v2.7 afirmassem que o
`MANUAL_GROUP` compartilhava o allowlist. Toda fórmula que citasse um número
digitado — inclusive a conta que motivou o recurso — morria com a mensagem
"só pode aparecer dentro de SOMASE/CONT.SE/MÉDIASE", nos seis call sites
(widget calculado, métrica ad-hoc, Nota, e o validador do servidor que cobre
/campos e o save de widget). A lição não é o `else if` esquecido: é que **um
grupo novo no catálogo tem DOIS lados** — a oferta e a validação — e só o
primeiro tem teste de tipo. O set passou a chamar-se `perQueryValues` (o que ele
de fato guarda: meta e Base manual, os dois VALORES por consulta) e
`calc-metrics.test.ts` ganhou o caso que faltava, espelho do que já existia
para o `meta:`.

#### A métrica DIRETA (17/09/2026)

`field: "manual:<chave>"` — uma métrica que é o número digitado, sem fórmula
nenhuma. O ENGINE sempre soube resolvê-la (`parseManualRef` em `runWidget`,
`applyManualBase` gravando `row[metric_N]`, com testes em
`lib/manual-base/engine.test.ts`); o que não existia era como **criar** uma:
nem o construtor a ofertava, nem o importador a aceitava. Era uma capacidade
testada que nenhum caminho de escrita alcançava — e a queixa que a revelou foi
exatamente essa ("tentei adicionar como Métrica e não achei"), com o manual de
construção §2.7 já prometendo o dropdown.

- **Construtor**: as séries entram em `metricOptions` (widget-builder) com
  `group: MANUAL_GROUP` e **sem `chips`**, como os sentinelas `*` e
  `calc:formula` — a Base manual não pertence a Base alguma, então aparece em
  qualquer chip de fonte. Na linha, `isManual` desliga três controles que não
  significam nada ali: a AGREGAÇÃO (o valor já é a soma dos lançamentos do
  recorte — `agg` é ignorada pelo engine), o menu "Configurar campo" (não há
  `field_definitions` para uma série) e "Bases da métrica" (sem `record_type`).
- **Rótulo**: a série não é `AvailableField`, então `fieldLabel` devolvia o ref
  cru e o eixo sairia "Soma · manual:emails_replied". Dono único da resolução é
  `manualSeriesLabel` (`lib/manual-base/types.ts`), consumido pelo construtor e
  pelos dois sítios de rótulo do engine — `runWidget` (que já tem
  `manualBase.series` carregado) e `runWidgetByPeriod`, que **degrada a métrica
  para "—" por design** mas ainda precisa do cabeçalho certo, e por isso lê só
  os DADOS via `loadManualSeries` (`cache()`d).
- **Importador**: o prefixo **NÃO** entrou no `checkRef`, que também valida
  dimensão, filtro e coluna — afrouxar ali abriria as três, e a Base manual não
  é projetável como dimensão nem filtrável. O ramo vive na métrica
  NÃO-calculada; chave desconhecida é **erro**, não aviso (mesmo critério do
  contrato `base-manual-edit`: quem acabou de colar pode corrigir a grafia, e
  não o `FK_NO_MATCH` silencioso do runtime). `agg` diferente de `sum` avisa e
  é ignorada.
- **SPEC/modelo**: o dump enviado à IA (`import-prompt-actions`, único sítio que
  o monta) passou a levar `manual_series` ao lado de `goal_metrics` — sem as
  chaves, documentar o operando não adiantaria nada.

#### Três superfícies, um gestor

`components/manual-base/manual-base-manager.tsx` serve as três:
**Registros → Base manual** (página, área `base_manual` sem gate de papel — a
page ramifica por `edit_record_values`), o **⋮ do dashboard** (`ManualBaseSheet`,
carga lazy na abertura) e o **widget "Base do Dashboard"**
(`visual_type: 'base_manual'`, modo `compact`). Três editores seriam a régua
paralela da invariante 25.

Toda escrita passa pelos choke points de
`app/(app)/registros/base-manual/actions.ts`, com o client RLS do usuário — o
gate da action dá a mensagem, a policy da 0142 dá a garantia. A org é carimbada
explicitamente e a action falha ALTO sem org ativa.

O widget sai da lista de widgets de DADOS nos cinco sítios que a montam (page,
kanban-actions, viewer de snapshot, refresh, widget-scope): sem métrica, o RPC
recusaria o SELECT vazio.

#### A tela v2 (03/10/2026)

O gestor virou uma casca com ABAS — **Lançamentos · Métricas · Divisões** —
sobre `use-manual-base-store.ts`, que guarda o estado OTIMISTA de todas as peças
(antes só os lançamentos; métricas, divisões, opções e a declaração liam das
props). O ⋮ do dashboard e o widget guardam o estado de `getManualBaseState` e o
`router.refresh` não chega até eles: era isso que fazia uma opção criada no ⋮
"não aparecer". Agora o gestor dispara `onChanged` após todo save ESTRUTURAL
bem-sucedido (e o assistente, `onApplied`), e esses hosts recarregam em
silêncio. Lançamento não dispara — a grade já é otimista e o carimbo cobre os
widgets.

- **Vocabulário de tela** é DADO em `lib/manual-base/vocabulary.ts`:
  Métrica manual / Divisão / Opção. As tabelas, os refs (`manual:`,
  `manualdim:`), o contrato da IA e o SPEC seguem com dado/família/membro —
  muda só o texto exibido (o grupo do construtor virou "Divisões da Base
  manual"). Referência interna saiu da tela: "Copiar referência para fórmula".
- **Navegador de mês** manda na aba Lançamentos (grade, avisos e linha nova).
  `rowsForMonth`/`shiftMonth`/`attributionColumns` (`components/manual-base/rows.ts`)
  são puros; colunas soltas de Responsável/Operação só aparecem para atribuição
  legada (FK sem a divisão endereçada).
- **Conferência contextual**: `conferenceIssues` (`lib/manual-base/conference.ts`)
  devolve só divergências do mês em foco — nunca nível sem lançamento, nunca
  "0 ✔". A referência continua a do engine (nível mais grosso da base INTEIRA),
  então referência vazia no mês com divisão preenchida vira o aviso `emptyRef`
  ("um card sem divisão mostraria 0"). `mixedAttributionAtRoot` passou a olhar
  só a janela.
- **Célula fora do nível**: a coordenada da linha vale para todas as colunas,
  mas a célula só é editável na métrica que declara TODAS as divisões dela.
- **Tudo editável**: renomear métrica/divisão/opção, contagem padrão da métrica
  e ordem (`reorderManualItems`, lista COMPLETA → `sort_order` = índice). O
  update de `saveManualSeries` só grava `default_spread` quando ele vem (antes
  renomear o resetava para "ancora").

#### O recálculo sem F5

`loadManualBaseStamp` (max(`updated_at`) **mais a contagem** — excluir não move
timestamp nenhum) entra na chave `m` do `deferredScopeById`. Editar um
lançamento não muda período, filtro nem config; sem o carimbo, o gráfico que
divide registros por um número digitado ficaria com o valor velho até um F5.
Com ele, o `router.refresh()` do save em background troca a chave e os widgets
re-buscam mostrando "Atualizando…" — que é o feedback certo, porque quem agiu
foi o usuário (regra do `useRefetchOrigin`; o caminho SILENCIOSO é o do event
bus). O próprio widget re-busca pelo mesmo carimbo.

#### Snapshot: congelado na captura

Decisão de produto: o link compartilhado é um RETRATO. `snapshot_manual_series`
e `snapshot_manual_entries` são espelhos preenchidos por `snapshot_refresh_copy`
(recriado inteiro — ele não é RPC de widget, não aciona a invariante 1), e o
`db-adapter` redireciona as duas tabelas. **Não** são passthrough, ao contrário
de metas e feriados, que são lidos ao vivo de propósito. O congelamento copia a
base da org do dashboard SEM aplicar as restrições do snapshot:
`allowed_responsible_ids` recortaria para fora todo lançamento não atribuído, e
ninguém pediu isso — o recorte que vale é o do período, na consulta.

#### A Base manual dentro da IA de DASHBOARDS (17/09/2026)

Três coisas mudaram para que se possa pedir a uma IA um painel que cruza
registros com números digitados.

**1. O modelo leva os lançamentos, não só os nomes.** A entrega da 0142 pôs
`manual_series` (`{chave, rotulo}`) no dump — a IA sabia que "# Emails replied"
existe e nada mais, então escrevia a fórmula de cruzamento no escuro. Agora vão
os lançamentos, serializados pelo dono ÚNICO do vocabulário
(`lib/manual-base/model.ts`): `dado` / `periodo` / `valor` / `operacao` /
`responsavel` são as palavras que o contrato `base-manual-edit` já usa na
leitura, e duas grafias fariam a IA aprender uma num prompt e outra no seguinte.
Ids nunca atravessam. Como `buildImportPrompt` é o ÚNICO sítio que monta o dump
(o painel reusa via `generateDashboardCore`), isso serviu a IA interna e o
"Copiar prompt" de uma vez. A `distribuicao` vai junto — é ela que decide se o
número repete em cada bucket tocado ou se divide por dia, e sem ela a IA não tem
como prever o que ele faz num gráfico. Teto de 400, mais recentes primeiro.

**2. O SPEC declara a regra do PERÍODO.** É a que mais confunde: toda Base tem
campo de data e esta não tem nenhum. `applyManualBase` recebe o INTERVALO da
rodada (`{from, to}` de `runPeriod`), nunca uma coluna — então a Base manual
casa com o período do dashboard seja qual for a coluna de cada Base, um card
pode cruzar Negócios por `closed_at` com Leads por `source_created_at` e um
número digitado, e "todo o período" conta tudo (`ManualWindow` trata os nulos
como ausência de limite). Sem dizer isso ao modelo, ele tenta dar um campo de
período à Base manual ou a põe em `bases` — e o erro só aparece quando alguém
troca o período. Guarda em `instructions.test.ts`.

**3. O widget quebrava.** Card SEM dimensão cuja única métrica era manual
mandava `p_metrics` e `p_dimensions` vazios ao RPC, que ergue
`Widget sem dimensões nem métricas`. A métrica sai do payload por não ser
coluna, e a guarda que empurra a contagem descartável só cobria métrica
calculada e perna de sub-base. Era inalcançável enquanto nenhuma tela criava a
métrica; ofertá-la no dropdown abriu o caminho. O teste do caso existia e
passava — asseverava o VALOR, e o cliente fake não emula a exceção do Postgres;
o novo assevera os ARGUMENTOS.

No construtor, as séries têm **chip próprio** (`MANUAL_CHIP_KEY`): iam sem
`chips` e, pela regra do Combobox ("opção sem chips aparece em todos"), poluíam
a lista de cada Base sem dar como isolá-las. O parâmetro de `sourceChips` é
opt-in porque a função também alimenta dimensões, filtros e colunas, onde a
Base manual não é alvo válido.

#### Famílias e níveis (0143, 18/09/2026)

**O problema.** A Base manual da 0142 é uma lista PLANA: vários lançamentos do
mesmo dado SOMAM. Mas estas quatro linhas são QUATRO LEITURAS DO MESMO 1000:

```
total .................. 1000
por canal .............. 500 ligação + 500 e-mail
por vendedor ........... 200 Paulo + 400 Gabriella + 350 Daniela + 50 sem vendedor
canal × vendedor ....... 100 + 250 + 150
```

Lançar as quatro na base plana daria 3500. Daí a regra que é a feature inteira:
**níveis NUNCA somam entre si**.

**A forma.** Três objetos e um conceito derivado:

- **`manual_families`** — o EIXO ("Canal"). É da ORGANIZAÇÃO e reutilizável,
  porque a dimensão `manualdim:<chave>` precisa ter UM significado no dashboard
  inteiro: é isso que permite um gráfico repartir dois dados diferentes pelo
  mesmo eixo. A `key` é imutável, como a do dado.
- **`manual_family_members`** — os valores. `sort_order` é a ordem das barras.
- **`manual_series_families`** — o DADO declarando em que eixos se reparte.
- **`manual_entries.coords`** (jsonb) — a COORDENADA de um lançamento. O
  **nível** é `sorted(Object.keys(coords))`, derivado, nunca gravado.

**A regra** (`resolveManualLevel`, `lib/manual-base/levels.ts`): dado o conjunto
pedido `F` (eixos das dimensões `manualdim:` ∪ eixos dos filtros de coordenada ∪
o escopo do operando), usa o nível exatamente `F` se houver lançamentos nele;
senão o `L ⊇ F` com MENOS famílias extras, somando as de `L \ F`; se nenhum
contém `F`, a métrica DAQUELE dado degrada para "—". O desempate é
lexicográfico, só para ser determinístico.

O passo "menos famílias extras" não é estética: somar embora um nível
INCOMPLETO devolve um total menor. No exemplo, o cruzamento soma 500 de 1000 —
então "quanto deu no total?" tem de cair no nível ∅ (1000), não no cruzado. E a
consequência boa: um dado que só tem a margem por canal responde 1000 a um card
sem dimensão, que é a decisão de produto "sem o total lançado, soma a família
mais grossa".

#### As duas formas de vazio

A distinção que sustenta tudo:

| significado | como fica |
|---|---|
| não endereça esta família (outro nível) | chave AUSENTE de `coords` |
| o RESIDUAL declarado ("sem vendedor") | chave presente, valor `null` |

`'{"v":null}'::jsonb` ≠ `'{}'::jsonb`, então o índice único os separa sem
sentinela de texto. Em TypeScript a distinção só sobrevive com os acessores
`coordDeclares` (a chave existe?) e `coordMember` (qual membro?) — escrever
`coords[axis]` cru e testar com `if (!…)` trataria o residual como ausente, e é
o bug mais fácil de passar em review. Na tela o rótulo é "Sem <Família>",
**jamais "—"**: os 50 sem vendedor são um número conhecido.

#### `coords` no índice único, e por que não há `coords_key`

O índice natural passou a ser `(organization_id, series_id, period_start,
period_end, responsible_id, operation_id, coords) nulls not distinct`. O jsonb
normaliza ordem de chaves, espaços e duplicatas na serialização — ele MESMO é a
forma canônica —, então `ON CONFLICT (…, coords)` infere o índice e não existe
coluna denormalizada com dever de espelho entre SQL e TypeScript. A história do
UPSERT da 0142 ("relançar a tabela do mês ATUALIZA") sobrevive intacta.
`manualCoordsKey` continua existindo, mas só EM MEMÓRIA: chave de `Map` e
identidade de linha na grade.

`coords not null default '{}'` faz toda linha existente entrar no nível ∅: zero
migração de dado, e a unicidade não muda para ninguém. E NADA de inferir nível a
partir de `responsible_id is not null` — isso mudaria o número de bases já em
uso. Quem opta pelo modelo hierárquico é a DECLARAÇÃO, explícita.

#### Famílias EMBUTIDAS

`responsavel` e `operacao` não são linhas de `manual_families`: vivem como
constantes em `lib/manual-base/families.ts` (registry em CÓDIGO, molde do
`loadMappingDomains` da 0119), então não há linha a semear por org nem trigger
de "indeletável". Os membros delas são os responsáveis e operações VIVOS, e a
coordenada é ESPELHADA nas colunas FK pelo dono único `applyBuiltinCoords` — é
isso que mantém a projeção sobre as dimensões de registro e o dobramento
apelido→principal (0101) funcionando sem tocar em `buckets.ts`. Elas não têm ref
`manualdim:` próprio: a dimensão de registro já existe, e um segundo ref para o
mesmo eixo faria dois gráficos "por responsável" divergirem só pela escolha do
ref.

#### O curto-circuito, e o que ele dispensou

**Dimensão `manualdim:` presente ⇒ `computeRows` NÃO chama o RPC.** Não é
otimização, é correção: nenhum registro é atribuível a um membro de família
(não há atribuição), então repetir `count(*)` sob "Ligação" e sob "E-mail"
dobraria o subtotal — exatamente o pecado que a regra de níveis existe para
evitar. Métrica de registro exibe `null` ("—"), **nunca 0**: 0 leria como
"nenhum registro nesse canal", que é falso.

O ganho colateral é grande. Sem linha do RPC não há `dim_*` a reindexar, então
`planCaseExpansion`, `contractCaseRows`, `mergeRowsByBucket` e a guarda de
payload vazio ficam **INTOCADOS** — e o risco de um erro de índice convivendo
com a expansão condicional desaparece em vez de ser mitigado. A mudança no meio
ramificado de `computeRows` é um `if` de doze linhas no topo.

Filtro de coordenada sai do caminho de registros em `splitManualCoordFilters`
(`lib/manual-base/coord-filters.ts`), ANTES de `resolveFilters` — como
`legFiltersFor` é a fonte única dos filtros de toda perna, separar ali cobre o
RPC principal, as auxiliares, as pernas por métrica e a comparação de uma vez.
Ele recorta **só as métricas manuais**; a de registro do mesmo widget fica
inalterada. A assimetria é deliberada e espelha a que já valia na direção
oposta (os filtros de registro nunca recortaram os lançamentos) — mudar aquela
alteraria o número de widgets já salvos. Operadores: só `eq`/`neq`/`in`, e
**`is_null` fica FORA** porque confundiria "não declarou a família" com
"declarou o residual".

#### Rótulo, ordem e o operando com escopo

A linha guarda a CHAVE do membro; a resolução acontece no bloco pós-`computeRows`
que já rotula FK e `record_type`. Dois acréscimos ali: o laço de rótulos
ramificava por `fieldFk`, que devolve `undefined` para um eixo e faria
`continue` (o valor sairia cru), e `dimensions` montava o rótulo com
`fieldLabel`, que devolveria "manualdim:canal" — vira
`manualFamilyLabel(...) ?? fieldLabel(...)`, precedente literal do
`manualSeriesLabel` que a métrica já usa. A ordem das barras é o `sort_order` do
membro, aplicada ANTES da rotulagem (depois dela a chave se perdeu).

O operando `manual:<dado>@<familia>=<membro>` é abaixado em runtime para um
filtro de coordenada a mais — nada disso desce ao RPC. Ele **tem** de sair do
catálogo com `group: MANUAL_GROUP`: `validateCondAggRefs` monta o allowlist
`perQueryValues` percorrendo o catálogo, e um operando ofertado e ausente dali é
aceito pelo editor e RECUSADO no save, que foi o furo da v2.8.
`AggCatalogInput.manualFamilies` é OBRIGATÓRIO pela mesma razão do
`goalMetrics` — foram 13 sítios, e a Remuneração recebe o catálogo VAZIO,
coerente com ela já passar `[]` em `manualSeries`.

#### A conferência

Níveis não somam, então nada obriga a repartição a fechar com o total — e o
engine não inventa o resto. Sem uma tela que conte, um cruzamento preenchido
pela metade aparece no gráfico como um número menor e ninguém descobre por quê.
`manualConference` (`lib/manual-base/conference.ts`) mostra o total de cada
nível e o que falta, e avisa da armadilha PRÉ-EXISTENTE (vale na 0142 também):
no nível ∅, lançamentos COM responsável convivendo com lançamentos SEM **somam**
— para um ser a subdivisão do outro, é preciso declarar a família. A aritmética
de janela sai de `sumManualEntries`/`spread.ts`, nunca reimplementada: uma cópia
discordaria do gráfico no primeiro lançamento `intersecao`.

#### Onde degrada

Modo lista, `dateAgg`/`runWidgetByPeriod`, kanban e eixo cuja família foi
excluída: "—". Snapshot capturado ANTES da 0143 tem famílias vazias, então um
eixo nele degrada — consequência correta de "o link compartilhado é um RETRATO";
passthrough contradiria a decisão de produto da 0142.

**A forma do eixo quando não sobra tupla (18/09/2026).** Degradar é dizer "não
sei" em voz alta, e o "—" só existe se houver uma linha onde escrevê-lo. Num
eixo de família não há: o curto-circuito acima entrega `rows = []`, e se TODO
dado citado degradar (pediram uma família que ele não declara) o `byTuple` fica
vazio e `applyManualBase` devolvia `[]` — o widget saía MUDO, sem "—" e sem
pista. Um board real caiu exatamente aí, com cinco métricas de nível ∅ sob uma
dimensão de família. Hoje, nesse caso, a função emite a FORMA do eixo: uma linha
por membro declarado, com o valor que cada ref merece — `null` ("—") se
degradou, `0` se o dado TEM a família e só não houve lançamento na janela (ali 0
é verdade). A ordem e o rótulo vêm de graça do bloco pós-`computeRows`. Vale só
para o eixo ÚNICO: em duas famílias cruzadas, quais células existem é
exatamente o que não se sabe, e o produto cartesiano inventaria a resposta —
o mesmo motivo pelo qual não há rateio.

#### No contrato da IA

O ALVO de um lançamento passou a ser a TRIPLA dado + período + COORDENADAS: sem
a terceira, a rejeição de duplicata (chaveada só por dado + período) recusaria
as células legítimas de um cruzamento inteiro. A prévia carrega o valor
ANTERIOR, resolvido no SERVIDOR e nunca vindo do JSON, e `modo`
substituir/somar é resolvido no apply — a IA não faz a conta, porque erraria
calada se o número tivesse mudado entre a prévia e o Aplicar. No import de
dashboards, `manualdim:` é aceito como dimensão e filtro em ramo PRÓPRIO: o
`checkRef` é compartilhado com coluna do modo lista, campo de kanban e barra de
período, e afrouxá-lo abriria os três.

**O cruzamento dado × família (18/09/2026).** Os dois ramos acima estavam certos
cada um por si — a família existe, o dado existe — e nenhum conferia se AQUELE
dado se reparte por AQUELA família, que é o que decide se o número aparece. O
validador cruza os dois (o contexto já carrega `manualAxes.declarations`) e
emite AVISO por métrica, nomeando os dados que TÊM o eixo (a metade acionável:
sem ela o usuário sabe que errou, não por onde sair), mais um aviso próprio
quando nenhuma métrica se reparte pelo eixo da dimensão — o widget que vai
ficar mudo. Nunca erro: o board segue aplicável e quem decide é quem lê.

**O dump emite CHAVE onde a IA escreve chave (18/09/2026).**
`manualBaseModelBlock` mandava `reparte_por` e os membros de `familias` por
RÓTULO, enquanto o que a IA tem de escrever é `manualdim:<chave da família>` e,
no filtro de coordenada, a chave do MEMBRO — e um filtro com rótulo passa no
validador (o valor é passthrough) e não casa com nada em runtime, porque
`coords` guarda chaves. Hoje `reparte_por` sai por chave e cada membro sai como
`{ chave, rotulo }`. `coordenadas` segue por rótulo de propósito: ela é LEITURA,
é compartilhada com o prompt do assistente da Base manual (que funciona como
está) e agora é mapeável pelo catálogo de `familias`.

#### O assistente (contrato `base-manual-edit` v1)

Padrão §4.17. Duas decisões moldam o contrato:

1. **Ids nunca atravessam o JSON** — dado por rótulo (ou chave), responsável e
   operação por NOME. Diferença deliberada em relação ao runtime: lá um nome
   desconhecido vira `FK_NO_MATCH` e some em silêncio (o widget não pode
   quebrar); aqui é ERRO amigável, porque quem acabou de colar a tabela pode
   corrigir a grafia, e um lançamento atribuído ao vazio é pior que uma recusa.
2. **Não existe verbo de exclusão** (precedente de operações e de
   /operacao/tarefas). O que existe é o UPSERT do choke point: reenviar a tabela
   do mês ATUALIZA os números. O validador também recusa duas linhas para a
   MESMA célula — no upsert, a segunda apagaria a primeira sem que ninguém
   visse.

O TURNO entra pela rota NDJSON `app/api/registros/base-manual/ai-turn`, nunca
por action: uma action de dois minutos seguraria a fila do cliente inteira, e
aqui a vítima seria a própria grade que a pessoa edita ao lado. Abrir, aplicar,
colar e descartar seguem actions (curtas, mutações). O servidor é dono da
conversa (`manual_base_ai_sessions`, org na PK como na 0124) e o apply lê o JSON
da LINHA, RE-VALIDANDO com catálogo fresco. Falha parcial mantém a prévia
aberta. "Copiar prompt" e "Colar JSON" usam o MESMO SPEC e o MESMO validador —
a Base manual funciona numa organização sem IA configurada.

**Fora do v1:** moeda (lançamento manual é número puro — uma fórmula que mistura
manual com operando monetário funciona, porque o monetário converte para BRL,
mas o resultado não carrega moeda do lado manual) e a Remuneração variável.

### 4.27 Indicadores, Tabela de metas, Tree operacional e modo Apresentar (0149, 01/10/2026)

O pedido foi levar uma apresentação de metas (N0 → N1 → N2 → N3, metas de
outubro a dezembro, compromissos por vendedor, planos de ação, ritmo de
acompanhamento) para DENTRO do sistema, viva e operável — e sem escrevê-la à
mão. O que faltava eram quatro peças genéricas; o preset "Comercial — Metas e
desdobramentos 4T26" (`lib/presets/comercial-metas-4t26.ts`) é só DADO montado
com elas.

**Catálogo de Indicadores (`indicators`, `lib/indicators/`).** `goals` sempre
guardou só o ALVO e `goal_metrics` só `{key,label,money}`; o realizado era
remontado em cada widget. O indicador é a EXPLICAÇÃO de uma chave de meta —
unidade, regra de total entre meses (`soma|ultimo|media|nenhum`: MRR final é
saldo, conversão é média), direção (CAC: menor é melhor), tolerância (o "desvio
>5%") e a fórmula do REALIZADO. A `key` é a MESMA de `goals.metric`; o registry
de metas passa a incluir os indicadores (`mergeGoalMetrics`), então `meta:`,
KPI modo meta e goalLine os enxergam. O realizado só sai de
`runCalculatedWidget` (`lib/indicators/values.ts`, molde do
`lib/comp/engine.ts`): um mês por consulta com `monthPeriod`, escopo de
responsável por `responsible_id eq` (o canon expande no choke point), falha
isolada por célula ("—", nunca 0). A meta sai de `resolveGoal` — explicit-first,
e é isso que faz "a operação segue as metas oficiais": a linha global explícita
vence a soma dos compromissos individuais. O save valida a fórmula pelo MESMO
catálogo agregado do construtor (`lib/indicators/validate.ts`). RPCs INTOCADAS.

**Tabela de metas (`visual_type 'metas'`).** Indicador × mês com meta,
realizado e atingimento colorido por `indicatorStatus` (mês fechado compara
cheio; mês corrente compara pro-rata por DIA ÚTIL; custo e percentual não
prorrateiam). Os meses são os do período do painel (ou fixos). Escopo SEMPRE
pelo widget-scope (`runGoalTable`, invariante 12); régua única de saneamento em
`lib/widgets/goal-table.ts` (action, builder e import da IA). A célula editável
grava por `upsertGoalTarget`/`deleteGoalTarget` — vazia EXCLUI a meta. Fora do
lote de engine (como a Tree) e do snapshot público (lê por action com sessão).

**Tree operacional.** Três nós novos no MAPA LIVRE — `indicator`, `plan`
(5W2H) e `ritual` —, linhas próprias de `tree_nodes` endereçadas como
`note:<uuid>` (arrastar, geometria, re-pendurar e excluir funcionam sem
roteamento novo); `payload` jsonb com parse FAIL-CLOSED em
`lib/tree/payload.ts`, re-parseado no servidor. O nó de indicador lê os
números por `loadTreeIndicatorValues` (widget-scope + o MESMO dono da Tabela) e,
com operador e filhos indicadores, mostra o PROJETADO (`combineChildren`: 31
vendas × R$ 1.000 contra a meta oficial de R$ 30.220; percentual entra como
fração). `TreeSettings.rootRef` mostra só o GALHO a partir de um nó
(`preset:<chave>` ou o id lógico; `subtreeAt`) — uma árvore, várias vistas: cada
slide mostra o galho dele do mesmo mapa. O cartão da Root tem tamanho por nó
(`layoutRoot` com `sizeOf`; ausente = byte-idêntico).

**Rituais (`lib/rituals/`).** Rotina sem registro (as séries da 0132 exigem
registro). A ocorrência é DERIVADA do calendário (`cadence.ts`: dia útil,
semanal, mensal/último dia útil, a cada N dias) e a trava é o índice
`uq_tasks_ritual_occurrence (ritual_node_id, ritual_occurrence)` — sem
`completed_at is null`, como a 0132. Padrão "Agendar próxima": o
`createTask` (choke point) recebe `ritual_node_id`/`ritual_occurrence` e
devolve `duplicate` no 23505; a tarefa é pendurada no ritual por
`attachTaskToMap`. Opt-in `auto`: `runTreeRituals` no tick das automações,
service role com org explícita, nunca retroativo, 23505 = no-op.

**Modo Apresentar.** Cada ABA vira um slide, em tela cheia, com o painel VIVO
(`presentation-mode.tsx`; regra pura em `lib/dashboards/presentation.ts`). A
troca de slide é a MESMA troca de aba (`selectTabSafe` → `?tab=`).
`DashboardSettings.presentation.hiddenTabs` deixa abas de trabalho fora.
Efêmero.

*v2 (01/10/2026).* A entrada fica no menu ⋮ do dashboard, abaixo de "Modo tela
cheia" (quem não edita ganhou esse menu, reduzido às duas entradas de
exibição). **Passar de página nunca espera dado:** ao pedir, o shell entra em
`"warming"` e monta UM `DashboardGrid` por slide de uma vez — o atual visível,
os demais `invisible`/`inert` mas medidos e vivos —, na ordem `warmupOrder` (o
atual, depois os seguintes: as actions de um cliente rodam uma de cada vez, e é
a ordem de montagem que decide quem chega primeiro). A espera ("Preparando a
apresentação…", dentro do contêiner da tela cheia, com "Começar agora" e teto
de 45 s) acaba quando o lote do engine chegou e cada widget de fetch próprio
avisou `useWarmupReady` (`presentation-warmup.tsx`; Tabela de metas e Tree
hoje — widget novo de fetch próprio deve avisar também, senão o slide dele
pode aparecer carregando). A tela cheia é pedida no CLIQUE (o navegador só a
concede com o gesto fresco) e cobre a espera; o teclado só navega com tudo
pronto. **Ajuste à tela:** o grid recebe `fitHeight` e `fitRowHeight` estica a
linha (piso 0,6×, teto 3×) para o slide ocupar a altura útil; o canvas acaba
no último card e a escala de fonte acompanha (0,85–1,6×). Apresentando, a
barra de período e o ⋮ dos widgets somem (o ⋮ também no modo tela cheia, via
`BoardChrome.hideWidgetMenus`): o slide tem de vir no período certo de origem
— por isso a Tree aceita `settings.tree.months` (meses FIXOS dos nós de
indicador, como os `months` da Tabela de metas), e o preset `metas_4t26` v2 os
fixa e nasce com a barra desligada.

**Seções de DADOS do preset (`lib/presets/data-sections.ts`).** `indicators`,
`goals`, `manualFamilies`/`manualSeries` e `maps` — SÓ no caminho de fábrica
(`allowOrgSections`), todas ensure-if-absent: indicador por key, meta só onde
não há linha explícita (`ensureGoalTarget`), Base manual pelos choke points
dela, nó de mapa por `tree_nodes.preset_key`. Reaplicar nunca desfaz um ajuste.
Isto AMENDA a regra antiga "metas não são deps de preset": um preset de METAS é
exatamente o caso.

**Etapa 2 — peças editáveis (02/10/2026).** O preset Metas 4T26 tinha
deixado escolhas DELE no código e no JSON (nível N0–N3 em enum, rótulos
"Real"/"Proj." fixos no cartão, molde 5W2H, realizado só do catálogo, a data
do apply como "prazo" da anotação, meses digitados como `2026-10, 2026-11`,
uma Tabela de metas com UX própria). A regra passou a ser: o preset é só
CONSUMIDOR de peças que a UI monta.

- **A Tabela Livre absorve a Tabela de metas.** Três tipos de coluna novos em
  `QuickTableColumn` — `rowLabel`, `goal` (um mês por coluna, col_key
  `<colId>@AAAA-MM`, o mesmo esquema do pivot, então ordem manual e aparência
  por coluna seguem valendo; `months` fixos ou os do período; `facet` =
  composto/meta/realizado/atingimento) e `goalTotal` (`of` = qual coluna de
  meses) — e linhas LIGADAS (`QuickTableRow.bind`: indicador + responsável
  pelo NOME + `realized`, ou `total` = soma das metas das ligadas acima),
  com `tag`/`bold`/`unit` por linha. A matriz é a MESMA (`buildQuickTableMatrix`
  com `goals` + `goalTargets` otimistas; `QTCell.value` = o número da faceta,
  então fórmulas A1 leem metas sem caso especial). O servidor é o
  `runQuickTable` (widget-scope) chamando `resolveIndicatorValues`
  (`computeQuickTableGoals`); a meta é gravada por `saveQuickTableGoal`, que lê
  a LINHA do widget gravado (indicador/responsável nunca vêm do navegador) e
  usa `upsertGoalTarget`/`deleteGoalTarget`. Com `quickTable.display`, fora do
  "Editar layout", a tabela usa a marcação da antiga Tabela de metas
  (`presentation-table.tsx` + peças MOVIDAS para `goal-cells.tsx`) — paridade
  visual. O tipo `'metas'` saiu dos seletores (`HIDDEN_VISUAL_TYPES`; a CHECK
  do banco não muda) e é LEGADO convertido NA LEITURA por
  `normalizeLegacyWidget` (`lib/widgets/quick-table/goal-convert.ts`, ids
  FIXOS porque roda a cada carga) na page, no widget-scope, no
  `saveQuickTableCells`, no viewer e no refresh de snapshot; o
  `saveWidgetSettings` troca o `visual_type` da linha legada no primeiro save
  da estrutura (senão ela ficaria `metas` com `quickTable` e sem `goalTable`).
  O import da IA aceita `"metas"` + `goalTable` como ATALHO e o converte pelo
  mesmo conversor. `runGoalTable`/`saveGoalCell`/`GoalTableWidget` saíram.
- **Fonte do realizado (`lib/indicators/realized-source.ts`).** `RealizedSource
  {v:1, override?, filters?, breakdown?}` — fórmula própria do MESMO catálogo
  agregado, recortes (cada um exposto como etiqueta ou oculto) e quebra por
  dimensão (aberta ou recolhida, top N + "Outros"). `effectiveRealized` decide
  o que roda; a quebra vai ao `runWidget` com a métrica ad-hoc
  `calc:formula` (RPCs intocadas). A régua semântica é `validateRealizedSource`
  (no save do nó da Tree e da estrutura da Tabela Livre); em runtime o shape é
  re-checado. A Tree pede valores POR NÓ: `loadTreeIndicatorValues` lê o
  payload no banco — a fórmula nunca vem do navegador. O editor é UM
  (`RealizedSourceEditor`), usado pelo gerenciador de indicadores, pelo nó e
  pelo painel de linha da Tabela Livre. `indicators.attention_pct` (0150) é a
  faixa de "Atenção" (ausente = 2× a tolerância, o comportamento de antes).
- **Tree.** `treeChrome` (`lib/tree/display.ts`) decide o que o cartão mostra
  AO APRESENTAR — tipo, "+", "Agendar próxima", concluir e avisos ocultos por
  padrão; o widget liga cada um (`settings.tree.presentation`, Aparência ▸
  Tree) e o cartão força o próprio rótulo de tipo (`tree_nodes.display`).
  `tree_nodes` ganhou `width/height` (redimensionar; duplo-clique na alça volta
  ao automático), `display` (tipo ao apresentar, cor) e `due_date` (prazo
  PRÓPRIO da anotação — a data de criação vai para o tooltip; sem prazo, nada
  é exibido). Duplo-clique abre o cartão em destaque (também apresentando);
  o 1º clique no título seleciona e o 2º edita. O nó de indicador ganhou
  etiqueta LIVRE (`tag`; `level` legado lido como etiqueta), linhas do cartão
  configuráveis (`rows`), `projectFrom`, meta editável no próprio cartão
  (`saveTreeIndicatorGoal`) e realizado próprio. O plano virou **Multi-fatores**
  (`factors[]` com título opcional; 5W2H legado convertido na leitura e
  oferecido só como atalho); o `kind` segue `plan`. Ritual com vários dias da
  semana, dia 1–31 e "manter N abertas". Anotação converte em
  indicador/Multi-fatores/ritual (`convertNoteToOperational`) e qualquer nó
  próprio pode ser o Resultado (`setTreeNodeGoal`). O builder escolhe mapa e
  galho em lista (`listTreeMaps`/`loadTreeMapOutline`) e preserva
  `canvas`/`presentation` no save. Loaders com fallback de colunas enquanto a
  0150 não foi aplicada.
  **Tipografia (11/10/2026):** fonte e tamanho por TIPO de texto do cartão
  (`TREE_TEXT_ROLES`: tipo, título, subtítulo, etiqueta, descrição, recortes,
  cabeçalho, rótulos das linhas, valores, rodapé) em duas camadas — o widget
  (`settings.tree.typography`) e o cartão (`tree_nodes.display.typography`,
  jsonb da 0150, sem migração); o cartão vence POR PROPRIEDADE. Dono único
  `resolveTreeTypography`/`treeTextStyle` (`lib/tree/typography.ts`, puro);
  fonte só por chave de `DASHBOARD_FONTS`, tamanho só em 6–72 px. No cliente
  cada cartão (Lista e Root) abre um `TreeTextProvider` e as peças leem o
  papel delas por `useTreeText` — ausente = nenhum `style`, render
  byte-idêntico. O editor é UM (`TreeTypographyEditor`), na Aparência e na
  "Exibição do cartão"; o import da IA saneia pelo MESMO parse.
  **Cartões (11/10/2026):** mesma régua de camadas para `card` (tom da paleta
  ampliada + borda/fundo #RRGGBB, `resolveCardColors` — o Resultado ignora o
  padrão do WIDGET), `fit` e `numbers` (`lib/tree/card-fit.ts`, puro). `fit`
  padrão = o CARTÃO cresce: na Root ele se desenha `max-content` entre o
  tamanho-base (automático ou o da alça) e `maxWidth`, com `padding` px, e um
  ResizeObserver devolve o tamanho real ao layout (`measured` → `sizeOf`);
  "texto" escala o miolo (`ShrinkToFit`); "cortar" é o anterior.
  `numberCandidates` é o dono ÚNICO das formas do número (completo → menos
  casas → abreviado → menos casas) e `FitNumber` mostra a 1ª que cabe na
  célula (mede contra o `td`). Apresentando, nada de barra de rolagem: a
  Root faz pan também a partir do cartão e a Lista usa `useGrabPan`.
- **Preset v5.** Tabelas = Tabelas Livres pelo conversor, nós com `tag` e
  `rows` explícitas, planos com `factors`. Os títulos-conclusão seguem texto:
  o `meta:` não resolve trimestre e a barra deste deck é "todo o período".

### 4.28 Estilo do dashboard e apresentação como palco (02/10/2026)

**Por quê.** A interface era de EDIÇÃO, não de apresentação: cada widget trazia
o próprio chrome (moldura, faixa de título, ⋮) e as próprias cores em classes
soltas, a nota era um único parágrafo, a tabela de metas repartia a altura do
card entre as linhas (números de 14px em linhas de 100px) e pintava de vermelho
a falta de dado. Personalizar widget a widget nunca dava um resultado coerente.

**O estilo (`lib/dashboards/style.ts`, PURO e client-safe).** Um registry em
código (`classico`, `editorial`, `editorial_escuro`, `executivo`) em que cada
estilo define cores semânticas (`page/surface/ink/muted/rule/wash/accent/dim/
good/bad/warn` + uma rampa `seq` de um tom), o par de fontes (catálogo FECHADO
`DASHBOARD_FONTS` — Newsreader/Inter via `@fontsource`, servidas pelo app),
a forma do card (`moldura | superficie | nenhum`), o título (`faixa |
conclusao`), a tabela (cabeçalho `faixa | linha`, densidade, zebra), o gráfico
(grade sólida, linha de eixo, raio de barra) e multiplicadores de fonte por
papel. Cascata ÚNICA em `resolveDashboardStyle`: `DashboardSettings.style` do
board ?? `organizations.ui_prefs.dashboardStyle` (Configurações → Tema e
interface, org_admin) ?? Clássico. Sem camada de usuário: o estilo é a cara do
trabalho, igual para todos que o veem. Opt-in total e reversível.

**Como chega aos widgets.** `dashboardStyleVars` vira o `style` do CONTÊINER do
board (`data-ds`) — tokens `--ds-*` e as variáveis do tema shadcn (`--card`,
`--foreground`, `--border`, `--chart-n`…) redefinidas SÓ ali dentro, então
quem já usa `bg-card`/`text-muted-foreground` herda sem ser tocado; portais
(menus, popovers) ficam no tema do sistema. As decisões estruturais vão por
context (`DashboardStyleProvider`/`useDashboardStyle`): `widget-card.tsx`
(cromo), `note-widget.tsx`, `goal-table-widget.tsx`, `widget-chart.tsx`
(grade, eixo, raio, número-herói leve, `appearance.highlight`) e
`tree-root-view.tsx` (fundo do canvas, `TreeSettings.canvas`). Nome de variável
só sai do módulo e cor passa por `normalizeHexColor` na ENTRADA e na SAÍDA;
fonte é chave de catálogo, nunca string gravada. O viewer de snapshot aplica o
mesmo estilo (padrão da org lido por service role escopado pela org do
dashboard).

**Bloco de texto (`lib/widgets/note-blocks.ts`).** Markdown leve por linha
(`^^` kicker, `#/##/###`, listas, `>`, `---`, `(( comentário do autor ))` só no
modo edição) + inline (`**`, `*`, `[x](https://…)` — só http/https/mailto, sem
HTML cru), sobre as partes do `parseNoteTemplate` (o índice GLOBAL das `{=…}`
não muda). Texto sem marcação segue no parágrafo único de sempre.
`appearance.note.variant` (`postit | texto | comentario | rodape`), `align`,
`valign`, `padding`.

**Tabela de metas de slide.** `resolveGoalTableDisplay`
(`lib/widgets/goal-table.ts`) é o dono do padrão: chave explícita do widget
(`density`, `attainmentStyle`, `emptyRealized`, `unitPlacement`, `levelTags`)
vence; ausente, o estilo decide (Clássico = o de sempre). Em qualquer estilo a
linha secundária fica RESERVADA nas linhas que a têm (o valor de Outubro não
sobe) e "Responsável não encontrado" some ao apresentar.

**Apresentar como palco (`lib/dashboards/presentation.ts`).**
`effectivePresentation` resolve `presentation.fit` (`palco | altura`) e
`transition` (`suave | nenhuma`) contra o estilo. O palco é um quadro lógico
1280×720 com margens constantes (`STAGE_PAD_X/Y`), escalado inteiro por
`stageScale` (letterbox, sem rolagem) — 1280 de propósito: o slide fica igual ao
dashboard numa tela de 1280px e cresce por igual no projetor. O grid mede pela
largura de LAYOUT (`clientWidth`, imune ao transform) e o laser desfaz a escala.
`tabs[].background` pinta o slide (capa escura); `settings.hideInPresentation`
(⋮ do widget → Ocultar ao apresentar) tira o widget SÓ da renderização do
slide; `usePresenting()` (`presenting-context.tsx`, separado de
`hideWidgetMenus`) esconde barra de busca, "+", filtros rápidos e a toolbar da
Tree; o shell esconde o sino (`AppChrome.presenting`). A entrada suave anima o
CONTEÚDO de cada item do grid (o item carrega o transform de posição do
react-grid-layout), escalonada por `--ds-enter-delay` na ordem de leitura
(`enterOrder`) e desligada por `prefers-reduced-motion`.
**Sem barras de rolagem (11/10/2026):** apresentando, nenhuma barra aparece
(regra `[data-presenting]` de `globals.css` — painel, grid e internas dos
widgets; roda e teclado seguem rolando). Quando o slide não cabe, o pan é a
mãozinha do `dashboard-grid`: arma em QUALQUER ponto, inclusive sobre os
widgets, menos nos controles (`isPanBlockedTarget`,
`lib/dashboards/presentation.ts`) e no que tem pan próprio (`data-no-pan` —
Lista e Root da Tree). O cursor de mão só aparece com algo a arrastar
(`data-pannable`).

RPCs de widget INTOCADAS; nenhuma migração (`settings` jsonb e a coluna
`organizations.ui_prefs`, já existente).

**Etapa 2 — o deck (02/10/2026).**
- **Esqueleto de slide:** `DashboardSettings.slide` (`kicker`, `footer`,
  `showDate`, `showNumber`) + `tabs[].headline`/`kicker`/`frame:false`.
  `slideFrameContent`/`slideFrameHeight` (presentation.ts, puros) decidem o que
  desenhar e quanto do palco o topo/headline/rodapé tomam — o grid recebe o
  resto no `fitHeight`. `SlideFrame` (`components/dashboards/slide-frame.tsx`)
  é só layout. Fora da apresentação, kicker + headline aparecem acima do grid
  (modo `compact`).
- **Gráficos:** `appearance.annotations` (texto + filete até o ponto;
  `ReferenceDot` com label custom, categoria inexistente ignorada, teto 6),
  `legendMode: "direto"` (nome da série no fim da linha; padrão dos estilos
  novos com 2–4 linhas) e `area` (ComposedChart só então).
- **Número-herói:** `HeroValue` (`charts/hero-value.tsx`) parte o valor JÁ
  formatado em símbolo · número · unidade (`splitValueText`) e, com
  `appearance.kpiCompact`, o reescreve em escala (`compactNumber`) — nunca
  recalcula valor. A variação vira texto discreto com cor só no sinal.
- **Transbordo e PDF:** `slideOverflows` (o piso do `fitRowHeight` não cabe)
  alimenta um aviso no modo edição de board em palco; "Exportar PDF" na barra
  da apresentação imprime as camadas `[data-slide-layer]` (já montadas pelo
  pré-render) uma por página nomeada `slide` 1280×720 — `:has` mantém só a
  cadeia de ancestrais das camadas.
- **Escala tipográfica nomeada:** `text-2xs`/`text-micro` (globals.css
  `@theme`) substituíram os px soltos; `tests/no-arbitrary-font-size.test.ts`
  barra `text-[Npx]` em `components/dashboards/**`.

**Etapa 3 (02/10/2026).**
- **Fundo de aba fora da apresentação:** `tabs[].background` passou a pintar
  a superfície da aba também no painel (antes só no palco — a capa escura
  ficava com texto claro sobre o papel). Controle na UI em "Estilo e
  apresentação" (por aba: fundo e "Incluir na apresentação"); o save preserva
  as cores `style.overrides` que não estão no formulário.
- **Exportar PDF sai da barra e vai para o ⋮ do dashboard** (abaixo de
  Snapshots, também para leitores). Mesmo caminho do Apresentar (tela cheia no
  clique, pré-render, palco) e o MESMO CSS de impressão — a aparência do PDF
  não mudou; durante a exportação a saída da tela cheia pelo diálogo de
  impressão não encerra o modo.
- **Barra da apresentação auto-oculta** (`useAutoHideBar`): some após 2 s sem
  interação com ela e só reaparece com o ponteiro 1 s seguido perto da borda
  inferior; foco/hover dentro dela a mantém; teclado não a mostra.
- `slide.date` fixa a data do topo do slide (reunião); `headline`/`kicker`
  aceitam as expressões `{=…}` da Nota (`lib/dashboards/slide-text.ts`).

**Etapa 4 (10/10/2026): estilo Operacional.** Quinto estilo do registry,
ACRESCENTADO (os quatro anteriores seguem iguais): denso para o dia a dia,
**sem paleta própria** — acompanha o claro/escuro e a paleta da interface, com
o destaque na cor da marca. Por isso `colors: null` deixou de significar
Clássico: `isClassicStyle` olha a CHAVE e `followsSystemTheme` identifica o
caso; `dashboardStyleVars` emite só fontes/raio/pesos e as cores `--ds-*`
vêm de CSS ESTÁTICO (`[data-ds="operacional"]` em `globals.css`) apontando
para o tema — nenhum valor gravado chega ao CSS, e overrides de cor não se
aplicam. Decisões estruturais novas no registro, com os valores antigos nos
estilos existentes: `kpi` (rótulo em caixa-alta + peso/tracking do
número-herói — no Operacional 650 / −0.035em, a "quebra deliberada"),
`delta` (`sinal` = só o sinal colorido; `colorido` = seta + cor) e `note`
(`papel` | `sem_papel` | `tinta` — tinta suave de `--warning`). Faixa de
título compacta com ⋮ no hover, título do KPI vira rótulo acima do número,
cabeçalho de tabela discreto e barra de período em cartão
(`[data-period-bar]`). O erro de widget ganhou **"Tentar de novo"** em TODOS
os estilos (refaz o RSC e avisa o event bus, que re-busca o lote deferido em
silêncio); o bloco redesenhado (ícone + hierarquia) é só do Operacional.
Fora do escopo (recursos de dado, não de estilo): sparkline no KPI, badge de
etapa e avatar em tabela, faixa de cor no card do kanban.

### 4.29 Esquema por Base: que campos ESTE registro tem (0156, 19/11/2026)

**Por quê.** O sistema deixou de ser "dashboards sobre o Bitrix" e virou um
núcleo comum a dezenas de Bases heterogêneas (Bitrix, Processos
Inteligentes, Meetime, eventos, parceiros, planilha, CSV, API). Cinco papéis
— unificar, medir, operar, pagar e ser modelado por não-programadores/IA —
fazem a MESMA pergunta: "que campos ESTE registro, DESTA Base, tem?". Até a
0155 a resposta era `field_definitions.applies_to`, em que VAZIO significa
"todas as Bases": em 19/11/2026, 18 campos "globais" apareciam em toda Base
(inclusive numa recém-criada), e as colunas do núcleo de negócio do Bitrix
(pipeline, MRR, "Fechado?") apareciam em registros de Meetime/Eventos.

**Modelo.** `source_fields` é o ESQUEMA de cada Base raiz: `core:<coluna>`
(o PERFIL do núcleo — quais colunas de `records` a Base usa) e
`custom:<key>` (campos), com rótulo/ordem/visibilidade por Base, origem e
ciclo de vida. A definição do valor (`field_definitions`: tipo, opções,
fórmula, ACL) e os refs `custom:<key>` NÃO mudam — as RPCs de widget ficam
intocadas.

**Resolvedor único — `lib/records/base-schema.ts`.**
- `fieldBelongsToBase` / `fieldBelongsToRecordType`: campo custom pertence
  se o esquema tem a linha OU se `applies_to` o DECLARA para o record_type.
  `applies_to` vazio deixa de incluir — campo "global" só entra pela linha.
- `coreRefShown` / `coreRefInProfile`: coluna do núcleo fora do perfil só
  aparece no registro que TEM valor nela (`closed` só conta se TRUE) — dado
  nunca some da tela.
- Sub-base usa o esquema da pai (`schemaOwnerKey`).
- Sem a tabela (migração não aplicada) ou com erro, o loader devolve `null`
  e todo consumidor cai na regra legada — deploy antes da migração é seguro.

**Consumidores (fase 1).** `/registros` (colunas + painel), o painel do card
do kanban e o painel do registro no dashboard (`loadRowPanel`). O
`RecordEditForm` recebe `coreProfile`: Etapa/Canal/Valor/MRR/Moeda e Lead
relacionado só aparecem como input quando estão no perfil ou têm valor;
Responsável e Operação ficam sempre (dono do registro vale para toda Base).
Input omitido não apaga nada — `updateRecord` só grava chaves presentes no
FormData.

**Escritores (fase 2).** O lado custom do esquema é mantido por TRIGGER
(`_source_fields_from_def`, 0156) a partir de `field_definitions`: todo
escritor (sync do Bitrix/SPA, CSV, /campos, presets, alocação do kanban,
de-para, espelho da remuneração) passa por ele sem lembrar do esquema.
INSERT com `applies_to` declarado entra nas Bases desses record_types; VAZIO
é a escolha explícita "todas as Bases" e entra em todas; UPDATE que muda
`applies_to` entra nas novas e sai das removidas; DELETE some de todo esquema.
Base nova nasce só com os campos DECLARADOS para o record_type dela
(`_source_fields_for_new_source`) — nunca herda os "globais". O que só o sync
sabe — o que a origem deixou de mandar — é de `reconcileOriginFields`
(`lib/records/base-schema-sync.ts`): visto agora ⇒ `last_seen_at`; sumiu do
Bitrix ⇒ `removed_at` (selo "Removido na origem"), NUNCA exclusão. Lista
vazia de presentes não reconcilia (lookups hidratados sem o schema). O nome
do campo vem de `bitrixUiLabel` (`lib/sync/bitrix/field-label.ts`): o
`title` de campo UF_CRM_… é o próprio código, então formLabel → listLabel →
filterLabel → title, e o código só como último recurso. `FIELD_LABELS`
curado segue vencendo.

**Núcleo por Base (fase 3).** A coluna `stage` é UMA para lead e negócio.
`source_fields.label` dá o rótulo POR Base ("Fase do negócio" em Negócios,
"Etapa do lead" em Leads — `withBaseCoreLabels` nos painéis e em
`/registros`; `SourceDef.fieldLabels` no construtor) e
`source_fields.options` guarda as fases DECLARADAS no Bitrix — de negócio
agrupadas por pipeline (`dealStageOptions`, o prefixo `C<id>:` do código diz
o funil), gravadas pelo sync do catálogo (`upsertCoreStageOptions`). O
seletor de valor de Etapa (`listFilterOptionCandidates` →
`mergeStageOptions`, `lib/records/stage-options.ts`) agrupa por Base e
pipeline e junta os valores que só existem nos registros num grupo à parte.
O VALOR gravado no filtro segue sendo o nome da fase.

A TABELA de registros do dashboard aplica o mesmo esquema
(`lib/records/base-core.ts`): o cabeçalho de uma coluna do núcleo usa o
rótulo da Base quando todos os registros exibidos são dela
(`sharedBaseFieldLabel` — Bases misturadas ficam com o rótulo geral), e a
edição inline oferece as opções DECLARADAS na Base do registro
(`SourceDef.fieldOptions`, de `source_fields.options`), recortadas ao
pipeline dele (`coreEditChoices`). A linha core de `field_definitions` tem
UMA lista para a org — as etapas de LEAD — e, usada como dropdown num
negócio, não continha o valor: a célula mostrava "—" e a fase parecia sumir
ao marcar a coluna como editável. O valor atual SEMPRE entra na lista
(também no ramo legado `selecao`), então valor fora da lista nunca vira "—".

**Página da Base (fase 4).** `/registros/bases/<key>` reúne o que vivia em
quatro telas: Visão geral, Campos (rótulo e olho POR Base, tipo, origem e
código, % preenchido de `source_field_fill`, selos Novo/Removido/Nome
interno), Qualidade (chaves fora do esquema ⇒ adotar; colunas do núcleo com
valor fora do perfil; campos nunca preenchidos ⇒ ocultar), Sub-bases e
Origem, com "Atualizar do Bitrix" (re-cataloga na hora). Modelo puro em
`lib/records/base-page.ts`. Olho fechado (`visible=false`) tira o campo do
registro DAQUELA Base, vencendo até o `applies_to` declarado. Sub-base
redireciona para a pai. No import de CSV, destino que colide com campo de
OUTRA Base exige resposta ("É o mesmo dado?", `lib/import/csv-collision.ts`):
sim reusa a chave; não cria campo próprio com `distinctFieldKey`
(`status` ⇒ `status_<base>`). Navegação: "Registros" virou "Dados".

**Seletor de campos (fases 5–6).** `organizeFieldOptions`
(`lib/widgets/field-picker.ts`, puro) reorganiza as MESMAS opções de
`toFieldOptions` em seções: Métricas salvas ƒ, ↔ Campos comuns, `<Base> ·
Principais/Datas/Números/Listas e textos/Calculados ƒ/De outra Base ↪`,
Todas as Bases, Gerais e Fora do widget (campo de Base que o widget não
consulta: visível e explicado no tooltip, nunca escondido — a métrica com
fonte própria continua podendo usá-lo). Com UMA Base no widget, o núcleo
entra nas seções dela com o rótulo dela. `FieldPicker`
(`components/fields/field-picker.tsx`) substitui o Combobox em dimensão,
métrica e filtro: grupos sempre visíveis, Recentes por contexto
(localStorage — conveniência) e busca também pelo código da origem
(`AvailableField.code`). `calculado_agg` passou a se chamar "Métrica salva
(totais do recorte)" (key intacta) — é métrica, não campo de registro, e já
ficava fora do esquema. A fusão com Indicadores (meta como propriedade da
métrica) fica para depois: exigiria o engine resolver indicador como métrica.

## 5. Invariantes críticas (NÃO QUEBRAR)

Estas regras já causaram ou causariam bugs graves e silenciosos. Elas também estão
em [`AGENTS.md`](../AGENTS.md) (instruções para agentes de IA), mas valem — e
principalmente — para mantenedores humanos.

1. **RPC de widgets duplicado.** `run_widget_query_snapshot` é uma cópia de
   `run_widget_query` apontada para `snapshot_records`, com as restrições do snapshot
   aplicadas internamente (mock-aware). **Toda mudança em `run_widget_query` (nova
   migração que o recrie) DEVE ser espelhada em `run_widget_query_snapshot` na mesma
   migração** — inclusive o helper `_widget_match_expr` ↔ `_widget_match_expr_snap`.
   Divergência = snapshot público mostrando números diferentes do dashboard, sem
   nenhum erro visível.
2. **Regra dos mocks triplicada.** A detecção "consulta referencia Data Reunião"
   existe em `run_widget_query`, `run_widget_query_snapshot` e
   `lib/widgets/mock-reuniao.ts`, toda por substring das duas chaves
   `bitrix_uf_crm_*`. Alterar um lado sem os outros quebra a paridade.
3. **Mocks em snapshots.** Mocks (`records.is_mock`) entram SEMPRE no dataset
   congelado, ignorando as restrições do snapshot (0057). As restrições são aplicadas
   dentro da RPC como `(is_mock OR restrições)`. **Não reintroduza filtros de
   restrição injetados pelo viewer** — um AND puro derrubaria os mocks.
4. **Período congelado ≠ restrição.** `snapshots.default_period` (0059) é filtro de
   **consulta** (mesma semântica da barra do dashboard), aplicado pelo resolver
   padrão no viewer. Sem ele, consultas em "todo período" deixam de referenciar Data
   Reunião e a regra dos mocks os derruba.
5. **Snapshots são acesso público controlado.** Nunca crie política RLS `to anon` nem
   conceda EXECUTE a `anon`/`authenticated` nas funções de snapshot. O caminho
   público é exclusivamente `app/s/[token]` + service role após validar o token.
6. **SQL antes do deploy.** Migrações que criam colunas selecionadas pelo app (ex.:
   0051, 0059, fase-14) devem ser aplicadas **antes** do deploy do código — sem a
   coluna, as telas quebram. Confira o aviso no cabeçalho de cada migração.
7. **Bucket canônico.** A chave de bucket de data gerada no SQL deve bater com
   `canonicalBucketKey` no cliente (`lib/widgets/`) — divergência quebra rótulos e
   filtros rápidos. Desde a 0085 a ATRIBUIÇÃO de dia é a de Brasília nos dois
   lados (`_widget_local_ts` no SQL ↔ prefixo `parseYmd` no cliente); os
   FORMATOS de chave seguem os mesmos — mudar um formato ou a âncora de fuso de
   um lado só quebra a paridade em silêncio.
8. **Autorização pelo vínculo vivo.** Use `records.responsible_id →
   responsibles.user_id` para visibilidade; `owner_user_id` é legado (0037).
9. **Fonte por métrica se resolve no ENGINE, nunca no RPC.** `Metric.sources`
   vira filtro `record_type in (...)` de uma chamada RPC separada
   (lib/widgets/metric-sources.ts + engine.ts); o par
   `run_widget_query`/`run_widget_query_snapshot` não conhece o conceito. Não
   introduza parâmetro de fonte-por-métrica no RPC — obrigaria nova migração
   espelhada (invariante 1) sem necessidade. O universo de linhas é sempre
   `widgets.sources`; o `@period` pré-sintetizado dos filtros rápidos deve
   cobrir fontes do widget ∪ fontes das métricas ∪ fontes dos operandos com
   ESCOPO (`agg:…@<fonte>`, 19/07/2026) — `widgetQuerySources` com o
   `fieldByKey` (3 pontos: page, viewer de snapshot e widget-scope), senão as
   pernas perdem registros em silêncio. O mesmo vale para as pernas:
   `metricLegSources`/`partitionMetricLegs` unem `formulaScopedSources` ao
   conjunto da métrica. A regra dos mocks das pernas COBERTAS (fontes dentro
   das do widget) também se resolve no engine: top-up `is_mock = true`
   (`recordListIncludesMocks`/`runCoveredLegMockTopUp`, 20/07/2026) mesclado
   ao stream de extras — não a resolva via RPC nem re-inspecione a regra fora
   de `resolveListFilters` (record-list.ts).

10. **Sub-fontes se resolvem no ENGINE, nunca no RPC.** Uma sub-fonte
    (`sub_sources`, 0078) compartilha o `record_type` da pai; a resolução (fonte
    efetiva por `record_type`, predicado da sub, data e membro de unificado
    próprios) mora no engine (`lib/sources.ts` `planSourceLegs` +
    `lib/widgets/engine.ts`/`record-list.ts`). O par
    `run_widget_query`/`run_widget_query_snapshot` **não conhece o conceito** —
    não recrie as RPCs para isso (não acione a invariante 1). O membro de
    unificado é por `source_key`; o `p_correspondences` de TODA consulta sai de
    `correspondenceMapForSources` (um ref por perna, fallback perna → raízes →
    todos; v1.6) — misturar o membro da pai e o da sub no mesmo `coalesce` pega
    o 1º não-nulo (uma linha com as duas colunas preenchidas erra), e isso vale
    TAMBÉM para widget que nem selecionou a sub (mesmas linhas, mesmo
    `record_type`). Nunca passe `buildCorrespondenceMap` (união global) a uma
    consulta — ele é só das opções de bucket. `AvailableField.unifiedMembers`
    (por `record_type`) é RAIZ-primeiro pelo mesmo motivo. Os MODOS de exibição
    das pernas (`settings.subSeriesMode` — empilhado/total/lado a lado) e o
    zeroing de operandos escopados em fonte-irmã também se resolvem no
    ENGINE/chart (`zeroSiblingScopedOperands`, `foldRowGroup`,
    `lib/widgets/sub-series.ts`) — nunca nos RPCs. `ignore_period` (0116 — sub
    que não respeita o filtro de período) idem: `applyPeriodToFilters`
    particiona o `byType` e usa o pass-through `record_types` do wrapper
    `_widget_wrap_record_types` JÁ EXISTENTE (0054), `planSourceLegs` nunca a
    absorve, e o modo lista espelha o pass-through no `.or()` — nunca recrie as
    RPCs para isso. Ver §4.8.

11. **Datas são strings no fuso de Brasília.** Valores **datetime** ingeridos de
    fonte com `data_sources.timezone` configurado (0079) são convertidos para
    America/Sao_Paulo na ENTRADA (`lib/date/normalize.ts`, aplicado no mapper do
    sync); o read side inteiro é prefix-based (display, buckets, comparação
    textual do período) e depende do dia certo estar no prefixo. Campo Bitrix
    tipo `date` é calendário puro — **nunca converter** (recuaria um dia);
    date-only é sempre passthrough. O formato emitido
    (`YYYY-MM-DDTHH:mm:ss-03:00`) deve seguir byte-idêntico ao do backfill 0080,
    senão o reconcile reescreve tudo (churn de audit). Desde a 0085 o read side
    dos RPCs também é dia de Brasília para as colunas `timestamptz` do NÚCLEO:
    bounds de período/filtro em coluna do núcleo levam offset explícito
    `-03:00` (`anchorCoreDateBound` no client + ancoragem por coluna no ramo
    `@period` do RPC) e o bucketing passa por `_widget_local_ts` (núcleo =
    `at time zone 'America/Sao_Paulo'`; texto = prefixo de 10 chars). NUNCA
    ancore bounds de campo custom (texto): a comparação é lexicográfica e o
    offset no lower bound excluiria valores date-only. NUNCA aplique
    `at time zone` a valor texto: um naive (CSV) recuaria um dia.
    **Write side das colunas core `timestamptz` (26/07/2026):** valor NAIVE de
    fonte sem fuso (planilha do Estudo, CSV do wizard/API) é hora de parede de
    BRASÍLIA e deve ser ANCORADO na gravação com `anchorNaiveToBrasilia`
    (`lib/date/normalize.ts` — date-only → `T00:00:00-03:00`; naive → sufixo
    `-03:00`; com offset/lixo → passthrough). Sem a âncora o Postgres assume
    UTC e o registro recua 3h — os de 00:00–02:59 mudam de dia e os do dia 1
    caem no mês anterior (bug das "15 vs 17 vendas do site", corrigido pelo
    backfill `supabase/apply/backfill-naive-tz.sql`). Isso vale SÓ para coluna
    core `timestamptz` — campo custom (texto) segue naive/passthrough, como
    acima. Ancoram hoje: adapter de Sheets, `ingestRows` e — desde 30/07/2026 —
    a coerção do form manual/inserção por IA (`coerceCore` em
    `lib/records/coerce.ts`, usada por `createRecord`/`updateRecord`; antes o
    form gravava naive e o dia recuava no read side). E o reconcile compara as colunas core de data por INSTANTE
    (`timestampValuesDiffer`, `lib/sync/shared.ts`): o PostgREST devolve
    `+00:00` e os mappers emitem `-03:00` — byte-compare (`valuesDiffer`)
    churnaria update+audit de toda linha a cada sync (aconteceu até
    26/07/2026: ~126k entradas de audit por coluna). Campos custom (texto)
    seguem no byte-compare: lá o formato É o dado.

12. **Escopo de widget em server action sai SEMPRE do widget-scope.** Toda
    server action que consulta dados de um widget do dashboard (paginação,
    export, Tabela Livre, kanban — e qualquer action deferida futura) monta o
    recorte por `loadWidgetScope`/`resolveWidgetViewScope`
    (`lib/widgets/widget-scope.ts`) — nunca remonte `__qf__`/`ff_`/`__ff__`/
    `tf_`/tradução de operação/`__pw__` à mão: cópias parciais foram exatamente o
    bug de widgets deferidos ignorando o filtro de operação até F5. No
    cliente, o fetch deferido re-dispara pelo fingerprint `scopeKey`
    (`deferredScopeById` da page), nunca por `useSearchParams` (filtro
    persistido no banco não muda a URL) — e o fingerprint INCLUI a config do
    widget (`widgetConfigFingerprint`, posição fora): sem isso, EDITAR um
    widget deferido deixava o payload velho na tela até F5 (regressão
    31/07/2026). A página cheia do kanban de widget
    (`/kanbans/w/[widgetId]`) NÃO é uma action de widget-no-dashboard: é um
    contexto de visualização próprio (como a Agenda) que ignora os filtros do
    pai POR INTEIRO e POR DESIGN — RSC → `runKanban` direto, barra de período
    própria. A PRÉVIA AO VIVO do construtor (28/11/2026,
    `previewWidgetDraft` em `deferred-widget-actions.ts`) segue a mesma régua
    para um widget em RASCUNHO: `scopeForDraftWidget` reusa `scopeForWidget`
    com o rascunho no lugar da linha gravada (período pelo resolver único) e o
    rascunho sai do MESMO `save()` do construtor (`previewSink`) — nunca de uma
    segunda montagem. Ver §4.10.

13. **Linhas core de `field_definitions` são OVERRIDES, nunca campos custom.**
    A migração 0086 seeda as colunas do núcleo de `records` como linhas
    `source_system='core'` (`field_key` = nome da coluna) para a aba Campos
    exibi-las/geri-las (rótulo, olho, ordem; texto↔selecao na whitelist
    `CORE_SELECT_CAPABLE` — pipeline/etapa/tipo de venda/canal/Base
    `source_system`). O ref de
    widget segue sendo o nome CRU da coluna (`pipeline`) — uma linha core
    JAMAIS pode virar `custom:<key>` em catálogo, operando, coluna ou mapa
    `fieldByKey`. O split é feito por `lib/records/core-defs.ts`
    (`isCoreDef`/`splitCoreDefs`): `buildAvailableFields` particiona e aplica
    rótulo/olho; todos os consumidores de defs-como-custom filtram com
    `isCoreDef` (nunca com `.neq("source_system",'core')` — campos locais/app
    têm `source_system` NULL e o `<>` os derrubaria). Os loaders de builder
    usam `show_in_builder OR source_system='core'` — a linha core precisa
    chegar ao merge mesmo oculta, senão o hardcoded de `CORE_FIELDS`
    reapareceria. As options do `pipeline` (selecao) são reescritas a cada
    sync com os funis vivos (`lookups.categoryNames()` em `syncFieldCatalog`);
    edição manual das options não sobrevive ao sync (mesmo trato do campo
    curado `fonte`). A Base (`source_system`) nasce selecao desde a 0099 com
    as origens de ingestão como options (distintos da org ∪
    bitrix/sheet_site/manual/csv) — ao contrário do pipeline, NADA as
    reescreve depois: origem nova entra pelo /campos.
    **"Aplica-se a" editável (02/08/2026):** o form de /campos expõe
    `applies_to` como checkboxes das bases RAIZ (sub-base herda os campos da
    pai — nunca é opção; nenhuma marcada = campo geral). Grava SÓ em campo
    LOCAL/app (`source_system` NULL): linha Bitrix exibe o controle
    desabilitado (o upsert do `syncFieldCatalog` é o dono da coluna — edição
    manual viraria churn) e linha core não usa `applies_to`. A action processa
    apenas com o hidden `applies_to_present` no payload (form sem o controle
    preserva a coluna); parse/guardas ÚNICOS em `lib/records/applies-to.ts` —
    `parseAppliesTo` (só record_types de raiz) e `appliesToPeriodConflict`
    (estreitar não pode deixar órfão um campo usado como
    `default_period_field` de base/sub — o espelho do
    `validateCustomPeriodField` de registros/bases).

14. **Board na Lixeira não abre; duplicação sempre remapeia.** `dashboards.status
    = 'trashed'` (0087) significa 404 em `/dashboards/[id]`, `/kanbans/[id]` E
    `/s/[token]` (a RLS `dashboards_select` NÃO filtra por status — o "não
    abre" vive nas pages/actions; não afrouxe esses guards), fora dos pickers
    (`listWidgetLinkTargets`/`listTaskBoards`), do lookup de preset e do
    refresh de snapshots. Exclusão definitiva SÓ de dentro da Lixeira
    (`deleteBoardPermanently` exige `status='trashed'` no predicado); a purga
    física é o cron `apply/pg-cron-purge-trash.sql` (14 dias) e o hub esconde
    vencidos por conta própria. `duplicateBoard` SEMPRE remapeia os uuids de
    widget/dashboard dentro dos settings copiados e REMOVE
    `settings.preset`/`settings.presetKey` — sem isso, conectores/links da
    cópia apontariam para os widgets do original e o `applyPreset` adotaria/
    sobrescreveria a cópia.

15. **Isolamento de organização vive em RLS + loaders, NUNCA no RPC.** As
    tabelas-raiz carregam `organization_id` (0090) e TODA policy é prefixada
    pelo gate `auth_org_ids()` (0091) — inclusive os ramos admin/permission.
    O par `run_widget_query`/`_snapshot` é SECURITY INVOKER e herda o
    isolamento do chamador: NÃO introduza parâmetro de org nos RPCs (não
    acione a invariante 1). Caminhos service-role (sync/ingest/viewer/refresh
    de snapshots) BYPASSAM a RLS — eles escopam explicitamente (org do
    dashboard no viewer/refresh; triggers de stamp da 0090 nos inserts).
    NUNCA carregue catálogo/campos/correspondências com service role sem
    filtrar por org — vazaria nomes de outras empresas.

16. **org_admin e Owner são protegidos por TRIGGER + GUC, não por UI.** Um
    org_admin por org (índice parcial), indeletável/indemovível; `app_owner`
    imutável e com FK sem cascade; `organizations` só deleta via
    `delete_organization`. Os triggers valem até para service role — o único
    desbloqueio é `set_config('app.allow_protected_change','on',true)` em SQL
    direto. Nenhuma action/tela pode ganhar esse poder; o modo Owner exige
    ainda env `OWNER_USER_ID` == uid (fail-closed: env ausente nega sempre) e
    `requireOwner()` em TODA page/action de `/owner`.

17. **Acesso efetivo = papel × overrides, resolvido em UM lugar por família.**
    Boards: helpers `auth_board_visible/editable/manageable` (blocked vence
    papel; view/edit concede; dono/admin imunes) — não reimplemente a regra
    em policy/page nova. Áreas de Configurações: `AREA_GATES` +
    `canAccessSettingsArea` (`lib/auth/access.ts`) — deny vence tudo, allow
    vence o papel; sub-page nova usa `requireSettingsArea` (link condicionado
    usa `checkSettingsArea`, a variante sem redirect). A CHAVE de área é
    HISTÓRICA e desacoplada da rota (27/07/2026: `fontes` →
    `/registros/bases`, `log` → `/registros/log`, `moedas` → aba de
    `/campos`) — NUNCA renomear (overrides gravados). Bases negadas:
    RLS de `data_sources`/`sub_sources` (pickers somem via loadSources) +
    `records_select` (dados) — não filtre "na mão" em componente. Escopo de
    bases do board (`sourceScope`) é OFERTA, nunca autorização — não os
    confunda.

18. **Espaço de grid v2: leitura normaliza, escrita converte antes (§4.12).**
    Unidades de `grid_position`/`ShapeLine`/`canvas` dependem de
    `settings.canvas.gridVersion` (2 = fino base-120; ausente = legado
    base-12). TODA leitura de linha crua passa por `normalizeGridSpace`
    (`lib/widgets/grid-space.ts`) e TODO escritor de geometria chama
    `ensureFineGrid` ANTES de gravar (a ordem leitura→carimbo CAS→conversão é
    o que impede a dupla conversão — não a mude). Um caminho novo que grave
    posição sem o ensureFineGrid pode MISTURAR escalas no banco; um que leia
    sem normalizar renderiza um board legado 10× menor. Snapshots congelados
    (`snapshots.config`) NUNCA são migrados por backfill — a conversão
    runtime do viewer é permanente. RPCs de widget intocados.

19. **`settings.pages` (mescla) nunca viaja por JSON e é preservada no apply
    (§4.12).** `pages` referencia widget IDS do banco: o export/clipboard a
    REMOVEM, o `validate.ts` a rejeita com warning e `applyPresetDefinition`
    a RE-INJETA do settings existente no update in-place — sem isso, qualquer
    edição por IA desfaria mesclas em silêncio (ou pior: adotaria ids de outro
    board). `deleteWidget` mantém a integridade (host excluído devolve membros
    ao canvas; membro excluído sai do `pages` do host). A ocultação dos
    membros é SÓ de renderização (`collectPageMembers` no grid) — nunca
    filtre membros da computação de dados da page (a página oculta precisa do
    dado ao virar visível).

20. **Agrupamento de responsáveis se resolve no ENGINE/loaders, nunca no RPC
    nem repontando `records.responsible_id` (§4.13).** `canonical_id` (0101)
    é exibição reversível: filtros por responsável DEVEM expandir para o
    grupo (`expandResponsibleFilters` nos choke points de
    `runWidget`/`runCalculatedWidget`/`runRecordList*`), a dimensão funde no
    merge client-side e o rótulo sai do principal. Caminho novo que filtre ou
    agrupe por `responsible_id` sem passar por esses choke points mostra o
    grupo rachado em silêncio. Restrição de snapshot grava o conjunto JÁ
    EXPANDIDO (o RPC lê a coluna como está — não o recrie);
    `auth_responsible_ids()` devolve o grupo (visibilidade do vendedor cobre
    registros no id do apelido). Grupo sempre PLANO — só a action
    `setResponsibleCanonical` escreve a coluna.
21. **Match de bases dinâmicas resolve no helper, fusão de operações resolve
    no ENGINE (§4.14).** `_widget_match_expr(_snap)` resolvem a fonte por
    `data_sources` (são `stable`; recriação segue a invariante 1 — os dois na
    mesma migração, linha do lookup idêntica). Refs `match:` de SUB-fontes não
    existem em nenhum catálogo (buildMatchFields/matches-manager/validador de
    import) — não os reintroduza. A fusão de perfis de operação
    (`fuseOperationProfiles` + op interno `in_ci`) vive em
    `lib/config/operation-scope.ts`: NÃO recrie os RPCs para variações novas
    de fusão, e mantenha o degrade byte-idêntico dos casos não-fundíveis
    (fiscalizado por `lib/config/operation-scope.test.ts`).
22. **Sub-operações automáticas: identidade por `auto_source_record_id`,
    perfil do gerador, nunca delete (§4.14).** A rotina
    (`lib/operations/auto-operations.ts`) roda com service role e carimbo
    EXPLÍCITO de org; rename atualiza a MESMA operação, registro sumido
    INATIVA (goals/vínculos/snapshots podem referenciar a operação) e o
    perfil gerado é reescrito a cada rodada (customize a CONFIG em
    `source_auto_operations`, não o perfil). `records.operation_id` derivado
    fica NULL nessas operações — dimensão "por Operação" e
    `allowed_operation_ids` de snapshot não as enxergam (limitação
    documentada; não "conserte" repontando a coluna).
23. **Automações do kanban e ações em massa se resolvem no ENGINE/actions,
    nunca no RPC (§4.15).** O caminho service-role das automações carrega
    escopo EXPLÍCITO de org em TODA consulta (`opts.orgId` do
    `runRecordList`, `.eq("organization_id")` nos fetches auxiliares) — um
    fetch novo sem o escopo vaza registro entre orgs em silêncio. Colunas por
    bucket de DATA nunca são alvo de automação (não idempotente); mocks nunca
    movem/selecionam/recebem escrita; `KANBAN_OVERFLOW_KEY` nunca recebe
    card. A ação `set_field` é IDEMPOTENTE por comparação no snapshot da
    rodada (valor igual consome o card SEM escrever — decidido no
    `decideActions`, nunca no executor) e seus alvos proibidos
    (data/calculado/relação/`match:`/`unified:`/coluna core não-editável/
    campo-espelho da alocação) são barrados por `setFieldTargetError` na
    AVALIAÇÃO + no save + no picker (`settableFields`) — a MESMA régua nos
    três, nunca listas paralelas. Toda escrita de campo das automações (move
    por valor E set) passa pelo executor ÚNICO `executeFieldWrites`
    (carimbos, UM recalc, audit 'automation', write-back gateado, webhook em
    lote); o teto é ÚNICO — `MAX_ACTIONS_PER_RUN` (200) sobre moves + sets.
    Exclusão de
    registro é admin-only (action espelha a RLS `records_delete`) e SEMPRE
    emite `record.deleted`. As ações em massa devolvem resultado POR ITEM e o
    board só reconcilia `data` → estado local com a fila DRENADA (guarda de
    resync) — remover a guarda faz o refresh clobrar o movimento otimista.
    Regras vivem em `automation_rules` (tabela própria): NÃO as mova para
    `settings.kanban` (o widget-builder reconstrói o objeto no save e as
    derrubaria; o tick perderia a enumeração indexada).

24. **Alocação do kanban como campo é ESPELHO derivado, mantido só pelos
    choke points (§4.16).** `kanban_placements` é a verdade; o campo
    `settings.kanban.allocationFieldKey` grava o RÓTULO da coluna atual (sem
    posição = 1ª coluna) via dual-write pós-move + reconcile — SEMPRE
    service-role com org explícita, com carimbo `field_modified_at`/
    `locally_modified_at`, SEM audit/webhook, e mock nunca recebe escrita.
    NUNCA leia `kanban_placements` nos RPCs/engine de widgets para "resolver"
    a fase — é o campo materializado que dá o filtro. A chave em
    `settings.kanban` DEVE ser re-emitida pelo widget-builder no save (branch
    `isCustomCols` — o builder reconstrói o objeto) e SEMPRE sofre STRIP em
    `createWidget`/`duplicateBoard` e na troca de base/modo
    (`normalizeKanbanAllocationOnSave`): uma cópia com a chave escreveria no
    campo do quadro ORIGINAL. Desligar/excluir mantém campo e valores; campo
    excluído em /campos auto-desliga o vínculo no próximo reconcile.

25. **Assistentes de IA de registros/campos/operações nunca escrevem direto
    (§4.17).** Os cores (`lib/ai/insert-records.ts`,
    `lib/ai/update-records.ts`, `lib/ai/csv-mapping.ts`,
    `lib/ai/create-fields.ts`, `lib/ai/manage-operations.ts`) só validam e
    devolvem prévia; a aplicação RE-VALIDA o JSON (possivelmente editado na
    prévia) e escreve SÓ pelos choke points existentes — `createRecord` por
    registro, `updateRecordValuesBulk` (`lib/records/bulk-update.ts`) na
    atualização em massa, `createField` por campo, estado `plans` do wizard,
    `createOperation`/`updateOperation`/`updateOperationFilter`/
    `addResponsibleOperation`/`removeResponsibleOperation` por ação de
    operação (a RLS segue sendo a muralha; nada de service role para
    inserir/atualizar). A base/alvo vem SEMPRE do seletor da UI, nunca do
    JSON da IA;
    no contrato de operações a identidade é resolvida por NOME no SERVIDOR
    (ids nunca viajam no JSON) e operações AUTOMÁTICAS de parceria são
    intocáveis (invariante 22). Teto de 10 por leva (registros e campos), 15
    ações (operações) e 200 registros na atualização em massa
    (`MAX_AI_UPDATE_RECORDS` = precedente de `BULK_MAX_ITEMS` — recorte maior
    aborta ALTO, nunca fatia em silêncio); prévia obrigatória (registros: só
    colunas preenchidas + edição inline/remap; update: contagem resolvida no
    SERVIDOR via `runRecordListWindow` + amostra antes→depois + confirmação
    explícita — a IA NUNCA emite ids de registro; operadores de filtro =
    `FILTER_OPS` estrito, senão o modo lista dropava o op em silêncio e o
    recorte over-matchava). Os SPECs são DERIVADOS de constantes reais
    (`EDITABLE_CORE_COLUMNS`, `CORE_IMPORT_TARGETS`, `IMPORT_NEW_FIELD_TYPES`,
    `DATA_TYPE_LABELS`, `FORMULA_FUNC_GROUPS`, `CURRENCY_OPTIONS`,
    `FILTER_OPS`,
    `PROFILE_OPS`/`NO_VALUE_OPS` de `lib/config/operation-profile.ts` — o
    MESMO módulo do choke point) e fiscalizados pelos testes de paridade —
    nunca documente em prosa paralela. Fórmula proposta pela IA valida pelos
    módulos ÚNICOS de `lib/records/formula-server.ts` (extraídos de
    campos/actions — não recrie catálogos). Datas core do contrato são
    `YYYY-MM-DD` e ancoram em Brasília na ESCRITA via `coerceCore`
    (invariante 11); campo custom de data segue texto naive. O `id` devolvido
    por `createOperation` existe para o apply encadear perfil/vínculos de
    operação criada no lote — segue sendo o choke point, não um caminho novo.

26. **Remuneração variável se resolve no ENGINE e nos choke points (§4.18).**
    O realizado por fator sai SÓ de `runCalculatedWidget` (RPCs intocados);
    o efetivo é `manual ?? calculado` derivado por `computeEntry` na LEITURA —
    `comp_entries.computed` guarda só o snapshot CRU e o recompute NUNCA toca
    `inputs`/`base_amount` (overrides sobrevivem sempre). Alvos são LINHAS de
    `goals` (scope 'responsible', id CANÔNICO) escritas SÓ por
    `lib/metas/upsert.ts` (célula limpa EXCLUI a meta, nunca `target=0`); a
    fórmula livre de total avalia SÓ por `evaluateFormula` sobre o mapa
    `comp:*` montado em `computeEntry` — nunca parser/avaliador/catálogo
    paralelo (`compOperandCatalog` é o módulo único de editor e servidor). O
    espelho publicado escreve SÓ por `createRecord`/`updateRecord` com o
    client RLS do admin, dedup por `mirror_record_id` (nunca `source_id`).
    Membros por operação (`config.memberOperationIds`) resolvem SÓ nos
    callers via `loadOperationScopes` + canonicalização
    (`operationMembersFromScopes`) — NUNCA por `records.operation_id` literal
    nem em client component; presença da chave ⇒ lista explícita SEMPRE
    (resolução vazia = plano sem membros, nunca fallback "todos");
    `memberResponsibles` segue PURA (os ids resolvidos entram pelo 4º
    argumento). Leitura do vendedor via `auth_responsible_ids()` na policy de
    `comp_entries` — remuneração é dado sensível: NUNCA afrouxar o select
    para org-wide; escrita segue admin-only. Comissão por faixas MULTI-BLOCO
    (`config.commissions[]`; legado `commission` NORMALIZADO no parse — o
    tipo parseado expõe só `commissions`) calcula SÓ em `computeEntry` via
    `resolveCommissionTiers(bloco)`/`selectCommissionTier` (tabela do MEMBRO
    substitui a do bloco inteira; a seleção lê o gatilho EFETIVO —
    atingimento %, ou realizado absoluto com `tierBy:"realized"`; payout por
    kind pct/flat/per_unit; faixas são LOOKUP, nunca brackets; os blocos
    SOMAM e `overrides.commission` é da SOMA) — NUNCA gerar fórmula a partir
    das faixas nem somar `comp:comissao` automaticamente no modo
    `totalFormula`; todo call site de `computeEntry` passa o `responsible_id`
    como `memberId` (omitir cai na tabela do plano — degradação segura, mas
    silenciosa: consulta nova sem o argumento erra o valor de membro
    personalizado). `factor.memberField` troca o filtro de membro por
    `<campo> in (nomes do grupo canônico)` SÓ via `memberFilterFor` (engine;
    membro sem nome ⇒ erro de célula, nunca consulta sem filtro;
    `expandResponsibleFilters` segue exclusivo do responsible_id).
    `factor.filters` (condições do recorte, com UI no plan-editor) entra
    ANTES do filtro de membro na MESMA consulta; parse restrito aos 10 ops de
    `FILTER_OPS` (nunca lista paralela), `sources` por-filtro descartado,
    `operation_id` proibido no savePlan e o save do editor RE-EMITE os
    filtros (regra do presetKey).
    `factor.defaultTarget` é fallback de LEITURA (goals vence; limpar a
    célula segue deletando a linha) — nunca vira linha de goals.
    `factor.targetCurrency` converte o alvo a BRL NA LEITURA pelos
    `targetRates` resolvidos nos CALLERS (computeEntry segue puro; taxa
    ausente ⇒ atingimento null + `targetRateMissing`, NUNCA 1:1 — caller novo
    sem o 7º argumento falha FECHADO). `config.presetKey` (plano criado por
    preset) sobrevive ao round-trip do save do editor — removê-lo quebraria o
    ensure-only do re-apply (§4.7). Apuração sobre o mês anterior
    (`config.apuracao: "mes_anterior"`): `year/month` público é SEMPRE o mês
    do LANÇAMENTO e o deslocamento vive via `apuracaoRef` DENTRO de
    `loadTargetsByMember`/`loadTargetRatesForConfig` + `monthPeriod` do
    recompute + key de goals do `saveTarget` — NUNCA desloque no call site
    (dupla conversão lê M-2) e NUNCA desloque entry/espelho (ficam no mês de
    pagamento); o save do editor RE-EMITE a chave como o presetKey. Em que mês
    cada registro conta (`inputs.excluded`/`inputs.moved`) tem regra ÚNICA em
    `lib/comp/record-routing.ts`: registro levado conta SÓ no destino, então a
    janela do mês pula também os trazidos e eles entram uma vez, pelo id, como
    `extraLegs` somadas na basis; escrita SÓ por `saveRecordRoutes`, e falha ao
    ler os movimentos aborta o recompute. A COMISSÃO acompanha o indicador até
    ter escolha própria (`inputs.commissionRoutes`): ela muda a base e a faixa
    por realizado DELA, NUNCA o realizado, a meta ou a faixa por atingimento; e
    mudar só o indicador fixa a comissão onde estava. Registro pago como
    ADICIONAL (`inputs.commissionExtras`) sai da base e da faixa do bloco, é
    medido sozinho (`computed.extras`) e soma ao total em linha própria: todo
    leitor de lançamento passa `extras` ao `computeEntry`.

27. **Filtros de relação por NOME se resolvem no ENGINE, antes do canon
    (§4.10).** Valor não-UUID em filtro de `responsible_id`/`operation_id`
    (string ou elemento de array) é NOME e resolve por
    `resolveFkFilterNames` (engine; homônimo: responsável canônico vence e o
    id emitido é o principal, operação ativa vence; desconhecido ⇒
    `FK_NO_MATCH` = vazio silencioso — o validador de import barra antes). A
    ordem nome→id→`expandResponsibleFilters` é FIXA em todos os choke points
    (runWidget, pernas por métrica, record-list, espelhos de operação da
    page/widget-scope — resolvidos ANTES de `collectOperationFilterIds`);
    consulta nova que aceite filtro de visualização DEVE passar pelo
    resolver. NUNCA valide nome via RPC nem reintroduza UUID em filtro de
    preset/JSON da IA (o export emite nome — `loadExportFkNames`). Editores
    cujos predicados comparam a coluna crua (sub-base, perfil de operação,
    automações do kanban) seguem gravando ID (picker exibe rótulo; storeAs
    "value") — nome lá NÃO resolve e no validador de import é erro dedicado.

28. **Mapeamentos de valores são ESPELHO DERIVADO, escritos SÓ pela rotina
    única (§4.19).** Os campos alvo (`cargo_area`/`cargo_nivel`/
    `segmento_classificado`) são derivados de `value_mappings` + campo cru
    pela rotina `applyValueMappings` (service role, org EXPLÍCITA, carimbos
    `field_modified_at` + `locally_modified_at`, sem audit/webhook, mock
    fora, UM recalc) — NUNCA os edite à mão esperando que sobrevivam à
    reaplicação, e NUNCA resolva o de-para no RPC/SQL das consultas (widgets
    leem o campo materializado). Domínio novo = entrada em
    `lib/mappings/domains.ts` OU linha de `mapping_domains` (0119 — criada
    pela aba Campos → Reclassificações; nunca lista paralela); o registry
    EFETIVO é SEMPRE `loadMappingDomains` (código ∪ banco, parse
    fail-closed, colisão: código vence) — consumidor novo NUNCA itera
    `MAPPING_DOMAINS` direto para resolver domínios de uma org. O lookup é
    por `raw_norm = lower(trim())` e o app grava SEMPRE `raw_value` +
    `raw_norm`.
    A notificação de pendências é UMA tarefa aberta por domínio em nome do
    org_admin (atualizada in-place; auto-completa em zero) — não crie
    tarefas novas por rodada nem outra via de notificação. O seed
    (`supabase/apply/seed-value-mappings.sql`) é `on conflict do nothing` —
    reexecutar nunca sobrescreve edições feitas na página. A classificação
    AUTOMÁTICA (`suggest` do domínio — port do V5) e a de IA (contrato
    `mapeamentos-classify`) criam entradas `origin='auto'`/`'ai'` SÓ pelos
    mesmos upserts (auto = `ignoreDuplicates`, nunca sobrescreve; IA passa
    pelo validador que restringe valores aos PENDENTES e categorias às
    aceitas) — categorias canônicas vivem no registry
    (`domain.options`), nunca em lista paralela do validador/UI.

29. **A dimensão condicional (`Dimension.caseFormula`) se resolve no ENGINE,
    nunca no RPC (§4.20).** Refs só do próprio campo ⇒ fold valor→rótulo no
    `mergeRowsByBucket`; refs de mais campos ⇒ expansão das refs em dims
    CRUAS no payload dos RPCs (`planCaseExpansion`) + contração client-side
    (`contractCaseRows`) ANTES do merge por bucket — NÃO recrie
    `run_widget_query`/`_snapshot` para agrupamento condicional (acionaria a
    invariante 1 sem necessidade). Os gates/avaliação vivem SÓ em
    `lib/widgets/case-dim.ts` (engine, bucket-merge, UI do builder e
    validador de import derivam de lá — nunca os duplique): expressão com
    `transform`/`dateAgg` presentes é INERTE (`caseDimActive` — nunca
    meio-aplicada), campo/refs de data/relação são proibidos e `SE` sem
    "senão" PRESERVA o valor cru. No mecanismo robusto os laços de tupla da
    rodada (bdMap, pernas por métrica, condValueByKey) iteram por
    `rpcDims.length` — consulta auxiliar nova que case tuplas com a
    principal DEVE usar as dims do PAYLOAD, não as da config.

30. **Lixeira de registros (soft delete 0121, §4.21): `deleted_at` só muda
    por admin e toda leitura nova decide EXPLICITAMENTE sobre a lixeira.**
    Enviar/restaurar/purgar passam SÓ pelas actions de
    `lib/records/trash-actions.ts` (gate admin + trigger
    `enforce_records_trash_guard` no banco — trash é UPDATE e cairia na
    `records_update` de qualquer editor sem o trigger; relaxar exige mudar
    os DOIS juntos). Consulta nova sobre `records` DEVE filtrar
    `deleted_at is null` (o funil `buildRecordListQuery` e os RPCs 0121 já
    cobrem os caminhos canônicos) — EXCETO os upserts do sync/import, que
    ficam SEM filtro de propósito: atualizam a linha trashed in-place e ela
    SEGUE na lixeira (é o que impede ressurreição/duplicata no reconcile por
    `source_system+source_id`). O predicado dos RPCs é ESPELHADO
    (`snapshot_records.deleted_at` é espelho morto sempre-null — a captura
    exclui a lixeira; NÃO remova a coluna "inútil": o `.is()` do engine via
    snapshotClient e a paridade byte a byte dependem dela). `record.deleted`
    é emitido no ENVIO à lixeira, `record.restored` no restore, purga
    silenciosa. Nenhum caminho do app faz hard delete fora de
    `purgeRecordsPermanently` (predicado `deleted_at not null`) e do cron
    `pg-cron-purge-records-trash.sql` (30 dias).
31. **O gatilho do esquema decide a SUPERFÍCIE, e o Workflow nunca hospeda o
    que produz (0126, §4.23).** Esquema `form` tem página própria
    (`/operacao/f/<chave>`, sob esse prefixo para a chave do usuário não
    sequestrar uma sub-área) + card em Operação; esquema `automacao` não tem
    tela. `/operacao/workflow` é só a fábrica — não renderiza runner, e
    `runWorkflow` RECUSA esquema que não seja `form` (porta dos fundos). O
    catálogo de cards tem duas fontes (módulos em código ∪ formulários), e
    nenhum card do hub ganha "⋮": criar/excluir é só dentro do Workflow.
    `lib/operacao/form-routes.ts` é PURO — `cards.ts` é server-only e o manager
    é client; teste pina a ausência de importações lá. **Desde 09/09/2026** a
    fábrica LISTA todo fluxo (esquemas, regras de automação e os do sistema) em
    uma aba só, mas continua sem hospedar o que produz: a lista é de TELA, cada
    coisa segue vivendo onde vivia, e o construtor grava pelo MESMO
    `parseWorkflowDefinition` (segura o rascunho incompleto em vez de gravar
    meio esquema). O seed de fábrica passou a rodar UMA vez por org — sem isso,
    excluir um esquema não seria excluir.
32. **Esquema de Workflow (0125, §4.23) é DADO fail-closed, e segredo só entra
    por CHAVE DE REGISTRY.** `workflow_schemas.definition` guarda a chave de
    `WORKFLOW_CONNECTIONS` (`"bitrix_webhook"`), NUNCA o nome de uma variável
    de ambiente: nome vindo do jsonb viraria `process.env[<dado gravável>]` —
    leitura arbitrária do ambiente do servidor por quem edita um esquema. A UI
    expõe `envName` + presença, jamais o valor, e conexão nova é entrada no
    registry + getter em `lib/env.ts`. `parseWorkflowDefinition` é FAIL-CLOSED
    (conexão fora do registry, tipo de passo desconhecido, `linkSourceIdFrom`
    órfão — que gravaria a linha local sem `source_id` e faria o sync
    DUPLICAR o lead) e o `saveWorkflowSchema` reparseia antes de gravar. As
    refs resolvem por escopo FECHADO sem `eval`, e ref desconhecida vira
    VAZIO com aviso, nunca o template cru dentro do payload do sistema
    externo. O executor NÃO faz gate (sessão/área/permissão/responsável são da
    action, que força o responsável do próprio usuário sem
    `view_all_records`), o passo de registro escreve com o client RLS do
    usuário pelo ramo 2 de `records_insert`, e os RPCs de widget seguem
    INTOCADOS. `SYSTEM_FLOWS` é DESCRIÇÃO dos fluxos existentes — nunca os
    execute pelo motor.

33. **Série periódica: a ocorrência é DERIVADA e a trava é POR OCORRÊNCIA
    (0132, §4.24).** `occurrence = floor((hoje − âncora) / cadência)` — nunca
    um contador, nunca "última execução" gravada: tick que não rodou não
    dessincroniza a série, e a ocorrência que ninguém abriu segue existindo como
    fato (é ela que vira o galho vazio na árvore). A série mantém abertas a
    devida hoje MAIS `lookahead` ocorrências FUTURAS, repostas a cada CONCLUSÃO
    (`occurrencesToOpen`, padrão 3 e configurável na regra), e **nunca anda para
    trás**: ocorrência de ciclo anterior ao que está em aberto não vira tarefa
    retroativa. Registro que deixa de casar as condições devolve as ocorrências
    ainda não concluídas (`revokedSeries` → `executeSeriesRevocations`); as
    concluídas e o atributo ficam. `SeriesConfig.mirrorLeadDays` adia o espelho
    no CRM até o vencimento se aproximar — quem cria as que amadurecem é
    `enqueueDueTaskMirrors`, no tick. Atributo `pausado` PARA a ocorrência
    (`CardFacts.pausedAttributes`) — o status precisa ser LIDO, não só escrito. A trava de verdade é
    `uq_tasks_series_occurrence` e 23505 é NO-OP, jamais `last_error`
    (precedente 0129). O índice é DELIBERADAMENTE sem `completed_at is null`
    — o da 0129 significa "uma tarefa ABERTA por vez", este significa "a 3ª
    quinzena aconteceu uma vez na vida"; não os uniformize. E o da 0129 é
    DELIBERADAMENTE `series_occurrence is null` (0138): sem isso ele vencia
    sobre este, reduzia toda série a UMA tarefa aberta por registro e gerava
    dezenas de 23505 por minuto — no-op na aplicação, visíveis só no log do
    PostgREST. A cascata da
    cadência (`lib/series/cadence.ts`) tem travessias DIFERENTES de propósito:
    cadência vence o PRIMEIRO escopo com número, `active=false` em QUALQUER
    escopo alcançado desliga (um "não" é mais forte que um "sim"). O padrão
    vive no esquema; as exceções são DADO em `series_settings` — mudar a
    cadência de um registro ou desligar a série de um responsável NUNCA
    reescreve a regra que vale para todos. Uma assimetria deliberada
    (10/09/2026): no LIGA/DESLIGA o escopo `record` é consultado SEMPRE, esteja
    ou não declarado em `overrideScopes` — quem encerra a sequência de um
    registro pela árvore não abriu o construtor, e um "não" que depende de
    declaração prévia falharia em silêncio; encerrar é sempre as DUAS metades
    (apagar as ocorrências abertas E gravar `active:false`), porque só a
    primeira o tick desfaz no minuto seguinte e só a segunda deixa a tela
    pedindo o que já se decidiu abandonar.

34. **A Tree é DERIVADA; `tree_nodes` guarda só a exceção (0133, §4.24).** Os
    nós são fatos que já existem (ocorrências calculadas, tarefas, comentários,
    `audit_log`); a tabela guarda exclusivamente o que não é derivável — o nó
    LIVRE e o `parent_ref` de um nó re-pendurado à mão. É isso que faz as três
    formas (`por_ocorrencia`/`por_tipo`/`livre`) funcionarem sobre os MESMOS
    fatos sem migrar dado, e o re-pendurar COMPOR com qualquer uma delas (a
    forma dá o parentesco derivado; a exceção vence). Nunca materialize a
    árvore: desfazer tem de ser apagar uma linha. Tarefa da série FUNDE no nó
    da própria ocorrência (nunca duplica ao lado dela) e fato anterior à primeira
    ocorrência pendura NELA — nada some por cair fora de janela. A JANELA
    (09/09/2026) recorta a lista de OCORRÊNCIAS, nunca linhas soltas: cortar no
    meio de uma ocorrência deixaria os galhos dela sem tronco. `deriveTree` segue
    puro e sem saber de paginação. VÁRIAS séries por registro (10/09/2026): as
    regras saem de `granted_by_rule_id` ∪ os `automation_rule_id` das próprias
    tarefas (o atributo é único por registro, então a segunda série nunca chega
    a concedê-lo), o id do fato carrega a regra (`occ:<ruleId>:<n>`) e o
    agrupador `series:<key>` só nasce com DUAS ou mais — com uma, a árvore é
    byte-idêntica à de antes. O agrupador é sintético: não é filtrável, não é
    selecionável, e o fato avulso segue pendurando na ocorrência da série
    PRIMÁRIA (ele aconteceu num dia, e o dia cai na janela de todas). A ROOT
    (0148, 30/09/2026) não muda isso: a geometria é MAIS exceção (offset
    RELATIVO ao slot + direção por galho), `parent_ref` null numa exceção é
    "sem exceção de pai", o re-pendurar tem dono único (`setTreeNodeParent`) e
    `deriveTree` quebra CICLO soltando na raiz quem o fechou — nunca deixe um
    arrasto sumir com nó.

35. **Atributo do registro: registry em CÓDIGO e pausar ≠ excluir (0131,
    §4.24).** `lib/attributes/registry.ts` é PURO e client-safe (precedente
    `lib/operacao/cards.ts` × `lib/ai/operacao/scopes.ts`): atributo novo é uma
    entrada ali mais a superfície, nunca uma linha de configuração para
    EXISTIR; chave fora do registry não vira superfície. `status='pausado'`
    mantém a linha, o histórico e a árvore inteira — quem para de produzir é a
    automação, que consulta o status; nenhum caminho do app apaga um atributo
    para "desligar" o acompanhamento. Leitura é TRANSITIVA (quem vê o registro
    vê o atributo, precedente `comments` 0066) e escrita é admin/gestor OU o
    responsável do registro.

36. **"Quando este campo mudou" é `audit_log`, NUNCA `field_modified_at`
    (0135, §4.24).** As duas colunas parecem a mesma coisa e não são:
    `records.field_modified_at` é o marcador de "editado LOCALMENTE depois do
    último sync — não sobrescreva" (`isProtected`, `lib/sync/shared.ts`), e só
    o app escreve nele. Para todo campo vindo do Bitrix ele fica vazio para
    sempre — foi o que fez a âncora `field_changed` da série (e a condição de
    tempo homônima do motor 0109) nunca casar, em silêncio, para 36 de 36
    deals. **Jamais mande o sync carimbar `field_modified_at`**: isso marcaria
    todo campo sincronizado como protegido e o sync pararia de atualizar
    qualquer coisa. A leitura tem dono único — `loadFieldHistory`
    (`lib/records/field-history.ts`), batelado por rodada, audit ∪ edição local
    pelo MAIOR timestamp. Campo sem histórico devolve null e a série não cobra;
    nenhum caminho inventa uma data.

37. **A tarefa espelhada no Bitrix é FILA + id externo (0136, §4.24).** A
    chamada a `crm.activity.*` nunca fica no caminho de quem salva a tarefa
    (portal fora do ar viraria tarefa não criada AQUI): enfileira em
    `bitrix_task_queue` e o tick drena, depois do write-back e no mesmo
    orçamento. `tasks.bitrix_activity_id` é o que impede duplicar — sem ele o
    dreno criaria a mesma atividade a cada rodada, e não haveria como fechar lá
    a tarefa concluída aqui. A configuração é cascata Base → regra → tarefa,
    resolvida SÓ em `lib/tasks/mirror-config.ts`, e `"herdar"` NÃO é `"nunca"`:
    é a ausência de decisão, e é o que faz ligar o espelho na Base valer para
    as séries que já rodam. Nenhum nível atravessa o piso — sem registro com
    par no CRM não há onde pendurar a atividade. 23505 no enfileirador é NO-OP,
    nunca `last_error`.
38. **O que se busca fora do período é a ATIVIDADE, nunca o negócio — e o
    inbound não escreve conteúdo (0137, §4.25).** Concluir uma atividade não
    mexe no `DATE_MODIFY` do deal, então o reconcile por período nunca o traria
    de volta; e reler o DEAL não diria nada sobre as atividades dele. Lê-se a
    LISTA DE ATIVIDADES dos donos com pendência aqui — que é também o único
    jeito de detectar EXCLUSÃO, porque ela não emite nada: a atividade apagada
    simplesmente não volta na lista. Por isso o inbound é gancho pós-job e lê o
    dono INTEIRO (um runner paginado não distingue "sumiu" de "está na próxima
    página"), e por isso ele roda mesmo com o job sem nada escrito. Quem escreve
    o quê: conteúdo de tarefa já espelhada é DAQUI (o outbound leva);
    `COMPLETED`, exclusão e atividade CRM_TODO desconhecida são DE LÁ. O inbound
    NUNCA sobrescreve conteúdo de tarefa com `bitrix_activity_id` — é o que
    dispensa um `isProtected` para `tasks` — e escreve DIRETO, sem enfileirar de
    volta. Do lado de saída, `reopenTask`/`moveTaskPhase`/`rescheduleTask` TÊM
    de enfileirar `update` (senão a leitura re-fecha a tarefa reaberta, para
    sempre) e `deleteTask` enfileira `delete` ANTES de apagar a linha (a FK da
    fila é `on delete set null` justamente para a ordem sobreviver). Desde
    09/10/2026 (0152): ligar o Tree dispara a carga inicial em segundo plano
    (`after()` + tick). Desde 11/10/2026 (0154) a importação vale para
    QUALQUER registro e QUALQUER tipo de atividade (descoberta incremental em
    `activity-discovery.ts`); concluída só de 90 dias e SOMENTE LEITURA
    (`tasks.read_only`, travada por trigger).
39. **Vocabulário de domínio é DADO, nunca literal no fonte (10/09/2026,
    §4.25).** O substantivo de cada ocorrência vive em `SeriesConfig.noun` e
    `tasks.occurrence_noun`, com padrão `DEFAULT_SERIES_NOUN` e um dono único da
    frase (`occurrenceLabel`). Rótulo de domínio escrito no código reaparece em
    toda tela nova — foi assim que uma palavra que esta organização não usa
    chegou a 37 arquivos. `lib/series/noun.test.ts` guarda isso estaticamente;
    a allowlist só aceita DADO real de negócio.
40. **Data em condição de automação é DIA de Brasília, e o dia sai da FORMA do
    valor (12/09/2026, §4.15).** `brasiliaDayOf` (`lib/date/normalize.ts`) é o
    dono da leitura: valor com `Z`/`±HH:MM` é INSTANTE e vira hora de parede de
    America/Sao_Paulo; valor NAIVE é prefixo literal, verbatim. Nunca leia o
    prefixo `YYYY-MM-DD` cru de uma coluna `timestamptz` — o PostgREST a devolve
    em `+00:00` e um registro das 22h de Brasília cairia no dia SEGUINTE; nunca
    aplique conversão de fuso a valor naive — ele já É hora de parede daqui, e
    converter recuaria um dia. A comparação por DIA divergir do SQL (que compara
    instante no núcleo e texto no custom) é DELIBERADO e só se sustenta porque
    estas condições nunca descem ao RPC: o universo da rodada vem sem filtro
    (`lib/kanban/automations/universe.ts`), os RPCs de widget ficam INTOCADOS e a
    invariante 1 não é acionada. Não uniformize os dois lados. O ramo só age
    quando OS DOIS lados são data (ops `_num` fora): sem isso, byte-idêntico ao
    que havia antes — que para data estava errado em silêncio (`<= "2026-09-01"`
    perdia os registros do dia 1, e o formato BR nunca casava).

41. **A Base manual se resolve no ENGINE, nunca no RPC, e o ref é BASIS, não
    const (0142, §4.26).** `manual:<chave>` é um número DIGITADO que entra nas
    fórmulas como operando de primeira classe. A base é global por organização
    porém OCULTA — não é linha de `data_sources`, não tem `record_type`, nunca
    entra em `widgets.sources` —, então `run_widget_query`/`_snapshot` ficam
    INTOCADOS. O ref vira CHAVE DE BASIS (lida direto do ctx, molde do
    `aggif:`), e não const abaixado como o `meta:`, porque `foldBasis` é aditivo
    e aditivo é o que uma QUANTIDADE quer: o total do trimestre é a soma dos
    meses. Consequência obrigatória: `basisMetric(key)` JAMAIS pode receber uma
    chave manual (viraria coluna inexistente), então todo laço que a chama
    ramifica por `isManualBasisKey` antes — os mesmos pontos do
    `isCondBasisKey`. `applyManualBase` roda no FIM de `computeRows`, DEPOIS do
    `mergeRowsByBucket`: antes dele, duas linhas do mesmo mês receberiam o mesmo
    valor e a fusão somaria as duas. As chaves de bucket saem de
    `bucketCanonicalValue` (nunca um formato próprio — invariante 7) e os DOIS
    lados são normalizados antes de comparar, porque o PostgREST serializa
    `2026-08-01T00:00:00` onde o merge grava `2026-08-01`. Dimensão que não é
    data/responsável/operação degrada para "—" (rateio inventado é pior que
    "não sei"), e os caminhos por REGISTRO pulam a chave. Snapshot é
    CONGELADO na captura (`snapshot_manual_*` + `snapshot_refresh_copy`
    recriado), não passthrough. A escrita tem choke point único
    (`app/(app)/registros/base-manual/actions.ts`) para as três superfícies, e o
    assistente nunca grava direto (invariante 25). O carimbo da base entra no
    `deferredScopeById`: sem ele, editar um lançamento deixa o gráfico com o
    valor velho até um F5.

    **FAMÍLIAS (0143):** o mesmo número repartido, e **níveis NUNCA somam entre
    si**. O NÍVEL de um lançamento é o conjunto de famílias que ele endereça (as
    chaves de `coords`), e uma consulta escolhe UM nível — o de menos famílias
    extras, POR DADO e por OPERANDO. `coords` é jsonb e entra no índice único
    (o jsonb é a forma canônica; nenhuma coluna denormalizada), `default '{}'`
    faz toda linha existente cair no nível ∅ sem migração de dado, e a chave
    AUSENTE (outro nível) é DIFERENTE do valor `null` (o residual declarado).
    Um eixo `manualdim:` CURTO-CIRCUITA a consulta de registros: nenhum
    registro é atribuível a um membro de família, então repetir a contagem por
    membro dobraria o subtotal — métrica de registro vale `null`, nunca 0. Sem
    linha do RPC não há `dim_*` a reindexar, e os RPCs seguem INTOCADOS.
    Como o "—" precisa de uma linha onde caber e o curto-circuito não deixa
    nenhuma, um eixo ÚNICO em que todo dado degradou emite a FORMA do eixo
    (uma linha por membro: `null` se degradou, `0` se o dado tem a família e
    nada caiu na janela) em vez de devolver `[]` e deixar o widget mudo;
    com duas famílias cruzadas, não — quais células existem é justamente o que
    não se sabe. E o cruzamento dado × família é conferido no VALIDADOR de
    import (aviso, nunca erro), porque "a família existe" e "o dado existe",
    checados em separado, deixavam passar o widget que nasce vazio.

42. **Indicador é a explicação de uma chave de meta, e o realizado só sai do
    ENGINE (0149, §4.27).** `indicators.key` = `goals.metric`; o realizado é
    `runCalculatedWidget` por mês (nunca RPC novo, nunca um caminho paralelo de
    consulta) e a meta é `resolveGoal` (explicit-first). Tabela de metas e nós
    de indicador leem pelo widget-scope e pelo dono único
    `resolveIndicatorValues`. Célula de meta vazia EXCLUI a linha. Ritual tem
    ocorrência DERIVADA e trava por ocorrência (`uq_tasks_ritual_occurrence`,
    sem `completed_at is null`). Nó operacional da Tree é linha própria
    (`note:<uuid>`) com payload re-parseado no servidor. Seções de dados de
    preset são ensure-if-absent e SÓ do caminho de fábrica. Desde 02/10/2026:
    a fonte do realizado própria (`RealizedSource`) também se resolve no
    ENGINE e é validada pela régua do catálogo no save; a Tree pede valores
    POR NÓ (o servidor lê o payload — fórmula nunca vem do navegador); a
    Tabela de metas é LEGADO convertido na leitura por `normalizeLegacyWidget`
    (ids fixos) — metas vivem em colunas `goal` da Tabela Livre e a célula grava
    por `saveQuickTableGoal`, que lê a linha do widget gravado.

43. **Estilo do dashboard é LEITURA de tokens, escopada ao board (§4.28).** O
    estilo nunca reescreve a config dos widgets — trocar de volta para o
    Clássico devolve o visual anterior. Clássico não emite variável nenhuma e
    os widgets seguem pelo ramo histórico. Tokens só no contêiner do board
    (`data-ds`), nunca no `<html>`; nome de variável só de
    `lib/dashboards/style.ts`, cor só por `normalizeHexColor` (entrada e saída),
    fonte só por chave de `DASHBOARD_FONTS`. A cascata vive SÓ em
    `resolveDashboardStyle` (board → org → Clássico, sem camada de usuário). O
    padrão de exibição da tabela de metas vive SÓ em `resolveGoalTableDisplay`
    e o do modo Apresentar SÓ em `effectivePresentation`. Widget novo que pinta
    cor fixa deve ler o token (`var(--ds-*, <tema>)`) em vez de classe solta.
    O esqueleto de slide sai SÓ de `slideFrameContent`/`slideFrameHeight` (o
    grid nunca calcula a própria altura descontando faixas à mão), o
    número-herói só RE-APRESENTA o texto já formatado (`splitValueText`) e
    tamanho de fonte em `components/dashboards` é da escala nomeada, nunca
    `text-[Npx]`. Estilo SEM paleta própria (Operacional, 10/10/2026) lê o tema por CSS
    ESTÁTICO de `[data-ds="<chave>"]` — `colors: null` não é mais sinônimo de
    Clássico (use `isClassicStyle`, que olha a chave).

44. **Feature voltada à IA tem caminho estruturado, e o prompt é UM texto
    particionado (§4.11.4).** O que a IA se propõe a facilitar precisa de:
    dicionário/SPEC derivado do código, TÓPICO no catálogo (cabeçalho de nível
    1–2 sem classificação quebra `catalogs.test.ts`), validador, export
    (round-trip) e apply pelo choke point existente. `null` em dicionário de
    settings só com justificativa na allowlist do teste — foi o `tree: null`
    desatualizado que deixou a IA cega. A orquestração nunca cria segunda
    redação: o recorte é `renderChunks` do MESMO texto que a IA externa recebe
    inteiro; o roteador é fail-open e só soma; o escalonamento devolve o prompt
    inteiro. Todo `runJsonGenerationLoop` passa `topics:`. Conteúdo DENTRO do
    cartão da Tree é do NÓ (`mapas`), nunca de `settings.tree`.

45. **Tick de minuto só trabalha quando algo mudou, e tabela nova lida por
    ele ganha o trigger (§4.15, 0151).** O sinal é `data_change_seq`, avançada
    por `trg_bump_data_change_seq` nas tabelas de `TICK_GATE_TABLES`
    (`lib/ticks/gate.ts` — a lista e a migração são comparadas por
    `gate.test.ts`). Rodada nova lida pelo tick precisa entrar nos dois, senão
    a mudança dela só é vista pela rede de segurança de 60 min. O portão é
    FAIL-OPEN, só faz commit após rodada COMPLETA, e nunca dispara pelo
    bookkeeping de `automation_rules` (o trigger dali é restrito às colunas de
    configuração — não o alargue). Condição de automação com granularidade
    MENOR que um dia (hora/minuto) quebraria a premissa do portão: exige
    rever o `tick_gate_begin` junto.
46. **Filtro "Tem tarefa" se resolve no ENGINE, e o predicado é UM só
    (10/10/2026, §4.10, 0153).** `taskFilterWindow` (`lib/tasks/task-filter.ts`)
    é a régua de todas as superfícies: o caminho agregado vira `id in (...)`
    (`resolveTaskFilters`), o modo lista vira embutido `tasks!inner()`
    (`applyTaskEmbedFilters`) e a automação casa em memória
    (`taskMatchesFilter`). Nunca ensine o RPC sobre tarefas: a 0153 abriu SÓ
    `id` no ramo de filtro (espelhado nas duas funções — invariante 1). Lista
    vazia vira o uuid-zero, nunca "sem filtro"; recorte grande demais falha
    alto, nunca é cortado em silêncio. Desde 11/10/2026 o filtro aceita
    VÁRIOS estados (OU), por `taskFilterWindows`; o legado `todas`/`status`
    segue lido sem migração.
47. **Processo inteligente do Bitrix é BASE por TRIAGEM, e a identidade dele
    é PREFIXADA (0155, 11/10/2026, §4.5).** Nenhum processo vira
    `data_sources` sem solicitação aprovada em Registros → Novas bases de Sync;
    a aprovação re-valida o rascunho GRAVADO pelo mesmo parse da tela. O
    `records.source_id` de item SPA é `"<entityTypeId>:<id>"` (o ID recomeça em
    cada processo e o índice `(source_system, source_id)` não distingue
    `record_type`); o ID cru só existe na fronteira com o Bitrix, e o
    vocabulário de entidade (`lead | deal | dynamic_<id>`) tem dono ÚNICO em
    `lib/sync/bitrix/entities.ts`. Write-back resolve a entidade por
    `resolveRecordEntity`, nunca por ternário de `record_type`.
48. **"Que campos este registro tem" sai do ESQUEMA da Base (0156, §4.29).**
    O lado custom é mantido SÓ pelo trigger de `field_definitions` (não
    escreva `source_fields` custom à mão num escritor novo — declare o
    `applies_to`); `removed_at` é do sync e nunca vira exclusão; rótulo de
    Bitrix sai de `bitrixUiLabel`.
    Superfície que mostra ou edita registro decide pertencimento por
    `lib/records/base-schema.ts` (`fieldBelongsToBase`/
    `fieldBelongsToRecordType` + perfil do núcleo), nunca por
    `fieldAppliesToSource` cru: `applies_to` vazio NÃO significa mais "todas
    as Bases" quando há esquema. Coluna do núcleo fora do perfil só aparece
    com valor no registro. Loader `null` (sem tabela) = legado — nunca erro.
    O esquema mora em `source_fields`, não em `field_definitions`: o campo
    continua da ORG (refs `custom:<key>` estáveis, RPCs intocadas) e a Base
    declara quais usa.
49. **Rótulo de campo repetido entre Bases nunca é "Coluna ambígua"
    (08/12/2026, §4.1).** A Base do operando é metadado (`OperandRef.base`,
    anotado SÓ por `annotateOperandBases` dentro dos catálogos únicos) — nunca
    embuta a Base no `label`. O texto inserido pelo editor sai de
    `operandInsertText`; a resolução de `[…]` é SÓ `resolveOperandText`
    (dentro de `tokenizeFormulaText`). Não reintroduza erro de ambiguidade
    para candidatos de Bases distintas.

## 6. Convenções do projeto

- **Cabeçalho de versão em todo arquivo**: `Versão: X.Y | Data: DD/MM/AAAA`,
  mudanças comentadas inline (`// vX.Y (data): ...`). É o único changelog que existe —
  mantenha-o ao editar.
- Comentários em português, explicando o **porquê** e as invariantes cross-file.
- Migrações SQL numeradas, **idempotentes** (`if not exists` / `create or replace` /
  `drop ... if exists`), com cabeçalho explicando o que fazem. Blocos consolidados
  por fase em `supabase/apply/`.
- Sem JSDoc formal — a documentação de código é prosa nos cabeçalhos + tipos de
  `lib/widgets/types.ts` e afins.
