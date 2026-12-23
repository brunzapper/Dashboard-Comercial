// @vitest-environment jsdom
// Versão: 1.3 | Data: 22/12/2026
// v1.3 (22/12/2026): o caminho dos registros está À VISTA — botão "Registros" em
// cada pessoa (com quantos fogem do padrão, inclusive os trazidos de outro mês),
// a frase que o explica e o ícone do Realizado sem depender do mouse em cima.
// Versão: 1.2 | Data: 16/08/2026
// v1.2 (16/08/2026): conferência por registro — o ícone da célula Realizado
// abre o painel de detalhe SEM disparar o override de duplo-clique (o gesto
// de edição da célula não pode ser sequestrado). Action de detalhe mockada
// (server-only).
// Versão: 1.1 | Data: 07/08/2026
// v1.1 (07/08/2026): blocos do save OTIMISTA em background (v1.7 da grade) —
// digitação sobrevive a um eco de props com save em voo (guard hasPending
// adota a key sem aplicar), erro reverte a linha ao estado pré-edição, e
// mudança de ESCOPO (mês) re-semeia mesmo com save em voo.
// Testes da grade de Lançamentos — MEMÓRIA DE CÁLCULO da comissão (v1.5): o
// popover da célula Comissão mostra a multiplicação por bloco (helper único
// commissionMemory) e o Valor de fator com peso 0 sem override vira "—".
// Cenário espelha o plano real "SDR Inbound FC": fator de reuniões peso 0 +
// bloco per_unit por realizado (44 reuniões × R$ 12,50 = R$ 550).
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { CompDetailFactor } from "@/lib/comp/detail";
import type { CompPlanConfig } from "@/lib/comp/model";
import { recordMovesFromRows, type RecordMove } from "@/lib/comp/record-routing";
import { saveEntryInputs } from "@/app/(app)/operacao/remuneracao/actions";

import { CompGrid } from "./comp-grid";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), replace: vi.fn(), push: vi.fn() }),
}));
vi.mock("@/app/(app)/operacao/remuneracao/detail-actions", () => ({
  loadCompFactorDetail: vi.fn(async () => ({
    ok: true as const,
    planName: "SDR Inbound FC",
    memberLabel: "Ana",
    apuracaoShifted: false,
    apurado: "2026-08",
    factors: [{ id: "reunioes", label: "Reuniões", adjusted: 0, tierOf: [] }],
    vigencia: null,
    commissions: [],
    impact: {},
    extras: [],
    detail: {
      factorId: "reunioes",
      label: "Reuniões",
      money: false,
      realized: 44,
      payoutFormula: null,
      commissions: [],
      listedForCompare: 44,
      manual: [],
      warnings: [],
      operands: [
        {
          label: "Contagem de registros",
          valueLabel: "Registros",
          aggNote: "Contagem de registros · 44 registros no recorte",
          rows: [],
          listedSum: null,
          total: 44,
          truncated: false,
          excludedCount: 0,
          countedTotal: 44,
          mergedFrom: [],
          sumParts: [],
          warnings: [],
        },
      ],
    } satisfies CompDetailFactor,
  })),
}));
vi.mock("@/app/(app)/operacao/remuneracao/actions", () => ({
  publishMonth: vi.fn(),
  recomputeMonth: vi.fn(),
  saveEntryInputs: vi.fn(async () => ({ ok: true })),
  saveTarget: vi.fn(async () => ({ ok: true })),
  saveRecordRoutes: vi.fn(async () => ({ ok: true })),
}));
vi.mock("@/lib/feedback/notify", () => ({
  notifyActionError: vi.fn(),
  // Pass-through com a MESMA semântica do real: rejeição resolve undefined.
  notifyOnError: vi.fn(async (p: Promise<unknown>) => {
    try {
      return await p;
    } catch {
      return undefined;
    }
  }),
}));

// Radix popper (floating-ui) exige ResizeObserver, que o jsdom não tem.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
beforeEach(() => {
  if (!("ResizeObserver" in globalThis)) {
    (globalThis as Record<string, unknown>).ResizeObserver = ResizeObserverStub;
  }
});

const config: CompPlanConfig = {
  v: 1,
  factors: [
    {
      id: "reunioes",
      label: "Reuniões",
      weightPct: 0,
      metricKey: "comp_reunioes",
      money: false,
      formula: { tokens: [{ kind: "field", ref: "agg:count:*" }] },
      sources: [],
    },
  ],
  commissions: [
    {
      id: "premio",
      label: "Prêmio por reunião",
      triggerFactorId: "reunioes",
      basisKind: "factor",
      basisFactorId: "reunioes",
      tierBy: "realized",
      kind: "per_unit",
      tiers: [
        { fromPct: 0, amount: 10 },
        { fromPct: 26, amount: 12.5 },
      ],
    },
  ],
};

const EXTRA = {
  blockId: "premio",
  recordId: "x",
  title: "Hotel Serra Azul",
  from: "2026-07",
  amount: 2,
  reason: "Confirmada em agosto",
};

function renderGrid(extras?: unknown[]) {
  return render(
    <CompGrid
      plan={{
        id: "p1",
        name: "Plano SDR",
        active: true,
        base_amount_default: null,
        config,
        updated_at: "2026-08-01T00:00:00Z",
      }}
      config={config}
      year={2026}
      month={8}
      entries={[
        {
          id: "e1",
          responsible_id: "r1",
          base_amount: null,
          inputs: {},
          computed: {
            v: 1,
            at: "2026-08-01T10:00:00Z",
            realized: { reunioes: 44 },
            ...(extras ? { extras } : {}),
          },
          total: 550,
          mirror_record_id: null,
          published_at: null,
          updated_at: "2026-08-01T10:00:00Z",
        },
      ]}
      responsibles={[{ id: "r1", label: "Paulo Vitor Santos" }]}
      targets={{}}
      operationMembersById={{}}
      targetRates={{}}
      recordMoves={[]}
    />
  );
}

// Intl pt-BR emite NBSP entre "R$" e o número — normalizar antes de comparar.
const bodyText = () => (document.body.textContent ?? "").replace(/ /g, " ");

describe("CompGrid — memória de cálculo", () => {
  it("linha de detalhe SEMPRE visível traz a conta sem abrir o popover", () => {
    renderGrid();
    // Sem nenhum clique: a memória está no corpo da tabela (linha de detalhe).
    expect(bodyText()).toContain("44 (Reuniões) × R$ 12,50 = R$ 550,00");
    expect(bodyText()).toContain("faixa a partir de 26 (Reuniões: 44)");
    expect(bodyText()).toContain(
      "realizado 44 (usado para definir a faixa da comissão)"
    );
  });

  it("colSpan da linha de detalhe == soma dos colSpans do thead (layout pinado)", () => {
    renderGrid();
    const table = document.querySelector("table");
    expect(table).not.toBeNull();
    const headCells = table!.querySelectorAll("thead tr:first-child th");
    const sum = [...headCells].reduce(
      (a, th) => a + ((th as HTMLTableCellElement).colSpan || 1),
      0
    );
    const detail = table!.querySelector("tbody td[colspan]");
    expect(detail).not.toBeNull();
    expect(Number(detail!.getAttribute("colspan"))).toBe(sum);
  });

  it("adicional: coluna própria ao lado do Bônus, com a conta e o motivo num clique", async () => {
    renderGrid([EXTRA]);
    const heads = screen.getAllByRole("columnheader").map((h) => h.textContent);
    expect(heads.indexOf("Bônus")).toBe(heads.indexOf("Adicional") + 1);
    // Comissão segue só com a conta padrão; o total soma os dois.
    expect(bodyText()).toContain("44 (Reuniões) × R$ 12,50 = R$ 550,00");
    expect(bodyText()).toContain("R$ 575,00");
    fireEvent.click(screen.getByTitle("Ver a conta e o motivo"));
    const titulo = await screen.findByText("Adicionais da comissão");
    const caixa = (titulo.parentElement?.textContent ?? "").replace(/\u00a0/g, " ");
    expect(caixa).toContain("Hotel Serra Azul");
    expect(caixa).toContain("2 × R$ 12,50 = R$ 25,00");
    expect(caixa).toContain("Veio de julho/2026");
    expect(caixa).toContain("Motivo: Confirmada em agosto");
    // E a linha de detalhe segue cobrindo a tabela inteira.
    const table = document.querySelector("table")!;
    const sum = [...table.querySelectorAll("thead tr:first-child th")].reduce(
      (a, th) => a + ((th as HTMLTableCellElement).colSpan || 1),
      0
    );
    expect(Number(table.querySelector("tbody td[colspan]")!.getAttribute("colspan"))).toBe(sum);
  });

  it("sem adicional no mês, a coluna não existe", () => {
    renderGrid();
    expect(screen.queryByRole("columnheader", { name: "Adicional" })).toBeNull();
  });

  it("popover da Comissão abre com a mesma memória", async () => {
    renderGrid();
    fireEvent.click(
      screen.getByRole("button", { name: "Memória de cálculo da comissão" })
    );
    await waitFor(() => {
      // Título exclusivo do popover (a linha de detalhe não o tem).
      expect(screen.getByText("Memória de cálculo")).toBeTruthy();
      expect(bodyText()).toContain("44 (Reuniões) × R$ 12,50 = R$ 550,00");
    });
  });

  it("indicador de peso 0 pago por comissão: sem Meta/Ating./Valor; mostra Remun. e Recebe", () => {
    renderGrid();
    const heads = screen.getAllByRole("columnheader").map((h) => h.textContent);
    expect(heads).toContain("Real.");
    expect(heads).toContain("Remun.");
    expect(heads).toContain("Recebe");
    expect(heads).not.toContain("Meta");
    expect(heads).not.toContain("Ating.");
    expect(heads).not.toContain("Valor");
    // O peso 0% não polui o cabeçalho do indicador.
    expect(heads.some((h) => h?.includes("(0%)"))).toBe(false);
  });

  it("ícone do Realizado abre a conferência SEM disparar o override", async () => {
    const { loadCompFactorDetail } = await import(
      "@/app/(app)/operacao/remuneracao/detail-actions"
    );
    renderGrid();
    const gatilho = screen.getByRole("button", {
      name: "Ver os registros que compõem este realizado",
    });
    fireEvent.click(gatilho);
    await waitFor(() =>
      expect(vi.mocked(loadCompFactorDetail)).toHaveBeenCalled()
    );
    // O clique no ícone NÃO entra no modo de edição da célula.
    expect(document.querySelector("input")).toBeNull();
  });

  it("duplo clique na célula Realizado segue abrindo o override manual", () => {
    renderGrid();
    const gatilho = screen.getByRole("button", {
      name: "Ver os registros que compõem este realizado",
    });
    // A célula é o ancestral <td> do ícone.
    fireEvent.doubleClick(gatilho.closest("td")!);
    expect(document.querySelector("input")).not.toBeNull();
  });
});

describe("CompGrid — caminho dos registros", () => {
  const A = "00000000-0000-4000-8000-00000000000a";
  const B = "00000000-0000-4000-8000-00000000000b";

  it("a frase ensina o caminho e o botão da pessoa abre a tela", async () => {
    const { loadCompFactorDetail } = await import(
      "@/app/(app)/operacao/remuneracao/detail-actions"
    );
    vi.mocked(loadCompFactorDetail).mockClear();
    renderGrid();
    expect(bodyText()).toContain("Todo registro conta por padrão.");
    expect(bodyText()).toContain("como adicional da comissão, clique em Registros");
    fireEvent.click(
      screen.getByRole("button", { name: "Registros de Paulo Vitor Santos" })
    );
    expect(
      await screen.findByText("Registros que contam — Paulo Vitor Santos")
    ).toBeInTheDocument();
    expect(vi.mocked(loadCompFactorDetail).mock.calls[0][0]).toMatchObject({
      planId: "p1",
      memberId: "r1",
      factorId: "reunioes",
      year: 2026,
      month: 8,
    });
  });

  it("diz quantos fogem do padrão: os desmarcados daqui e os trazidos de outro mês", () => {
    const props = gridProps();
    const move = {
      planId: "p1",
      memberId: "r1",
      factorId: "reunioes",
      recordId: B,
      from: "2026-07",
      to: "2026-08",
    };
    const comAjuste = {
      ...props,
      entries: [{ ...props.entries[0], inputs: { excluded: { reunioes: [A] } } }],
      recordMoves: [move, { ...move, memberId: "outra-pessoa", recordId: A }],
    };
    const { rerender } = render(<CompGrid {...comAjuste} />);
    const botao = () =>
      screen.getByRole("button", { name: /^Registros de Paulo Vitor Santos/ });
    expect(botao()).toHaveTextContent("2 ajustes");
    // Noutro mês, a escolha de julho→agosto não é ajuste nenhum.
    rerender(<CompGrid {...comAjuste} month={9} entries={[]} />);
    expect(botao()).toHaveTextContent(/^Registros$/);
  });

  it("conta também os mudados só na comissão, e avisa quando a leitura dela falhou", () => {
    const props = gridProps();
    const comBloco = {
      ...config,
      commissions: [
        {
          id: "c1",
          label: "Por reunião",
          triggerFactorId: "reunioes",
          basisKind: "factor" as const,
          basisFactorId: "reunioes",
          tierBy: "realized" as const,
          kind: "per_unit" as const,
          tiers: [{ fromPct: 0, amount: 10 }],
        },
      ],
    };
    render(
      <CompGrid
        {...props}
        config={comBloco}
        plan={{ ...props.plan, config: comBloco }}
        entries={[
          {
            ...props.entries[0],
            inputs: { commissionRoutes: { c1: { [A]: "none" } } },
            computed: {
              ...props.entries[0].computed,
              realized: { reunioes: 44, "com:c1:reunioes@reunioes": null },
              errors: { "com:c1": "Comissão Por reunião: não deu para ler os registros." },
            },
          },
        ]}
        recordMoves={recordMovesFromRows([
          {
            plan_id: "p1",
            responsible_id: "r1",
            period_year: 2026,
            period_month: 8,
            inputs: { commissionRoutes: { c1: { [A]: "none" } } },
          },
        ])}
      />
    );
    expect(
      screen.getByRole("button", { name: /^Registros de Paulo Vitor Santos/ })
    ).toHaveTextContent("1 ajuste");
    expect(
      screen.getByLabelText("Parte dos registros da comissão não pôde ser lida")
    ).toBeInTheDocument();
  });

  it("o ícone do Realizado não depende de passar o mouse", () => {
    renderGrid();
    const icone = screen.getByRole("button", {
      name: "Ver os registros que compõem este realizado",
    });
    expect(icone.className).not.toContain("opacity-0");
  });
});

// ---------- Save otimista em background (v1.7) ----------

// Props parametrizáveis: base default 1000 dá à célula Base um texto único
// ("R$ 1.000,00") p/ localizar; updatedAt/month simulam eco e troca de escopo.
function gridProps(overrides?: {
  updatedAt?: string;
  baseAmount?: number | null;
  month?: number;
}) {
  return {
    plan: {
      id: "p1",
      name: "Plano SDR",
      active: true,
      base_amount_default: 1000,
      config,
      updated_at: "2026-08-01T00:00:00Z",
    },
    config,
    year: 2026,
    month: overrides?.month ?? 8,
    entries: [
      {
        id: "e1",
        responsible_id: "r1",
        base_amount: overrides?.baseAmount ?? null,
        inputs: {},
        computed: {
          v: 1,
          at: "2026-08-01T10:00:00Z",
          realized: { reunioes: 44 },
        },
        total: 550,
        mirror_record_id: null,
        published_at: null,
        updated_at: overrides?.updatedAt ?? "2026-08-01T10:00:00Z",
      },
    ],
    responsibles: [{ id: "r1", label: "Paulo Vitor Santos" }],
    targets: {},
    operationMembersById: {},
    targetRates: {},
    recordMoves: [] as RecordMove[],
  };
}

// Edita a célula Base (duplo-clique → input → blur) para `value`.
function editBase(value: string) {
  const baseCell = screen.getByText(
    (t) => t.replace(/ /g, " ") === "R$ 1.000,00"
  );
  fireEvent.doubleClick(baseCell);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value } });
  fireEvent.blur(input);
}

describe("CompGrid — save otimista em background", () => {
  it("digitação com save em voo sobrevive ao eco de props (guard hasPending)", async () => {
    let resolveSave!: (v: Awaited<ReturnType<typeof saveEntryInputs>>) => void;
    vi.mocked(saveEntryInputs).mockImplementationOnce(
      () => new Promise((r) => (resolveSave = r))
    );
    const view = render(<CompGrid {...gridProps()} />);
    editBase("2000");
    // Otimista imediato, sem esperar o servidor.
    expect(bodyText()).toContain("R$ 2.000,00");
    // Eco stale aterrissa com o save EM VOO (updated_at novo, base ainda
    // null): a digitação não pode ser descartada.
    view.rerender(
      <CompGrid {...gridProps({ updatedAt: "2026-08-01T11:00:00Z" })} />
    );
    expect(bodyText()).toContain("R$ 2.000,00");
    // Drena: segue otimista até o refresh trazer o dado gravado.
    await act(async () => resolveSave({ ok: true }));
    expect(bodyText()).toContain("R$ 2.000,00");
  });

  it("erro no save reverte a linha ao estado pré-edição", async () => {
    vi.mocked(saveEntryInputs).mockResolvedValueOnce({
      ok: false,
      message: "RLS negou.",
    });
    render(<CompGrid {...gridProps()} />);
    editBase("2000");
    expect(bodyText()).toContain("R$ 2.000,00");
    await waitFor(() =>
      expect(bodyText()).not.toContain("R$ 2.000,00")
    );
    // Revert: volta ao default do plano (base da linha segue null).
    expect(bodyText()).toContain("R$ 1.000,00");
  });

  it("troca de MÊS re-semeia mesmo com save em voo (escopo vence o guard)", async () => {
    let resolveSave!: (v: Awaited<ReturnType<typeof saveEntryInputs>>) => void;
    vi.mocked(saveEntryInputs).mockImplementationOnce(
      () => new Promise((r) => (resolveSave = r))
    );
    const view = render(<CompGrid {...gridProps()} />);
    editBase("2000");
    expect(bodyText()).toContain("R$ 2.000,00");
    // Mês novo chega com o save em voo: otimista de AGOSTO não pode vazar
    // para setembro — re-semeia do servidor.
    view.rerender(<CompGrid {...gridProps({ month: 9 })} />);
    expect(bodyText()).not.toContain("R$ 2.000,00");
    expect(bodyText()).toContain("R$ 1.000,00");
    await act(async () => resolveSave({ ok: true }));
  });
});
