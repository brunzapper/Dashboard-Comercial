# Convenções de UI

> Origem: auditoria de UX de 28/11/2026 ([`analise-ux-ui-2026-11-28.md`](./analise-ux-ui-2026-11-28.md)).
> Estas regras existem para que as correções daquela auditoria não regridam.

## Papéis de cor

| Papel | Cor | Uso |
|---|---|---|
| Ação principal | `--primary` (quase preto) | Botão de confirmar/criar da tela |
| Seleção / estado ativo / foco | `--brand` (roxo, configurável) | Aba ativa, chip selecionado, anel de foco, alfinete fixado |
| Destrutivo | `--destructive` | Excluir, erro de validação |
| Aviso | `--warning` | Atenção sem bloqueio (ex.: métrica de outra base) |

Um estado ativo **nunca** usa o preto do botão primário, e o roxo nunca é a cor do botão principal.

## Tipografia

- Escala nomeada em `app/globals.css`: `text-2xs` = 11 px, `text-micro` = 12 px (antes 10/11).
- Texto de ajuda de formulário: **≥ 12 px** (`text-xs` ou `text-micro`). `text-[Npx]` segue proibido por `tests/no-arbitrary-font-size.test.ts`.
- Título de página 24 px, seção 16–18 px, corpo 14 px.

## Alvos de clique

- Mínimo de **32 px** em desktop para controles frequentes. Ícones de 16 px (caixa de seleção) ganham área de clique por pseudo-elemento (`Checkbox` já faz isso).
- O botão do menu lateral é `size-8` e usa ☰ (nunca ⋮, que o app reserva para "mais opções").

## Largura mínima

O app é desktop-first. Alvo declarado: **≥ 1024 px**. Abaixo disso o `NarrowScreenNotice` avisa (dispensável por sessão). Layout mobile fica fora do escopo até decisão de produto.

## Navegação e nomes

- **"← Voltar"**: rótulo fixo, sempre à esquerda acima do título (`BackLink`); o destino (tela anterior do histórico) aparece no tooltip.
- Nomes únicos: **Painéis** (lista e fallback do voltar), **Dados › Registros** (trilha), **Grade e densidade** (ajuste do grid), **Fundo, data e fonte** (aparência do dashboard).

## Criar algo

Padrão único: **criar → fechar o painel → abrir o item criado** (kanban e dashboard). No construtor de widget, "Criar widget" fecha o painel e entra no modo de posicionamento (clique no painel; **Esc posiciona automaticamente**). O formulário de "Novo widget" sempre abre limpo.

## Validação de formulário

Erros de campo são **inline** (componente `InlineValidation`, montado no layout autenticado): o balão nativo do navegador é cancelado, o campo ganha `aria-invalid` e a mensagem aparece abaixo dele. Para um formulário sair desse comportamento, marcar um ancestral com `data-native-validation`.

## Listas grandes

- Nada de renderizar centenas de itens: seletores (`FieldPicker`) limitam a 60 por vez ("Mostrar mais") e filtram por **substring** sem acento — nunca por fuzzy do `cmdk` sobre uma string composta.
- Tarefas: grupos por prazo + 100 por vez + aviso quando o servidor corta em 500.
- Tabelas largas fixam a coluna do nome (e a de ação) com `position: sticky`; o nome abre o detalhe com um clique.

## Cliques direitos

Ver §7.2 e §8.6 do relatório. Regra: o clique direito num widget oferece **"Opções do widget…"** além de laser/layout; personalização in-loco de tabela/gráfico é por **duplo-clique** no cabeçalho/legenda **ou pelo ícone ⋯** que aparece ao passar o mouse (mesmo menu de Ordem e cor).

## Menus ⋮ que abrem painéis

`DropdownMenu` que abre um painel/diálogo a partir de um item usa **`modal={false}`**: o modo modal deixa `pointer-events:none` no `<body>` enquanto o menu fecha, o que "engole" o clique seguinte e deixa o menu aparentando aberto por trás. Itens que abrem painel usam `onSelect={(e) => { e.preventDefault(); abrir(); }}`.

## Seletores de tipo e de base

- Seletor de **Visual** do construtor é agrupado (Gráficos · Números e tabelas · Elementos de layout · Filtros · Avançados) por `VISUAL_TYPE_GROUPS` — tipo novo sem grupo quebra o typecheck.
- Quando há mais de ~8 opções "irmãs" (bases em Campos), preferir **um seletor pesquisável** (`Combobox`) a uma fileira de abas.
- Estado de aba que o usuário gostaria de compartilhar vai para a URL (`?aba=`, via `history.replaceState`, sem navegação): `/campos` já faz isso.

## Barras de ação e rodapés

- Formulário longo (plano de remuneração) mantém a **barra de ação fixa** no rodapé (`sticky bottom-0`).
- Avisos de validação só aparecem **depois da primeira entrada** do usuário (nada de aviso âmbar em formulário em branco).
- Painéis que se sobrepõem em assunto (Estilo × Fundo/data/fonte) levam um **link cruzado** entre si.
