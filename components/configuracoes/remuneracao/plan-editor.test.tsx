// @vitest-environment jsdom
// Versão: 1.2 | Data: 28/09/2026
// v1.2: o save RE-EMITE memberCredit (critério de crédito por membro).
// Versão: 1.1 | Data: 17/08/2026
// v1.1: mesma regra do presetKey para `detailGrouping` (engrenagem dos blocos
// do detalhamento) — o editor não o edita, mas precisa RE-EMITI-LO no save.
// Versão: 1.0 | Data: 01/08/2026
// Testes do editor de planos — round-trip das CONDIÇÕES DO RECORTE
// (factor.filters, v1.5): o save RE-EMITE os filtros do config (antes o
// rebuild dos fatores os destruía em silêncio no primeiro save) e condição
// com valor vazio é erro amigável ANTES do servidor (savePlan nem dispara).
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";

import type { CompPlanConfig } from "@/lib/comp/model";

import { PlanEditor } from "./plan-editor";

const savePlan = vi.fn();
const duplicatePlan = vi.fn();
vi.mock("@/app/(app)/operacao/remuneracao/actions", () => ({
  savePlan: (...args: unknown[]) => savePlan(...args),
  duplicatePlan: (...args: unknown[]) => duplicatePlan(...args),
  deletePlan: vi.fn(),
}));
vi.mock("@/app/(app)/dashboards/formula-preview-actions", () => ({
  previewAggregateFormula: vi.fn(),
}));
vi.mock("@/app/(app)/dashboards/actions", () => ({
  listFilterOptionCandidates: vi.fn(async () => []),
}));
const notifyActionError = vi.fn();
vi.mock("@/lib/feedback/notify", () => ({
  notifyActionError: (...args: unknown[]) => notifyActionError(...args),
}));
// O FormulaEditor puxa a árvore inteira do editor de fórmulas — fora do foco
// destes testes (o contrato formula/preview tem cobertura própria).
vi.mock("@/components/formula/formula-editor", () => ({
  FormulaEditor: () => null,
}));

const FILTERS = [
  { field: "stage", op: "eq" as const, value: "Lead Qualificado" },
  { field: "custom:fonte", op: "in" as const, value: ["Inbound", "Outro"] },
];

function makeConfig(over: Partial<CompPlanConfig> = {}): CompPlanConfig {
  return {
    v: 1,
    factors: [
      {
        id: "f_r",
        label: "Reuniões",
        weightPct: 0,
        metricKey: "comp_reunioes",
        money: false,
        formula: { tokens: [{ kind: "field", ref: "agg:count:*" }] },
        sources: [],
        memberField: "custom:sdr_reuniao",
        filters: FILTERS.map((x) => ({ ...x })),
      },
    ],
    ...over,
  };
}

function renderEditor(
  config: CompPlanConfig,
  responsibles: { id: string; label: string }[] = []
) {
  return render(
    <PlanEditor
      plan={{
        id: "p1",
        name: "Plano SDR",
        active: true,
        base_amount_default: 1000,
        config,
        updated_at: "2026-08-01",
      }}
      config={config}
      metrics={[]}
      responsibles={responsibles}
      available={[]}
      allFields={[]}
      sources={[]}
      operations={[]}
      operationMembersById={{}}
      currencies={[]}
      onSaved={vi.fn()}
      onDeleted={vi.fn()}
    />
  );
}

beforeEach(() => {
  savePlan.mockReset();
  savePlan.mockResolvedValue({ ok: true, planId: "p1" });
  notifyActionError.mockReset();
});

describe("PlanEditor — condições do recorte (factor.filters)", () => {
  it("save RE-EMITE os filtros do config (round-trip sem perda)", async () => {
    renderEditor(makeConfig());
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as {
      config: CompPlanConfig;
    };
    expect(payload.config.factors[0].filters).toEqual(FILTERS);
    // O resto do fator segue intacto (memberField incluso).
    expect(payload.config.factors[0].memberField).toBe("custom:sdr_reuniao");
    expect(notifyActionError).not.toHaveBeenCalled();
  });

  it("save RE-EMITE memberTeams (senão o crédito de equipe sumiria no 1º save)", async () => {
    // Mesma armadilha dos filtros e do detailGrouping: o editor remonta o
    // config inteiro no save, então tudo que não for re-emitido é destruído em
    // silêncio — aqui, um líder perderia a equipe e voltaria a realizar 0.
    const teams = { lider: ["liderado_a", "liderado_b"] };
    const cfg = makeConfig();
    cfg.factors[0].memberTeams = teams;
    renderEditor(cfg);
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    expect(payload.config.factors[0].memberTeams).toEqual(teams);
    expect(notifyActionError).not.toHaveBeenCalled();
  });

  it("save RE-EMITE memberCredit (senão o critério sumiria no 1º save)", async () => {
    const credit = { gestor: "all", lider: "own_and_unassigned" } as const;
    const cfg = makeConfig();
    cfg.factors[0].memberCredit = { ...credit };
    renderEditor(cfg);
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    expect(payload.config.factors[0].memberCredit).toEqual(credit);
  });

  it("critério por membro: 'Todo o recorte' esconde o picker de equipe", () => {
    const cfg = makeConfig({ memberIds: ["gestor", "lider"] });
    cfg.factors[0].memberCredit = { gestor: "all" };
    renderEditor(cfg, [
      { id: "gestor", label: "Gestor" },
      { id: "lider", label: "Líder" },
    ]);
    expect(screen.getByText("Crédito por membro")).toBeTruthy();
    expect(screen.getByText("Todo o recorte (sem critério)")).toBeTruthy();
    // Só o líder (critério padrão) mostra a equipe.
    expect(screen.getAllByText("Sem equipe")).toHaveLength(1);
  });

  it("equipe vazia não vira chave no config (vazio = sem equipe)", async () => {
    const cfg = makeConfig();
    cfg.factors[0].memberTeams = { lider: [] };
    renderEditor(cfg);
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    expect(payload.config.factors[0].memberTeams).toBeUndefined();
  });

  it("save RE-EMITE detailGrouping (senão a engrenagem sumiria no 1º save)", async () => {
    const grouping = { byFactor: { f_r: { into: "count:*", folded: ["sum:value"] } } };
    renderEditor(makeConfig({ detailGrouping: grouping }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    expect(payload.config.detailGrouping).toEqual(grouping);
  });

  it("condição com valor vazio é erro amigável e o savePlan nem dispara", async () => {
    const config = makeConfig();
    config.factors[0].filters = [{ field: "stage", op: "eq", value: "" }];
    renderEditor(config);
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() =>
      expect(notifyActionError).toHaveBeenCalledWith(
        "Salvar plano",
        'Condição sem valor no indicador "Reuniões".'
      )
    );
    expect(savePlan).not.toHaveBeenCalled();
  });

  it("as linhas de condição aparecem no card do fator", () => {
    renderEditor(makeConfig());
    expect(screen.getByText("Condições do recorte")).toBeInTheDocument();
    // Dois cards de filtro renderizados (aria-label do Combobox de campo).
    expect(screen.getAllByLabelText("Campo do filtro")).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: /Adicionar condição/ })
    ).toBeInTheDocument();
  });
});

describe("PlanEditor — validação amigável por fator no save", () => {
  // Fator novo (Adicionar fator): nome/peso/fórmula vazios morriam no parse
  // fail-closed do servidor com o genérico "Configuração do plano inválida.".
  it("nome, peso e fórmula vazios têm mensagem própria; savePlan nem dispara", async () => {
    renderEditor(makeConfig());
    fireEvent.click(screen.getByRole("button", { name: /Adicionar indicador/ }));
    const saveBtn = screen.getByRole("button", { name: "Salvar plano" });

    // Sem nome.
    fireEvent.click(saveBtn);
    await waitFor(() =>
      expect(notifyActionError).toHaveBeenCalledWith(
        "Salvar plano",
        "Dê um nome ao indicador 2."
      )
    );

    // Com nome, sem peso — a mensagem diz que 0 vale.
    fireEvent.change(screen.getAllByPlaceholderText("Ex.: Vendas")[1], {
      target: { value: "Valor gerado (SDR)" },
    });
    fireEvent.click(saveBtn);
    await waitFor(() =>
      expect(notifyActionError).toHaveBeenCalledWith(
        "Salvar plano",
        'Informe o peso do indicador "Valor gerado (SDR)" — 0 vale (indicador que só define a faixa da comissão).'
      )
    );

    // Com peso 0, sem fórmula (FormulaEditor mockado — tokens seguem []).
    fireEvent.change(screen.getAllByPlaceholderText("Ex.: 60")[1], {
      target: { value: "0" },
    });
    fireEvent.click(saveBtn);
    await waitFor(() =>
      expect(notifyActionError).toHaveBeenCalledWith(
        "Salvar plano",
        'Monte a fórmula do realizado do indicador "Valor gerado (SDR)".'
      )
    );
    expect(savePlan).not.toHaveBeenCalled();
  });
});

describe("PlanEditor — indicador derivado, duplicar indicador e plano", () => {
  const derivedConfig = (): CompPlanConfig => {
    const cfg = makeConfig();
    cfg.factors.push({
      id: "f_d",
      label: "Sem Outbound",
      weightPct: 0,
      metricKey: "comp_d",
      money: true,
      realizedFrom: "indicators",
      formula: { tokens: [{ kind: "field", ref: "comp:f:f_r:realizado" }] },
      sources: [],
    });
    return cfg;
  };

  it("save RE-EMITE realizedFrom e o derivado sai sem recorte próprio", async () => {
    renderEditor(derivedConfig());
    // O derivado não mostra condições nem campo de crédito: só o de registros.
    expect(screen.getAllByText("Condições do recorte")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    const d = payload.config.factors[1];
    expect(d.realizedFrom).toBe("indicators");
    expect(d.sources).toEqual([]);
    expect(d.filters).toBeUndefined();
    expect(payload.config.factors[0].realizedFrom).toBeUndefined();
  });

  it("Duplicar indicador cria cópia com id novo e métrica automática", async () => {
    renderEditor(makeConfig());
    fireEvent.click(screen.getByRole("button", { name: /Duplicar indicador 1/ }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar plano" }));
    await waitFor(() => expect(savePlan).toHaveBeenCalledTimes(1));
    const payload = savePlan.mock.calls[0][0] as { config: CompPlanConfig };
    expect(payload.config.factors).toHaveLength(2);
    const [orig, copy] = payload.config.factors;
    expect(copy.label).toBe("Reuniões (cópia)");
    expect(copy.id).not.toBe(orig.id);
    expect(copy.metricKey).toBe("__auto__");
    expect(copy.filters).toEqual(orig.filters);
  });

  it("Duplicar plano chama a action e abre a cópia", async () => {
    duplicatePlan.mockResolvedValue({ ok: true, planId: "p2" });
    const onSaved = vi.fn();
    const cfg = makeConfig();
    render(
      <PlanEditor
        plan={{
          id: "p1",
          name: "Plano SDR",
          active: true,
          base_amount_default: 1000,
          config: cfg,
          updated_at: "2026-08-01",
        }}
        config={cfg}
        metrics={[]}
        responsibles={[]}
        available={[]}
        allFields={[]}
        sources={[]}
        operations={[]}
        operationMembersById={{}}
        currencies={[]}
        onSaved={onSaved}
        onDeleted={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /Duplicar plano/ }));
    await waitFor(() => expect(onSaved).toHaveBeenCalledWith("p2"));
    expect(duplicatePlan).toHaveBeenCalledWith("p1");
  });
});

// Assistente (auditoria UX 28/11/2026): plano NOVO avança passo a passo e o
// passo só libera o seguinte resolvido; plano existente mostra tudo.
describe("PlanEditor — assistente de plano novo", () => {
  function renderNew() {
    return render(
      <PlanEditor
        plan={null}
        config={null}
        metrics={[]}
        responsibles={[]}
        available={[]}
        allFields={[]}
        sources={[]}
        operations={[]}
        operationMembersById={{}}
        currencies={[]}
        onSaved={vi.fn()}
        onDeleted={vi.fn()}
      />
    );
  }

  it("sem nome o passo 1 não deixa avançar e os seguintes ficam travados", () => {
    renderNew();
    const next = screen.getByRole("button", { name: /Próximo: Indicadores/ });
    expect(next).toHaveProperty("disabled", true);
    expect(screen.getByText(/Para seguir: Dê um nome ao plano/)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Comissões/ })).toHaveProperty(
      "disabled",
      true
    );
    // Só o passo atual aparece.
    expect(document.getElementById("comp-step-indicadores")?.className).toMatch(
      /\bhidden\b/
    );
  });

  it("com nome avança para Indicadores, que mostra a própria pendência", () => {
    renderNew();
    fireEvent.change(screen.getByLabelText("Nome do plano"), {
      target: { value: "Plano novo" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Próximo: Indicadores/ }));
    expect(document.getElementById("comp-step-plano")?.className).toMatch(
      /\bhidden\b/
    );
    expect(
      document.getElementById("comp-step-indicadores")?.className
    ).not.toMatch(/\bhidden\b/);
    expect(screen.getByRole("button", { name: /Voltar/ })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Criar plano" })).toBeNull();
  });

  it("plano existente mostra todas as seções, sem trava", () => {
    renderEditor(makeConfig());
    for (const id of [
      "comp-step-plano",
      "comp-step-indicadores",
      "comp-step-comissoes",
      "comp-step-total",
    ]) {
      expect(document.getElementById(id)?.className).not.toMatch(/\bhidden\b/);
    }
    expect(screen.queryByRole("button", { name: /Próximo:/ })).toBeNull();
  });
});
