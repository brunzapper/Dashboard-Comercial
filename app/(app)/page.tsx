// Versão: 4.3 | Data: 10/10/2026
// v4.3 (10/10/2026): a página vira PAINÉIS: a aba Operação saiu para a barra
//   lateral (/?aba=operacao redireciona para /operacao); lista densa recebe
//   contagem de widgets e o dono (responsável vinculado, uma consulta); recorte
//   Todos | Meus | Compartilhados; estado vazio com ações; sem o pr-8 do sino.
// v4.2 (03/10/2026): withinTrashTtl vinha de components/home/hub-cards.tsx,
//   que é "use client" desde 12/09. Chamada num Server Component, a função é só
//   uma referência de cliente e lança erro, e por isso o Workspace inteiro caía
//   assim que um board ia para a Lixeira. O helper agora vem de
//   lib/dashboards/trash.ts (módulo puro). Regra: daquele módulo client esta
//   página importa só componentes e tipos (guarda em lib/dashboards/trash.test.ts).
// v4.1 (12/09/2026): a exibição dos cards virou estado de CLIENTE
//   (HubDisplayProvider). Como RSC, mudar um controle só aparecia depois de
//   recarregar — e o refresh de reconciliação reentregava o valor antigo,
//   desmarcando a caixa recém-marcada. Os controles também mudaram de forma:
//   cartão↔lista para todo mundo, e uma ENGRENAGEM (só admin) com colunas,
//   altura do card, descrição e nível de acesso.
// v4.0 (12/09/2026): DISPOSIÇÃO CONFIGURÁVEL (0141). Os cards saíram daqui para
//   components/home/hub-cards.tsx (a mesma régua serve o painel de /operacao) e
//   as três cópias da grade viraram <CardGrid>, que aceita grade↔lista e número
//   de colunas. O que cada card MOSTRA passa a ser preferência resolvida em
//   três camadas (padrão do app → org, com trava → usuário):
//   lib/config/ui-prefs.ts. Descrição nasce DESLIGADA nas duas famílias — o
//   card é botão de entrada, não texto de ajuda — e o nível de acesso virou
//   opcional e ganhou equivalente nos cards de Operação (areaAccessLabel).
//   Cada card ganhou alfinete de "fixar na barra lateral" (fora do menu ⋮, que
//   não existe para quem só lê).
// v3.0 (08/09/2026): cards de FORMULÁRIO (Workflow 0126) entram no hub ao
//   lado dos módulos. A key deles é dinâmica (form:<chave>), então o mapa
//   de ícones ganha um fallback POR ORIGEM — sem isso todo formulário
//   cairia no ícone genérico. Segue sem menu "⋮": criar/excluir é no
//   Workflow, o hub nunca destrói nada.
// v2.9 (08/09/2026): ícone do card `workflow` (0125) em OPERACAO_ICONS.
// Home = lista de dashboards (Fase 6A) e kanbans (dashboards.kind, 0062).
// v2.8 (05/08/2026): hub com DUAS ABAS internas por query param (?aba=,
//   default "paineis" — RSC puro, barra de abas = <Link>s): "Painéis" é todo
//   o conteúdo anterior (grids + Criar/Importar) e "Operação" traz os CARDS
//   DE OPERAÇÃO (lib/operacao/cards.ts — catálogo em código, sem menu ⋮/UI de
//   exclusão): Agenda e Tarefas (padrões; ex-itens do nav lateral) e módulos
//   org-específicos como Remuneração (checkSettingsArea via
//   allowedOperacaoCards). validateLastView migra o lastView legado "/agenda"
//   p/ /operacao/agenda na leitura.
// v2.5 (26/07/2026): a seção Kanbans lista TAMBÉM os widgets kanban dos
//   dashboards ativos (RLS de widgets = visibilidade do pai; sem linha espelho
//   em dashboards) — card "No dashboard X" abrindo a página cheia
//   /kanbans/w/[widgetId], que compartilha config/placements com o widget.
// v2.4 (23/07/2026): botão "Importar" ao lado do "Criar" — modo de criação de
//   dashboard via JSON gerado por IA (ImportDashboardSheet).
// v2.3 (22/07/2026): ciclo de vida (0087) — menu "⋮" nos cards e seções
//   recolhidas "Arquivados" e "Lixeira" (purga em 14 dias).
// v2.2 (17/07/2026): <RestoreLastView /> — ao REABRIR o app (sessão nova do
//   navegador), redireciona ao último board visitado (user_settings.lastView).
// v2.1 (16/07/2026): botão "Criar" (Dashboard | Kanban) no lugar do form fixo.
import { redirect } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

import { getSessionInfo } from "@/lib/auth/session";
import { getActiveOrg } from "@/lib/auth/org";
import { createClient } from "@/lib/supabase/server";
import { loadSources } from "@/lib/config/sources";
import { loadUserSettings } from "@/lib/config/user-settings";
import { RestoreLastView } from "@/components/layout/restore-last-view";
import type { FieldDefinition } from "@/lib/records/types";
import {
  mapWidgetKanbanRows,
  type WidgetKanbanHubRow,
} from "@/lib/kanban/hub";
import { CreateMenu } from "@/components/dashboards/create-menu";
import { ImportDashboardSheet } from "@/components/dashboards/import-dashboard-sheet";
import { loadOrgAiConfigPublic } from "@/lib/ai/config";
import {
  resolveUiPrefs,
  userSidebarPins,
  userUiPrefs,
} from "@/lib/config/ui-prefs";
import {
  BoardGrid,
  HubOwnerFilterChips,
  WidgetKanbanGrid,
  type DashboardRow,
} from "@/components/home/hub-cards";
import { EmptyState } from "@/components/ui/empty-state";
import { HubDisplayProvider } from "@/components/home/hub-display-context";
import { withinBoardsTrashTtl } from "@/lib/dashboards/trash";
import { HubLayoutControls } from "@/components/home/hub-layout-controls";

// A geração direta por IA (ImportDashboardSheet → generateDashboardWithAi) roda
// como server action DESTA rota; o laço de autocorreção pode levar alguns
// segundos. maxDuration amplia o teto da função serverless (clampado ao teto do
// plano da Vercel).
export const maxDuration = 300;

// Valida o lastView gravado (user_settings): só /dashboards/<uuid>,
// /kanbans/<uuid> (+ ?tab= opcional) ou /kanbans/w/<uuid> (página cheia de
// widget kanban), e o alvo precisa estar na lista visível (RLS) com o kind da
// rota — board/widget excluído/sem acesso não redireciona, e nenhum outro
// valor vira alvo de router.replace (sem open redirect).
// Receber só linhas ABRÍVEIS (ativas + arquivadas): board na Lixeira não abre.
function validateLastView(
  view: string | null,
  rows: DashboardRow[],
  widgetKanbanIds: Set<string>
): string | null {
  if (!view) return null;
  // Agenda do Workspace: rota fixa, sem id — literal exato (sem open
  // redirect). O valor legado "/agenda" (pré-Operação) migra na leitura.
  if (view === "/agenda" || view === "/operacao/agenda")
    return "/operacao/agenda";
  const w = /^\/kanbans\/w\/([0-9a-f-]{36})$/.exec(view);
  if (w) return widgetKanbanIds.has(w[1]) ? view : null;
  const m = /^\/(dashboards|kanbans)\/([0-9a-f-]{36})(?:\?tab=[\w%-]+)?$/.exec(
    view
  );
  if (!m) return null;
  const row = rows.find((r) => r.id === m[2]);
  if (!row || (row.kind === "kanban") !== (m[1] === "kanbans")) return null;
  return view;
}

// Acima desta quantidade de painéis o Workspace abre em Lista quando ninguém
// escolheu o formato (H1, auditoria 28/11/2026).
const HUB_LIST_DEFAULT_THRESHOLD = 12;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // v4.3 (10/10/2026): a aba "Operação" do hub virou item da barra lateral
  // (/operacao, que já renderiza os mesmos cards). O endereço antigo segue
  // valendo por redirecionamento — favoritos e links colados não quebram.
  const sp = await searchParams;
  if (sp.aba === "operacao") redirect("/operacao");
  const session = await getSessionInfo();
  const canCreate = session?.permissions.includes("create_dashboards") ?? false;
  const isAdmin = session?.roles.includes("admin") ?? false;
  // Org ativa (multi-org): a RLS já escopa às orgs do usuário; o .eq resolve a
  // visão de quem pertence a 2+ orgs (Owner). null pré-migração = sem filtro.
  const org = await getActiveOrg();
  const orgId = org?.id ?? null;

  const supabase = await createClient();
  let boardsQuery = supabase
    .from("dashboards")
    .select(
      "id, name, description, owner_user_id, visible_to_roles, kind, status, trashed_at, settings, created_at, updated_at, widgets(updated_at)"
    )
    .order("created_at", { ascending: false });
  if (orgId) boardsQuery = boardsQuery.eq("organization_id", orgId);
  const { data } = await boardsQuery;
  // Inclui edições anteriores à 0144; o trigger cobre também exclusões futuras.
  // v4.3 (10/10/2026): o mesmo join vira a CONTAGEM de widgets da lista densa.
  const rows = (data ?? []).map(({ widgets, ...row }) => ({
    ...row,
    widget_count: (widgets ?? []).length,
    updated_at: (widgets ?? []).reduce((latest, widget) =>
      Date.parse(widget.updated_at) > Date.parse(latest) ? widget.updated_at : latest,
    row.updated_at),
  })) as DashboardRow[];
  // v4.3 (10/10/2026): DONO na lista densa — o nome do responsável vinculado
  // ao usuário (RLS da org), UMA consulta. Nada de auth.admin.listUsers (service
  // role) no hub: sem responsável vinculado, a coluna fica vazia ("Você" para
  // os próprios).
  const ownerIds = [
    ...new Set(rows.map((r) => r.owner_user_id).filter((v): v is string => Boolean(v))),
  ];
  if (ownerIds.length > 0) {
    let ownersQuery = supabase
      .from("responsibles")
      .select("user_id, display_name, canonical_id")
      .in("user_id", ownerIds);
    if (orgId) ownersQuery = ownersQuery.eq("organization_id", orgId);
    const { data: owners } = await ownersQuery;
    const nameByUser = new Map<string, string>();
    // Principal (canonical_id nulo) vence apelido do mesmo usuário.
    for (const o of (owners ?? []) as {
      user_id: string;
      display_name: string | null;
      canonical_id: string | null;
    }[]) {
      if (!o.display_name) continue;
      if (!nameByUser.has(o.user_id) || o.canonical_id === null) {
        nameByUser.set(o.user_id, o.display_name);
      }
    }
    for (const row of rows) {
      row.owner_name = row.owner_user_id
        ? (nameByUser.get(row.owner_user_id) ?? null)
        : null;
    }
  }
  // Só metadados (arquivos privados são buscados depois, fora do RSC).
  const { data: savedPreviews } = session && rows.length ? await supabase.from("dashboard_preview_images")
    .select("dashboard_id, version, width, height, access_version").in("dashboard_id", rows.map(r => r.id)) : { data: null };
  const previewById = new Map((savedPreviews ?? []).map(p => [p.dashboard_id, p]));
  for (const row of rows) row.preview = previewById.get(row.id);
  const { data: visits } = session ? await supabase.from("workspace_visits")
    .select("path, last_opened_at").eq("user_id", session.user.id) : { data: null };
  const openedAt = new Map((visits ?? []).map((visit) => [visit.path, visit.last_opened_at as string]));
  for (const row of rows) {
    row.last_opened_at = openedAt.get(`/${row.kind === "kanban" ? "kanbans" : "dashboards"}/${row.id}`) ?? null;
  }

  // Widgets kanban dos dashboards ativos: entram na seção Kanbans como acesso
  // à página cheia (/kanbans/w/[widgetId]) do MESMO kanban do widget. A RLS de
  // widgets (auth_board_visible do pai, 0088) já recorta a visibilidade; o .eq
  // de org espelha a query de dashboards acima.
  let widgetKanbanQuery = supabase
    .from("widgets")
    .select(
      "id, title, dashboard_id, settings, created_at, updated_at, dashboards!inner(id, name, kind, status, organization_id)"
    )
    .eq("visual_type", "kanban")
    .eq("dashboards.kind", "dashboard")
    .eq("dashboards.status", "active");
  if (orgId) {
    widgetKanbanQuery = widgetKanbanQuery.eq(
      "dashboards.organization_id",
      orgId
    );
  }
  const { data: widgetKanbanRows } = await widgetKanbanQuery;
  const widgetKanbans = mapWidgetKanbanRows(
    (widgetKanbanRows ?? []) as unknown as WidgetKanbanHubRow[]
  ).map((item) => {
    const source = widgetKanbanRows?.find((row) => row.id === item.widgetId);
    return { ...item, created_at: source?.created_at, updated_at: source?.updated_at,
      last_opened_at: openedAt.get(item.href) ?? null };
  });
  const canManageRow = (r: DashboardRow) =>
    isAdmin || r.owner_user_id === session?.user.id;

  const active = rows.filter((r) => r.status === "active");
  const dashboards = active.filter((r) => r.kind !== "kanban");
  const kanbans = active.filter((r) => r.kind === "kanban");
  const archived = rows.filter((r) => r.status === "archived");
  // Lixeira: só de quem pode geri-la (dono/admin), e nunca itens vencidos —
  // mesmo antes de o cron de purga (pg-cron-purge-trash.sql) removê-los.
  const trashed = rows.filter(
    (r) =>
      r.status === "trashed" && canManageRow(r) && withinBoardsTrashTtl(r.trashed_at)
  );

  // Última view p/ restaurar na REABERTURA do app (RestoreLastView). Leitura
  // de custo zero: o layout já chamou loadUserSettings (React cache()).
  const settings = session ? await loadUserSettings(session.user.id) : {};
  const storedView =
    typeof settings.lastView === "string" ? settings.lastView : null;
  const restoreTarget = validateLastView(
    storedView,
    rows.filter((r) => r.status !== "trashed"),
    new Set(widgetKanbans.map((w) => w.widgetId))
  );

  // Preferências de INTERFACE (0141): padrão do app → org (com trava) → usuário.
  const prefs = resolveUiPrefs(userUiPrefs(settings), org?.uiPrefs);
  // H1 (auditoria 28/11/2026): com muitos painéis a grade de prévias é lenta e
  // pouco informativa — se NINGUÉM escolheu o formato (nem o usuário, nem a org),
  // abre em Lista. Escolha explícita sempre vence.
  const layoutChosen =
    userUiPrefs(settings).hubLayout !== undefined ||
    org?.uiPrefs?.values?.hubLayout !== undefined;
  const hubInitialLayout =
    !layoutChosen && dashboards.length > HUB_LIST_DEFAULT_THRESHOLD
      ? "list"
      : prefs.values.hubLayout;
  const lockedKeys = [...prefs.locked];
  const pins = userSidebarPins(settings);


  // Insumos do diálogo "Criar kanban" (fontes + campos p/ o agrupamento).
  // Boards elegíveis aos modos "Criar a partir de"/"Editar" da IA: dashboards
  // ativos que o usuário pode gerir (owner/admin — espelha o motor de apply e
  // a RLS de escrita). O flag de preset de fábrica alimenta o aviso do picker.
  const aiBoards = dashboards
    .filter((r) => canManageRow(r))
    .map((r) => {
      const presetKey = r.settings?.preset?.key;
      return {
        id: r.id,
        name: r.name,
        factoryPreset: Boolean(presetKey && !presetKey.startsWith("import:")),
      };
    });

  let sources: Awaited<ReturnType<typeof loadSources>> = [];
  let fields: FieldDefinition[] = [];
  let aiConfig: Awaited<ReturnType<typeof loadOrgAiConfigPublic>> = null;
  // Insumos dos botões Criar/Importar.
  if (canCreate) {
    sources = await loadSources(supabase, orgId);
    aiConfig = await loadOrgAiConfigPublic(orgId);
    // Campos p/ o seletor de colunas do kanban: NÃO filtramos por show_in_builder
    // (esse gate é dos construtores BI). Definir as colunas do quadro é escolha de
    // exibição — inclusive campos LOCAIS criados só para servir de "fase" (nunca
    // vêm da Sync). O filtro por tipo/fonte é feito no create-menu.
    const { data: fieldsData } = await supabase
      .from("field_definitions")
      .select("id, field_key, label, data_type, options, applies_to")
      .order("sort_order", { ascending: true });
    fields = (fieldsData ?? []) as FieldDefinition[];
  }

  const cardGrid = (list: DashboardRow[]) => (
    <BoardGrid rows={list} canCreate={canCreate} isAdmin={isAdmin} userId={session?.user.id}
      pins={pins.filter((pin) => pin.kind === "dashboard" || pin.kind === "kanban").map((pin) => pin.id)} />
  );

  return (
    <div className="flex flex-col gap-6">
      <RestoreLastView target={restoreTarget} hadStored={storedView !== null} />
      {/* sem pr-8 desde 10/10/2026: o sino mora na barra de local. */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Painéis</h1>
          <p className="text-muted-foreground text-sm">
            Dashboards e kanbans sobre os seus registros.
          </p>
        </div>
        {canCreate ? (
          <div className="flex items-center gap-2">
            <ImportDashboardSheet
              sources={sources}
              ai={aiConfig}
              boards={aiBoards}
            />
            <CreateMenu sources={sources} fields={fields} />
          </div>
        ) : null}
      </div>

        <HubDisplayProvider
          keys={{
            layout: "hubLayout",
            sort: "hubSort",
            columns: "hubColumns",
            cardHeight: "hubCardHeight",
            showDescription: "hubShowDescription",
            showAccess: "hubShowAccess",
          }}
          initial={{
            layout: hubInitialLayout,
            sort: prefs.values.hubSort,
            columns: prefs.values.hubColumns,
            cardHeight: prefs.values.hubCardHeight,
            showDescription: prefs.values.hubShowDescription,
            showAccess: prefs.values.hubShowAccess,
          }}
          locked={lockedKeys}
        >
          <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <HubOwnerFilterChips />
            <span aria-hidden className="bg-border mx-1 hidden h-5 w-px sm:block" />
            <HubLayoutControls isAdmin={isAdmin} />
          </div>

          {dashboards.length === 0 ? (
            // v4.3 (10/10/2026): estado vazio que diz o que fazer.
            <EmptyState
              icon={LayoutDashboard}
              title="Nenhum painel ainda"
              actions={
                canCreate ? (
                  <>
                    <ImportDashboardSheet
                      sources={sources}
                      ai={aiConfig}
                      boards={aiBoards}
                    />
                    <CreateMenu sources={sources} fields={fields} />
                  </>
                ) : null
              }
            >
              Painéis reúnem gráficos, tabelas e metas sobre os registros da
              sua base.
              {canCreate
                ? " Comece do zero ou importe um modelo pronto."
                : " Quando alguém compartilhar um com você, ele aparece aqui."}
            </EmptyState>
          ) : (
            cardGrid(dashboards)
          )}

          {kanbans.length > 0 || widgetKanbans.length > 0 ? (
            <>
              <div>
                <h2 className="text-lg font-semibold">Kanbans</h2>
                <p className="text-muted-foreground text-sm">
                  Quadros de cards para gerir projetos e funis — mover um card
                  altera o valor do campo no registro.
                </p>
              </div>
              {kanbans.length > 0 ? cardGrid(kanbans) : null}
              {widgetKanbans.length > 0 ? (
                <WidgetKanbanGrid items={widgetKanbans}
                  pins={pins.filter((pin) => pin.kind === "widget-kanban").map((pin) => pin.id)} />
              ) : null}
            </>
          ) : null}

          {/* Seções recolhidas do ciclo de vida (0087): arquivados seguem abrindo;
          a Lixeira não abre e é purgada em 14 dias. <details> = RSC puro. */}
          {archived.length > 0 ? (
            <details className="group">
              <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm font-medium select-none">
                Arquivados ({archived.length})
              </summary>
              <p className="text-muted-foreground mt-1 mb-3 text-sm">
                Fora da tela principal, mas ainda podem ser abertos.
              </p>
              {cardGrid(archived)}
            </details>
          ) : null}

          {trashed.length > 0 ? (
            <details className="group">
              <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm font-medium select-none">
                Lixeira ({trashed.length})
              </summary>
              <p className="text-muted-foreground mt-1 mb-3 text-sm">
                Excluídos automaticamente após 14 dias. Itens aqui não podem ser
                abertos — restaure para voltar a usar.
              </p>
              {cardGrid(trashed)}
            </details>
          ) : null}
          </div>
        </HubDisplayProvider>
    </div>
  );
}
