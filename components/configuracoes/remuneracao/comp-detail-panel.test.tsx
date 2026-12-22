// @vitest-environment jsdom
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
  CompDetailRecordRow,
  FactorDetailResult,
} from "@/lib/comp/detail";
import { saveRecordRoutes } from "@/app/(app)/operacao/remuneracao/actions";
import { loadCompFactorDetail } from "@/app/(app)/operacao/remuneracao/detail-actions";
import { notifyActionError } from "@/lib/feedback/notify";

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
const loaded = (over: Partial<Loaded> = {}): Loaded => ({
  ok: true,
  planName: "Plano A",
  memberLabel: "Ana",
  apuracaoShifted: false,
  apurado: "2026-12",
  factors: [{ id: "f_v", label: "Vendas", adjusted: 0 }],
  vigencia: null,
  detail: detail([row(A, "Negócio A"), row(B, "Negócio B")]),
  ...over,
});
const DOIS = [
  { id: "f_v", label: "Vendas", adjusted: 0 },
  { id: "f_o", label: "Outbound", adjusted: 2 },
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
    expect(screen.queryByText("Isso vale para:")).not.toBeInTheDocument();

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
      factorId: "f_v",
      allFactors: false,
      changes: [{ recordId: B, to: "none" }],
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
      { recordId: A, to: "2027-01" },
    ]);
    expect(status).toHaveTextContent("Janeiro/2027 ainda não foi recalculado");
    expect(status).toHaveTextContent("Dezembro/2026 já estava publicado");
  });

  it("mais de um indicador: pergunta para quais vale antes de deixar aplicar", async () => {
    await renderPanel(loaded({ factors: DOIS }));
    abrir("Negócio A");
    escolher(/^Não contar/);
    expect(screen.getByText("Isso vale para:")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Só Vendas" })).not.toBeChecked();
    expect(aplicar()).toBeDisabled();
    fireEvent.click(
      screen.getByRole("radio", { name: "Todos os indicadores (Vendas e Outbound)" })
    );
    fireEvent.click(aplicar());
    await waitFor(() => expect(saveRecordRoutes).toHaveBeenCalledTimes(1));
    expect(vi.mocked(saveRecordRoutes).mock.calls[0][0].allFactors).toBe(true);
    await screen.findByRole("status");

    // A próxima mudança pergunta de novo: nada vem marcado da anterior.
    abrir("Negócio B");
    escolher(/^Não contar/);
    for (const r of screen.getAllByRole("radio")) expect(r).not.toBeChecked();
    expect(aplicar()).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Só Vendas" }));
    escolher("Descartar");
    abrir("Negócio B");
    escolher(/^Não contar/);
    expect(screen.getByRole("radio", { name: "Só Vendas" })).not.toBeChecked();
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
      { recordId: A, to: "2026-11" },
    ]);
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
      changes: [{ recordId: B, to: "2026-12" }],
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
