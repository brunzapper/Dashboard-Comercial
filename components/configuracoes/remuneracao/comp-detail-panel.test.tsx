// @vitest-environment jsdom
// Versão: 2.2 | Data: 22/12/2026
// v2.2: ADICIONAL da comissão — a opção só aparece onde dá para usar, leva motivo
// e taxa no pedido, reabre preenchida para corrigir e nunca apaga o que não foi
// tocado.
// Versão: 2.1 | Data: 22/12/2026
// v2.1: "Marque onde isso vale" — comissões e indicadores que os registros
// escolhidos afetam. Pinos: o padrão mexe SÓ na comissão (a meta não muda sem
// alguém marcar), desfazer volta tudo, e cada registro leva só o que é dele.
// Versão: 2.0 | Data: 22/12/2026
// v2.0: tela "Registros que contam". O que está pinado é o que faz o caminho se
// explicar e não deixa ninguém errar em silêncio: a abertura diz o que conta por
// padrão (e de que mês são os registros); as três saídas ficam à vista; nada é
// gravado antes do Aplicar; plano com mais de um indicador PERGUNTA para quais
// vale; fechar com escolhas pendentes avisa; e o resultado diz, mês a mês, o que
// mudou e o que ainda falta.
// Versão: 1.0 | Data: 27/11/2026
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { flushSync } from "react-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type {
  CompDetailFactor,
  CompDetailImpact,
  CompDetailRecordRow,
  FactorDetailResult,
} from "@/lib/comp/detail";
import { saveRecordRoutes } from "@/app/(app)/operacao/remuneracao/actions";
import { loadCompFactorDetail } from "@/app/(app)/operacao/remuneracao/detail-actions";
import type { RouteTarget } from "@/lib/comp/record-routing";
import { notifyActionError } from "@/lib/feedback/notify";

import { parseExtraRate } from "./commission-extra";
import { CompDetailPanel } from "./comp-detail-panel";

const A = "00000000-0000-4000-8000-00000000000a";
const B = "00000000-0000-4000-8000-00000000000b";

const row = (
  id: string,
  title: string,
  over: Partial<CompDetailRecordRow> = {}
): CompDetailRecordRow => ({
  id,
  date: "01/11/2026",
  title,
  sourceLabel: "Negócios",
  responsibleLabel: "Ana",
  stage: "Ganho",
  value: 100,
  valueText: "R$ 100,00",
  contribution: 10,
  parts: [],
  excluded: false,
  movedTo: null,
  movedFrom: null,
  origin: null,
  commissions: [],
  ...over,
});

const detail = (
  rows: CompDetailRecordRow[],
  over: Partial<CompDetailFactor> = {}
): CompDetailFactor => ({
  factorId: "f_v",
  label: "Vendas",
  money: true,
  realized: 200,
  payoutFormula: null,
  commissions: [],
  listedForCompare: 200,
  manual: [],
  warnings: [],
  operands: [
    {
      label: "Soma de Valor",
      valueLabel: "Valor",
      aggNote: "Soma de Valor · 2 registros no recorte",
      rows,
      listedSum: 200,
      total: rows.length,
      truncated: false,
      excludedCount: 0,
      countedTotal: rows.length,
      mergedFrom: [],
      sumParts: [],
      warnings: [],
    },
  ],
  ...over,
});

type Loaded = Extract<FactorDetailResult, { ok: true }>;
/** Todo registro da lista participa de tudo que o plano tem, onde já conta. */
const impactOf = (l: Pick<Loaded, "detail" | "factors" | "commissions">) =>
  Object.fromEntries(
    l.detail.operands
      .flatMap((o) => o.rows)
      .map((r): [string, CompDetailImpact] => {
        const now: RouteTarget = r.excluded ? "none" : (r.movedTo ?? "here");
        return [
          r.id,
          {
            factors: Object.fromEntries(l.factors.map((f) => [f.id, now])),
            commissions: Object.fromEntries(
              l.commissions.map((c) => [
                c.id,
                r.commissions.find((x) => x.id === c.id)?.to ?? now,
              ])
            ),
            extras: Object.fromEntries(
              l.commissions.filter((c) => c.extra).map((c) => [c.id, null])
            ),
          },
        ];
      })
  );
const loaded = (over: Partial<Loaded> = {}): Loaded => {
  const base = {
    ok: true as const,
    planName: "Plano A",
    memberLabel: "Ana",
    apuracaoShifted: false,
    apurado: "2026-12",
    factors: [{ id: "f_v", label: "Vendas", adjusted: 0, tierOf: [] }],
    commissions: [],
    vigencia: null,
    extras: [],
    detail: detail([row(A, "Negócio A"), row(B, "Negócio B")]),
    ...over,
  };
  return { impact: impactOf(base), ...base };
};
const DOIS = [
  { id: "f_v", label: "Vendas", adjusted: 0, tierOf: ["Pela meta"] },
  { id: "f_o", label: "Outbound", adjusted: 2, tierOf: [] },
];
const COMISSOES = [
  { id: "c_t", label: "Pela meta" },
  { id: "c_o", label: "50% Outbound" },
];

vi.mock("@/app/(app)/operacao/remuneracao/detail-actions", () => ({
  loadCompFactorDetail: vi.fn(),
}));
vi.mock("@/app/(app)/operacao/remuneracao/actions", () => ({
  saveRecordRoutes: vi.fn(),
}));
vi.mock("@/lib/feedback/notify", () => ({ notifyActionError: vi.fn() }));

// Radix popper exige ResizeObserver, que o jsdom não tem.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const TARGET = {
  planId: "p1",
  memberId: "m1",
  memberLabel: "Ana",
  factorId: "f_v",
};

async function renderPanel(res: FactorDetailResult = loaded()) {
  vi.mocked(loadCompFactorDetail).mockResolvedValue(res);
  const onClose = vi.fn();
  render(<CompDetailPanel target={TARGET} year={2026} month={12} onClose={onClose} />);
  await waitFor(() =>
    expect(screen.queryByText("Carregando registros…")).not.toBeInTheDocument()
  );
  return { onClose };
}

const contaEm = (titulo: string) =>
  screen.getByRole("button", { name: new RegExp(`^Onde ${titulo} conta: `) });
const abrir = (titulo: string) => fireEvent.click(contaEm(titulo));
const escolher = (nome: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name: nome }));
const aplicar = () => screen.getByRole("button", { name: "Aplicar e recalcular" });
const caixa = (nome: string | RegExp) => screen.getByRole("checkbox", { name: nome });
const caixaUnica = () => screen.queryByRole("checkbox");
const pedido = () => vi.mocked(saveRecordRoutes).mock.calls.at(-1)?.[0].changes;

beforeEach(() => {
  if (!("ResizeObserver" in globalThis))
    (globalThis as Record<string, unknown>).ResizeObserver = ResizeObserverStub;
  vi.mocked(loadCompFactorDetail).mockReset();
  vi.mocked(notifyActionError).mockReset();
  vi.mocked(saveRecordRoutes).mockReset();
  vi.mocked(saveRecordRoutes).mockResolvedValue({
    ok: true,
    recalculated: ["2026-12"],
    pending: [],
    republish: [],
  });
});

describe("a tela se explica", () => {
  it("diz de quem é, que todos contam por padrão e onde mudar", async () => {
    await renderPanel();
    expect(screen.getByText("Registros que contam — Ana")).toBeInTheDocument();
    expect(screen.getByText(/remuneração de dezembro\/2026/)).toBeInTheDocument();
    expect(
      screen.getByText(/Todo registro de dezembro\/2026 conta por padrão.*mude em "Conta em"/)
    ).toBeInTheDocument();
    expect(contaEm("Negócio A")).toHaveTextContent("Dezembro/2026");
  });

  it("plano que apura o mês anterior: diz que dezembro paga os registros de novembro", async () => {
    await renderPanel(loaded({ apuracaoShifted: true, apurado: "2026-11" }));
    expect(
      screen.getByText(/A remuneração de dezembro\/2026 paga os registros de novembro\/2026/)
    ).toBeInTheDocument();
  });

  it("valor digitado à mão: avisa que mexer nos registros pode não mudar nada", async () => {
    await renderPanel(loaded({ detail: detail([row(A, "Negócio A")], { manual: ["Realizado"] }) }));
    expect(screen.getByText(/valor digitado à mão.*\(Realizado\)/)).toBeInTheDocument();
  });

  it("quem já foge do padrão está à vista: não conta, foi para outro mês, veio de outro", async () => {
    await renderPanel(
      loaded({
        detail: detail([
          row(A, "Fora", { excluded: true }),
          row(B, "Levado", { movedTo: "2027-01" }),
          row("c", "Trazido", { movedFrom: "2026-11" }),
        ]),
      })
    );
    expect(contaEm("Fora")).toHaveTextContent("Não conta");
    expect(contaEm("Levado")).toHaveTextContent("Janeiro/2027");
    expect(contaEm("Trazido")).toHaveTextContent("Dezembro/2026");
    expect(screen.getByText("Veio de novembro/2026")).toBeInTheDocument();
    expect(screen.getByText("1 registro conta em janeiro/2027, não neste mês.")).toBeInTheDocument();
    expect(screen.getByText(/1 registro veio de novembro\/2026/)).toBeInTheDocument();
    // Quem não conta não exibe quanto vale.
    const linha = contaEm("Levado").closest("tr") as HTMLElement;
    expect(within(linha).getAllByRole("cell").at(-1)).toHaveTextContent("—");
    // E o resumo separa os que contam dos listados.
    expect(screen.getByText("1 de 3")).toBeInTheDocument();
  });
});

describe("coluna Vale", () => {
  it("só aparece quando algum registro rende um valor neste indicador", async () => {
    await renderPanel();
    expect(screen.getByRole("columnheader", { name: "Vale" })).toBeInTheDocument();
  });
  it("indicador que só define a faixa não mostra uma coluna de traços", async () => {
    await renderPanel(
      loaded({ detail: detail([row(A, "Negócio A", { contribution: null })]) })
    );
    expect(screen.queryByRole("columnheader", { name: "Vale" })).toBeNull();
  });
});

describe("mudar onde um registro conta", () => {
  it("não contar é rascunho até aplicar; depois recarrega e diz o que mudou", async () => {
    await renderPanel();
    abrir("Negócio B");
    escolher(/^Não contar/);
    expect(contaEm("Negócio B")).toHaveTextContent("Não conta");
    expect(screen.getByText("1 registro não conta.")).toBeInTheDocument();
    expect(saveRecordRoutes).not.toHaveBeenCalled();
    // Um indicador só: nada a perguntar.
    expect(screen.queryByRole("checkbox")).toBeNull();

    vi.mocked(loadCompFactorDetail).mockResolvedValue(
      loaded({ detail: detail([row(A, "Negócio A"), row(B, "Negócio B", { excluded: true })]) })
    );
    fireEvent.click(aplicar());
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Dezembro/2026 foi recalculado.")
    );
    expect(saveRecordRoutes).toHaveBeenCalledWith({
      planId: "p1",
      responsibleId: "m1",
      year: 2026,
      month: 12,
      changes: [{ recordId: B, to: "none", factorIds: ["f_v"], commissionIds: [] }],
    });
    expect(loadCompFactorDetail).toHaveBeenCalledTimes(2);
    expect(contaEm("Negócio B")).toHaveTextContent("Não conta");
    expect(screen.queryByRole("button", { name: "Aplicar e recalcular" })).toBeNull();
  });

  it("contar em outro mês: a grade está no mesmo menu e o destino vai no pedido", async () => {
    vi.mocked(saveRecordRoutes).mockResolvedValue({
      ok: true,
      recalculated: ["2026-12"],
      pending: ["2027-01"],
      republish: ["2026-12"],
    });
    await renderPanel();
    abrir("Negócio A");
    expect(screen.getByText("Contar em outro mês")).toBeInTheDocument();
    escolher("Próximo ano");
    escolher("Janeiro/2027");
    expect(contaEm("Negócio A")).toHaveTextContent("Janeiro/2027");
    expect(screen.getByText("1 registro conta em janeiro/2027.")).toBeInTheDocument();
    fireEvent.click(aplicar());
    const status = await screen.findByRole("status");
    expect(vi.mocked(saveRecordRoutes).mock.calls[0][0].changes).toEqual([
      { recordId: A, to: "2027-01", factorIds: ["f_v"], commissionIds: [] },
    ]);
    expect(status).toHaveTextContent("Janeiro/2027 ainda não foi recalculado");
    expect(status).toHaveTextContent("Dezembro/2026 já estava publicado");
  });

  it("mais de um indicador e nenhuma comissão: pergunta antes de deixar aplicar", async () => {
    await renderPanel(loaded({ factors: DOIS }));
    abrir("Negócio A");
    escolher(/^Não contar/);
    expect(caixa("Vendas")).not.toBeChecked();
    expect(caixa("Outbound")).not.toBeChecked();
    expect(aplicar()).toBeDisabled();
    expect(
      screen.getByText("Marque pelo menos uma comissão ou um indicador para aplicar.")
    ).toBeInTheDocument();
    escolher("Marcar todos");
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "none", factorIds: ["f_v", "f_o"], commissionIds: [] },
    ]);

    // A próxima mudança pergunta de novo: nada vem marcado da anterior.
    abrir("Negócio B");
    escolher(/^Não contar/);
    expect(caixa("Vendas")).not.toBeChecked();
    fireEvent.click(caixa("Vendas"));
    expect(aplicar()).toBeEnabled();
    escolher("Descartar");
    abrir("Negócio B");
    escolher(/^Não contar/);
    expect(caixa("Vendas")).not.toBeChecked();
  });

  it("voltar à escolha original desfaz o rascunho; Descartar limpa tudo", async () => {
    await renderPanel();
    abrir("Negócio A");
    escolher(/^Não contar/);
    abrir("Negócio A");
    escolher(/^Contar em dezembro\/2026/);
    expect(screen.queryByRole("button", { name: "Descartar" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Mudar onde contam os 2 registros/ }));
    escolher(/^Não contar/);
    expect(screen.getByText("2 registros não contam.")).toBeInTheDocument();
    escolher("Descartar");
    expect(contaEm("Negócio A")).toHaveTextContent("Dezembro/2026");
    expect(contaEm("Negócio B")).toHaveTextContent("Dezembro/2026");
    expect(saveRecordRoutes).not.toHaveBeenCalled();
  });

  it("mês em que o plano não vale fica bloqueado, com o motivo escrito", async () => {
    await renderPanel(loaded({ vigencia: { from: "2026-11", to: "2026-12" } }));
    abrir("Negócio A");
    expect(screen.getByRole("button", { name: "Outubro/2026" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Novembro/2026" })).toBeEnabled();
    expect(screen.getByText(/Este plano vale/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Próximo mês" })).toBeDisabled();
  });

  it("trazido: dá para devolver ao mês de origem com um clique", async () => {
    await renderPanel(
      loaded({ detail: detail([row(A, "Trazido", { movedFrom: "2026-11" })]) })
    );
    abrir("Trazido");
    escolher(/^Devolver para novembro\/2026/);
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(vi.mocked(saveRecordRoutes).mock.calls[0][0].changes).toEqual([
      { recordId: A, to: "2026-11", factorIds: ["f_v"], commissionIds: [] },
    ]);
  });
});

describe("pagar como adicional da comissão", () => {
  const COM_EXTRA = [
    { id: "c_o", label: "50% Outbound", extra: { kind: "pct" as const, rate: 50 } },
    { id: "c_t", label: "Pela meta" },
  ];
  const plano = (over: Partial<Loaded> = {}) =>
    loaded({ factors: DOIS.slice(0, 1), commissions: COM_EXTRA.slice(0, 1), ...over });
  const motivo = () => screen.getByLabelText("Motivo (aparece ao lado do valor)");
  const taxa = () => screen.getByLabelText(/^Porcentagem em "50% Outbound"/);
  const separar = () => caixa(/^Pagar como adicional/);
  /** A já é adicional gravado, com motivo e taxa. */
  const gravado = (extra: { reason?: string; rate?: number } = { reason: "Atraso", rate: 12.5 }) => {
    const base = plano({
      detail: detail([
        row(A, "Negócio A", {
          commissions: [{ id: "c_o", label: "50% Outbound", to: "here", extra: true }],
        }),
        row(B, "Negócio B"),
      ]),
    });
    base.impact[A].extras = { c_o: extra };
    return base;
  };

  it("está no Conta em, com a consequência; leva motivo e taxa no pedido", async () => {
    await renderPanel(plano());
    abrir("Negócio A");
    escolher(/^Adicional da comissão em dezembro\/2026.*em linha própria perto do bônus/);
    expect(contaEm("Negócio A")).toHaveTextContent("Dezembro/2026, adicional");
    expect(
      screen.getByText("1 registro conta em dezembro/2026, como adicional da comissão.")
    ).toBeInTheDocument();
    expect(separar()).toBeChecked();
    expect(screen.getByText("Vazio usa a faixa do mês: 50%.")).toBeInTheDocument();
    expect(screen.getByText(/Só a comissão muda/)).toBeInTheDocument();
    fireEvent.change(motivo(), { target: { value: "Confirmada em dezembro" } });
    fireEvent.change(taxa(), { target: { value: "12,5%" } });
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      {
        recordId: A,
        to: "here",
        factorIds: [],
        commissionIds: ["c_o"],
        extra: { reason: "Confirmada em dezembro", rates: { c_o: 12.5 } },
      },
    ]);
  });

  it("vazio usa a faixa do mês; número torto trava o Aplicar com o motivo", async () => {
    await renderPanel(plano());
    abrir("Negócio A");
    escolher(/^Adicional da comissão/);
    fireEvent.change(taxa(), { target: { value: "doze" } });
    expect(aplicar()).toBeDisabled();
    expect(screen.getByText("Corrija o número do adicional para aplicar.")).toBeInTheDocument();
    fireEvent.change(taxa(), { target: { value: "" } });
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()?.[0].extra).toEqual({ reason: "", rates: {} });
  });

  it("de outro mês: a opção já oferece o mês em que a pessoa estava", async () => {
    await renderPanel(plano());
    escolher("Trazer registro de outro mês");
    await waitFor(() => expect(contaEm("Negócio A")).toHaveTextContent("Novembro/2026"));
    abrir("Negócio A");
    escolher(/^Adicional da comissão em dezembro\/2026/);
    expect(
      screen.getByText("Vazio usa a faixa que a pessoa atingir no mês em que ele for pago.")
    ).toBeInTheDocument();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      expect.objectContaining({ to: "2026-12", factorIds: [], commissionIds: ["c_o"] }),
    ]);
    expect(pedido()?.[0]).toHaveProperty("extra");
  });

  it("dá para separar depois de escolher o mês, pela caixa do rodapé", async () => {
    await renderPanel(plano());
    abrir("Negócio A");
    escolher("Próximo ano");
    escolher("Janeiro/2027");
    expect(separar()).not.toBeChecked();
    expect(screen.queryByLabelText("Motivo (aparece ao lado do valor)")).toBeNull();
    fireEvent.click(separar());
    expect(contaEm("Negócio A")).toHaveTextContent("Janeiro/2027, adicional");
    expect(motivo()).toBeInTheDocument();
  });

  it("já é adicional: a linha diz; escolher de novo reabre preenchido", async () => {
    await renderPanel(gravado());
    expect(screen.getByText("Comissão: adicional")).toBeInTheDocument();
    abrir("Negócio A");
    escolher(/^Adicional da comissão/);
    expect(motivo()).toHaveValue("Atraso");
    expect(taxa()).toHaveValue("12,5");
    fireEvent.change(motivo(), { target: { value: "Outro motivo" } });
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    // A taxa, que ninguém tocou, continua a gravada.
    expect(pedido()?.[0].extra).toEqual({ reason: "Outro motivo", rates: { c_o: 12.5 } });
  });

  it("voltar a contar junto com os outros é uma escolha normal", async () => {
    await renderPanel(gravado());
    abrir("Negócio A");
    escolher(/^Contar em dezembro\/2026/);
    expect(separar()).not.toBeChecked();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "here", factorIds: [], commissionIds: ["c_o"] },
    ]);
  });

  it("vários com motivos diferentes: campo intocado mantém o de cada um", async () => {
    const base = gravado();
    base.impact[B].extras = { c_o: { reason: "Outra coisa" } };
    await renderPanel(base);
    fireEvent.click(screen.getByRole("button", { name: /Mudar onde contam os 2 registros/ }));
    escolher(/^Adicional da comissão/);
    expect(motivo()).toHaveValue("");
    expect(motivo()).toHaveAttribute("placeholder", "Cada um tem o seu; escreva para trocar todos");
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()?.map((c) => c.extra)).toEqual([
      { reason: "Atraso", rates: { c_o: 12.5 } },
      { reason: "Outra coisa", rates: {} },
    ]);
  });

  it("comissão que não multiplica cada registro: sem opção, ou com aviso ao lado de outra", async () => {
    await renderPanel(plano({ commissions: COM_EXTRA.slice(1) }));
    abrir("Negócio A");
    expect(screen.queryByRole("button", { name: /^Adicional da comissão/ })).toBeNull();
  });

  it("aviso de que a outra comissão marcada conta junto com os outros", async () => {
    await renderPanel(plano({ commissions: COM_EXTRA }));
    escolher("Trazer registro de outro mês");
    await waitFor(() => expect(contaEm("Negócio A")).toHaveTextContent("Novembro/2026"));
    abrir("Negócio A");
    escolher(/^Adicional da comissão/);
    expect(screen.getByText(/A comissão "Pela meta" não multiplica/)).toBeInTheDocument();
  });

  it("o resumo mostra os adicionais do mês com a conta e o motivo", async () => {
    await renderPanel(
      plano({
        extras: [
          {
            blockId: "c_o",
            blockLabel: "50% Outbound",
            recordId: "z",
            title: "Hotel Serra Azul",
            from: "2026-11",
            amount: 1000,
            amountMoney: true,
            kind: "pct",
            appliedRate: 50,
            reason: "Atraso",
            value: 500,
          },
        ],
      })
    );
    expect(screen.getByText("Pagos à parte neste mês (adicional)")).toBeInTheDocument();
    expect(screen.getByText(/50% × R\$\s1\.000,00 = R\$\s500,00/)).toBeInTheDocument();
    expect(screen.getByText("Motivo: Atraso")).toBeInTheDocument();
  });
});

describe("taxa digitada", () => {
  it("ponto é decimal na porcentagem e milhar no valor em reais", () => {
    expect(parseExtraRate("12.5", "pct")).toBe(12.5);
    expect(parseExtraRate("12,5 %", "pct")).toBe(12.5);
    expect(parseExtraRate("R$ 1.500", "per_unit")).toBe(1500);
    expect(parseExtraRate("1.500,50", "per_unit")).toBe(1500.5);
    expect(parseExtraRate(" ", "pct")).toBeNull();
    expect(parseExtraRate("-1", "pct")).toBeUndefined();
    expect(parseExtraRate("abc", "pct")).toBeUndefined();
  });
});

describe("marcar onde a escolha vale", () => {
  const plano = (over: Partial<Loaded> = {}) =>
    loaded({ factors: DOIS, commissions: COMISSOES, ...over });

  it("o padrão muda só a comissão, e a tela diz que a meta fica como está", async () => {
    await renderPanel(plano());
    abrir("Negócio A");
    escolher(/^Não contar/);
    expect(caixa("Pela meta")).toBeChecked();
    expect(caixa("50% Outbound")).toBeChecked();
    expect(caixa("Vendas")).not.toBeChecked();
    expect(caixa("Outbound")).not.toBeChecked();
    expect(
      screen.getByText(/Só a comissão muda\. Os indicadores, a meta e o atingimento/)
    ).toBeInTheDocument();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "none", factorIds: [], commissionIds: ["c_t", "c_o"] },
    ]);
  });

  it("marcar um indicador avisa que a faixa muda junto; desmarcar comissão, que ela fica", async () => {
    await renderPanel(plano());
    abrir("Negócio A");
    escolher(/^Não contar/);
    fireEvent.click(caixa("Vendas"));
    fireEvent.click(caixa("50% Outbound"));
    expect(screen.queryByText(/Só a comissão muda/)).toBeNull();
    expect(
      screen.getByText('A comissão "50% Outbound" continua contando os mesmos registros de hoje.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('O atingimento de Vendas define a faixa de "Pela meta": a taxa pode mudar junto.')
    ).toBeInTheDocument();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "none", factorIds: ["f_v"], commissionIds: ["c_t"] },
    ]);
  });

  it("só aparece o que os registros afetam, e cada um leva só o que é dele", async () => {
    // A é Outbound; B não é.
    const base = plano();
    await renderPanel({
      ...base,
      impact: {
        [A]: { factors: { f_v: "here", f_o: "here" }, commissions: { c_o: "here" }, extras: {} },
        [B]: { factors: { f_v: "here" }, commissions: { c_t: "here" }, extras: {} },
      },
    });
    abrir("Negócio B");
    escolher(/^Não contar/);
    expect(screen.queryByRole("checkbox", { name: /Outbound/ })).toBeNull();
    abrir("Negócio A");
    escolher(/^Não contar/);
    // Agora aparecem, dizendo que valem para um dos dois.
    fireEvent.click(caixa(/^Outbound \(1 de 2 registros\)/));
    expect(caixa(/^50% Outbound \(1 de 2 registros\)/)).toBeChecked();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: B, to: "none", factorIds: [], commissionIds: ["c_t"] },
      { recordId: A, to: "none", factorIds: ["f_o"], commissionIds: ["c_o"] },
    ]);
  });

  it("voltar a contar no mês dele marca tudo: desfazer é desfazer em todo lugar", async () => {
    await renderPanel(
      plano({ detail: detail([row(A, "Fora", { excluded: true }), row(B, "Negócio B")]) })
    );
    abrir("Fora");
    escolher(/^Contar em dezembro\/2026/);
    for (const c of screen.getAllByRole("checkbox")) expect(c).toBeChecked();
  });

  it("a linha diz quando só a comissão conta diferente, e dá para desfazer dali", async () => {
    await renderPanel(
      plano({
        commissions: COMISSOES.slice(0, 1),
        detail: detail([
          row(A, "Negócio A", {
            contribution: null,
            commissions: [{ id: "c_t", label: "Pela meta", to: "2027-01" }],
          }),
          row(B, "Negócio B"),
        ]),
      })
    );
    // Segue contando em dezembro para o indicador.
    expect(contaEm("Negócio A")).toHaveTextContent("Dezembro/2026");
    expect(screen.getByText("Comissão: janeiro/2027")).toBeInTheDocument();
    expect(
      screen.getByText(
        'A comissão "Pela meta" conta diferente deste indicador: 1 registro conta em janeiro/2027.'
      )
    ).toBeInTheDocument();
    // "Contar em dezembro" já é o que o indicador diz, mas muda a comissão.
    abrir("Negócio A");
    escolher(/^Contar em dezembro\/2026/);
    expect(caixaUnica()).toBeNull();
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "here", factorIds: [], commissionIds: ["c_t"] },
    ]);
  });

  it("trazido só pela comissão: aparece no mês, com a origem, e volta com um clique", async () => {
    await renderPanel(
      plano({
        commissions: COMISSOES.slice(0, 1),
        detail: detail([
          row(A, "De novembro", {
            origin: "2026-11",
            movedTo: "2026-11",
            commissions: [{ id: "c_t", label: "Pela meta", to: "here" }],
          }),
          row(B, "Negócio B"),
        ]),
      })
    );
    expect(screen.getByText("De novembro/2026, só para a comissão")).toBeInTheDocument();
    expect(screen.getByText("Comissão: neste mês")).toBeInTheDocument();
    // Ele nunca foi de dezembro para o indicador: não é "levado para novembro".
    expect(screen.queryByText(/conta em novembro\/2026, não neste mês/)).toBeNull();
    // Paga neste mês: o quanto vale continua à vista.
    const linha = contaEm("De novembro").closest("tr") as HTMLElement;
    expect(within(linha).getAllByRole("cell").at(-1)).toHaveTextContent("R$");
    abrir("De novembro");
    escolher(/^Devolver para novembro\/2026/);
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    expect(pedido()).toEqual([
      { recordId: A, to: "2026-11", factorIds: [], commissionIds: ["c_t"] },
    ]);
  });

  it("ajuste que está em outro indicador: diz em qual procurar", async () => {
    await renderPanel(plano());
    expect(
      screen.getByText(/Os registros ajustados deste mês estão em Outbound/)
    ).toBeInTheDocument();
    escolher(/^Outbound/);
    await waitFor(() =>
      expect(screen.queryByText(/Os registros ajustados deste mês estão em/)).toBeNull()
    );
    await screen.findByText("Negócio A");
  });

  it("consulta que falhou depois de aplicar é dita com o que fazer", async () => {
    vi.mocked(saveRecordRoutes).mockResolvedValue({
      ok: true,
      recalculated: ["2026-12"],
      pending: [],
      republish: [],
      failed: ["2026-12"],
    });
    await renderPanel(plano());
    abrir("Negócio A");
    escolher(/^Não contar/);
    fireEvent.click(aplicar());
    expect(await screen.findByRole("status")).toHaveTextContent(
      /parte dos registros não pôde ser lida.*Clique em Recalcular/
    );
  });
});

describe("trazer registro de outro mês", () => {
  it("abre o mês anterior já oferecendo o mês em que a pessoa estava", async () => {
    await renderPanel();
    vi.mocked(loadCompFactorDetail).mockResolvedValue(
      loaded({ apurado: "2026-11", detail: detail([row(B, "De novembro")]) })
    );
    escolher("Trazer registro de outro mês");
    await screen.findByText("De novembro");
    expect(vi.mocked(loadCompFactorDetail).mock.calls.at(-1)?.[0]).toMatchObject({
      factorId: "f_v",
      year: 2026,
      month: 11,
    });
    expect(screen.getByText(/Você está em novembro\/2026/)).toBeInTheDocument();
    abrir("De novembro");
    escolher(/^Contar em dezembro\/2026/);
    fireEvent.click(aplicar());
    await screen.findByRole("status");
    // A escolha é gravada no mês de ONDE o registro sai.
    expect(vi.mocked(saveRecordRoutes).mock.calls[0][0]).toMatchObject({
      year: 2026,
      month: 11,
      changes: [
        { recordId: B, to: "2026-12", factorIds: ["f_v"], commissionIds: [] },
      ],
    });
    escolher("Voltar para dezembro/2026");
    await waitFor(() =>
      expect(vi.mocked(loadCompFactorDetail).mock.calls.at(-1)?.[0]).toMatchObject({ month: 12 })
    );
    await screen.findByRole("button", { name: "Trazer registro de outro mês" });
  });
});

describe("não perder escolhas", () => {
  it("com escolhas pendentes, trocar de mês ou de indicador fica travado", async () => {
    await renderPanel(loaded({ factors: DOIS }));
    abrir("Negócio A");
    escolher(/^Não contar/);
    expect(screen.getByRole("button", { name: "Mês anterior" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Outbound/ })).toBeDisabled();
    escolher("Descartar");
    escolher(/^Outbound/);
    await waitFor(() =>
      expect(vi.mocked(loadCompFactorDetail).mock.calls.at(-1)?.[0]).toMatchObject({
        factorId: "f_o",
      })
    );
    await screen.findByText("Negócio A");
  });

  it("fechar com escolhas pendentes pergunta antes", async () => {
    const { onClose } = await renderPanel();
    abrir("Negócio A");
    escolher(/^Não contar/);
    escolher("Fechar");
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByText("Fechar sem aplicar?")).toBeInTheDocument();
    escolher("Fechar sem aplicar");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("'Voltar para a lista' fecha a pergunta e mantém as escolhas", async () => {
    // Com a pergunta fora da árvore do painel, o Radix lia o MESMO clique como
    // "fora do painel" e a reabria. Só aparece com o clique inteiro (pointerdown
    // + click) e com o React atualizando a tela entre um ouvinte e outro, como o
    // navegador faz e o jsdom não: é o que o flushSync no body reproduz.
    await renderPanel();
    abrir("Negócio A");
    escolher(/^Não contar/);
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    const back = await screen.findByRole("button", { name: "Voltar para a lista" });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    const paint = () => flushSync(() => {});
    document.body.addEventListener("click", paint);
    try {
      fireEvent(
        back,
        new MouseEvent("pointerdown", { bubbles: true, cancelable: true, button: 0 })
      );
      fireEvent.click(back);
    } finally {
      document.body.removeEventListener("click", paint);
    }
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(contaEm("Negócio A")).toHaveTextContent("Não conta");
    expect(screen.getByRole("button", { name: "Descartar" })).toBeInTheDocument();
  });

  it("sem nada pendente fecha direto", async () => {
    const { onClose } = await renderPanel();
    escolher("Fechar");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("erro antes de gravar mantém as escolhas; erro depois de gravar recarrega", async () => {
    await renderPanel();
    abrir("Negócio A");
    escolher(/^Não contar/);
    vi.mocked(saveRecordRoutes).mockResolvedValueOnce({
      ok: false,
      saved: false,
      message: "Não deu para gravar: x",
    });
    fireEvent.click(aplicar());
    await waitFor(() =>
      expect(notifyActionError).toHaveBeenCalledWith("Aplicar registros", "Não deu para gravar: x")
    );
    await waitFor(() => expect(aplicar()).toBeEnabled());
    expect(screen.getByText("1 registro não conta.")).toBeInTheDocument();
    expect(loadCompFactorDetail).toHaveBeenCalledTimes(1);

    vi.mocked(saveRecordRoutes).mockResolvedValueOnce({
      ok: false,
      saved: true,
      message: "gravou, não recalculou",
    });
    fireEvent.click(aplicar());
    await waitFor(() => expect(loadCompFactorDetail).toHaveBeenCalledTimes(2));
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Aplicar e recalcular" })).toBeNull()
    );
    // Deu errado: nenhuma faixa verde dizendo que foi recalculado.
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("resposta de um mês que a pessoa já deixou não sobrescreve a tela", async () => {
    let soltar: (r: FactorDetailResult) => void = () => {};
    await renderPanel();
    vi.mocked(loadCompFactorDetail).mockImplementationOnce(
      () => new Promise((resolve) => (soltar = resolve))
    );
    escolher("Mês anterior");
    vi.mocked(loadCompFactorDetail).mockResolvedValueOnce(
      loaded({ detail: detail([row(B, "De outubro")]) })
    );
    escolher("Mês anterior");
    await screen.findByText("De outubro");
    await act(async () => soltar(loaded({ detail: detail([row(A, "Atrasado")]) })));
    expect(screen.queryByText("Atrasado")).toBeNull();
    expect(screen.getByText("De outubro")).toBeInTheDocument();
  });
});

describe("achar um registro numa lista longa", () => {
  const muitos = Array.from({ length: 12 }, (_, i) =>
    row(`00000000-0000-4000-8000-0000000000${10 + i}`, `Padaria São João ${i}`)
  );

  it("a busca ignora acento e caixa, e 'Mudar todos' pega só o que está filtrado", async () => {
    await renderPanel(
      loaded({ detail: detail([...muitos, row(A, "Açougue Boi Bom")]) })
    );
    fireEvent.change(screen.getByRole("searchbox", { name: "Buscar registro" }), {
      target: { value: "sao joao 1" },
    });
    expect(screen.queryByText("Açougue Boi Bom")).toBeNull();
    // "1", "10" e "11".
    fireEvent.click(screen.getByRole("button", { name: /Mudar onde contam os 3 registros/ }));
    escolher(/^Não contar/);
    expect(screen.getByText("3 registros não contam.")).toBeInTheDocument();
  });

  it("lista curta não mostra busca", async () => {
    await renderPanel();
    expect(screen.queryByRole("searchbox")).toBeNull();
  });
});
