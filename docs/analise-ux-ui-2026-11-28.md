# Análise de UI/UX do Dashboard Comercial

> Data: 28/11/2026 · Ambiente: produção (`dashboard-comercial-tawny.vercel.app`), Chrome desktop, viewport 1821×769 · Usuário: Administrador.
> Foco: **design e experiência de uso do produto**. Conteúdo criado por usuários (nomes de dashboards, widgets, abas, campos, cópias) foi **desconsiderado** de propósito: se alguém o criou assim, foi escolha dele.

## 0. Como ler este documento

Cada achado tem: **Como é hoje** (o que se vê e mede), **Por que importa** (impacto em quem usa) e **Sugestão** (o que mudar, com ponto do código quando relevante).
Severidade: **P0** bloqueia ou frustra tarefa central · **P1** atrapalha e gera erro/retrabalho · **P2** polimento.

**Correção em relação à rodada anterior:** o link "← voltar" **não** estava apontando para o lugar errado. Ele é intencional e volta para a tela anterior do histórico (`components/layout/route-tracker.tsx` + `components/ui/back-link.tsx`). O problema real é outro (ver G5).

---

## 1. Respostas diretas às perguntas

### Se fosse um ser humano usando, as coisas estariam claras para criar e fazer o que precisa?

**Em parte. Depende do fluxo.**

| Fluxo | Clareza | Por quê |
|---|---|---|
| Criar kanban | **Boa** | Formulário curto, textos de ajuda úteis, padrões sensatos (Base e campo já escolhidos), redireciona para o quadro criado. |
| Criar tarefa | **Boa**, com ressalvas | Campos claros e obrigatório marcado. Opções avançadas ficam no mesmo nível das básicas; erro aparece como balão nativo do navegador. |
| Criar dashboard | **Regular** | Formulário simples, mas depois de criar nada leva ao novo painel; ele fica "enterrado" na lista. Um dashboard vazio não oferece o botão de adicionar widget. |
| Criar widget | **Ruim** | Construtor longo e denso, sem pré-visualização, rótulo final "Posicionar", e **o seletor de campos travou a aba do navegador (reproduzido 2 vezes)**. |
| Encontrar e editar um registro | **Ruim** | Tabela de 45.556 px de largura; clicar no nome não faz nada; o botão Editar fica no fim, a ~25 telas de distância. |
| Configurar remuneração | **Só para quem já domina o assunto** | Formulário único de várias telas, com muito texto explicativo pequeno e botão salvar só no rodapé. |
| Navegar entre áreas | **Regular** | Menu escondido atrás de um ícone de 3 pontos; nomes diferentes para o mesmo lugar. |

### Uma boa UX está garantida?

**Não.** A base é sólida (componentes consistentes, boa microcopy em vários formulários, estados vazios com exemplo, nenhum botão de ícone sem nome acessível), mas há lacunas sistêmicas:

1. **Desempenho percebido:** telas com milhares de elementos (Registros ≈10.600 interativos, Tarefas ≈2.000, Agenda ≈1.000) e dashboard com ~20 s no primeiro carregamento.
2. **Consistência:** três estilos de painel lateral, dois comportamentos de "criar", ícone de fixar que parece "desativado".
3. **Hierarquia visual fraca:** quase todo texto em 14 px, ajudas em 11–12 px, botões todos com o mesmo peso.
4. **Alvos de clique pequenos** (16–24 px em controles frequentes) e **sem layout responsivo** (praticamente nenhuma classe de breakpoint).
5. **Feedback de erro e de progresso** inconsistente (balão nativo, "Criando…" sem fim claro, botão sem reação visível).

### Nota subjetiva por área (1 = confuso, 5 = excelente)

| Área | Nota | Resumo |
|---|---|---|
| Painéis (home) | 3 | Visual bom, mas prévias lentas e ações pouco claras |
| Dashboard (visualizar) | 3 | Funciona; cabeçalho carregado, carga lenta |
| Construtor de widget | 2 | Poderoso, mas pesado, sem prévia e com travamento |
| Kanban | 4 | Bom fluxo; barra de ferramentas cheia |
| Operação (hub) | 4 | Cards limpos e informativos |
| Agenda | 2,5 | Calendário comprimido, alvos minúsculos |
| Tarefas | 3 | Claro, mas lista de 500 itens sem paginação |
| Remuneração | 2,5 | Dominar o assunto é pré-requisito |
| Mapeamentos / Workflow | 3 | Útil, mistura documentação com ação |
| Registros | 2 | Tabela ingovernável e ação principal escondida |
| Campos | 3 | Boa estrutura, formulário e abas pesados |
| Configurações | 4 | Boa organização lateral; páginas longas |

---

## 2. Método e cobertura

- Navegação real no Chrome em produção, tela por tela, com captura de imagem.
- Medições por script em cada tela: tamanhos de fonte, alvos de clique, elementos interativos, tamanho do DOM, tamanho da tabela.
- Leitura de código para explicar a causa (arquivos citados em cada item).
- Itens de teste criados e **não alterei nada existente**: um dashboard e um kanban privados com prefixo `ZZ-` (podem ser apagados pelo menu ⋮ do card).

**Telas vistas (inclui Log, as 5 abas de Campos e a visão Por fase de Tarefas):** Painéis (lista, menu Criar, painel Criar com IA, menu do card, notificações, menu lateral), Dashboard (visualização, menu Editar, menu ⋮, construtor de widget, lista de tipos de visual), Kanban (quadro, Colunas, Automações, formulário Novo kanban), Operação (hub, Agenda, Tarefas + formulário, Remuneração + editor de plano, Mapeamentos, Workflow + Execuções + Novo esquema, Formulário Bitrix), Registros (+ Atualizar com IA), Bases, Base manual, Novas bases de Sync, Lixeira, Log, Campos (+ formulário Novo campo), Configurações (as 11 páginas).

**Não coberto (limitações):**
- **Mobile:** a janela do Chrome não redimensionou e a página bloqueia iframes; a avaliação de responsividade foi por código e métricas, não visual.
- Modo escuro, modo Apresentar, tela cheia, link público de snapshot, login/logout e `/owner` não foram abertos.
- Arrastar e soltar do kanban e a edição de células não foram exercitados.
- Em Registros, o botão "Importar CSV" não mostrou resposta visível em ~2 s; o fluxo não foi concluído.

---

## 3. Problemas transversais (valem para o produto inteiro)

### G1 · Hierarquia tipográfica quase plana · P1
**Como é:** na medição, ~6.000 textos de Registros estão em 14 px (só 9 em 12 px); em Tarefas há 500 textos de 11 px e ~1.500 de 12 px; na Agenda quase tudo é 12 px. O título da página é 24 px e o resto parece "um só nível". A escala de tokens existe (`--text-2xs` 10 px e `--text-micro` 11 px em `app/globals.css`, e um teste que proíbe `text-[Npx]`), mas falta uma **escala de papéis** (título de seção, rótulo, valor, ajuda).
**Por que importa:** o olho não sabe onde pousar; a ajuda em 11 px fica difícil de ler (principalmente com a cor `muted-foreground`).
**Sugestão:** definir papéis: Título de página 24/semibold · Título de seção 16/semibold · Corpo 14 · Rótulo 13/medium · Ajuda **≥ 12** · Micro (apenas selos/contadores) 11. Subir todo texto de ajuda de formulário para 12 px e dar mais espaço entre blocos que entre linhas dentro de um bloco.

### G2 · Duas "cores de ação" competindo · P2
**Como é:** o botão primário é quase preto (`--primary`, oklch 0,208…) e a cor da marca é roxa (`--brand` #7431B3), usada em abas ativas, chips selecionados e foco. Na prática a tela mostra preto + roxo + vermelho sem regra visível.
**Sugestão:** documentar e aplicar papéis: **preto/neutro = ação principal**, **roxo = seleção/estado ativo/foco**, **vermelho = destrutivo**. Garantir que um estado ativo nunca use o mesmo preto de um botão (hoje abas e botões se confundem em algumas barras).

### G3 · Alvos de clique pequenos · P1
**Como é (medido):** botão do menu 24×24 px, link do breadcrumb 64×20, caixas de seleção 16×16, chips de sub-aba 27 px de altura. Na Agenda, **1.046 de 1.064** elementos interativos têm menos de 28 px; em Tarefas, 1.503 de 2.021.
**Por que importa:** erro de clique, especialmente em touch e em quem tem pouca precisão motora; WCAG 2.2 pede no mínimo 24×24 e boa prática é 32–44.
**Sugestão:** mínimo de **32 px** de área clicável em desktop e 44 em touch, ampliando a área com `padding`/pseudo-elemento sem mudar o desenho (ex.: `::before` com `inset: -8px` nas caixas de 16 px; `size-8` no botão do menu).

### G4 · Sem layout responsivo · P1
**Como é:** contagem de classes de breakpoint (`sm:`/`md:`/`lg:`/`xl:`): `components/layout` **0**, `components/records` **0**, `components/kanban` **1**, `components/dashboards` 11, `components/home` 6. Tabelas e calendários dependem de largura de desktop.
**Sugestão:** decidir e comunicar o alvo. Se for desktop-only, declarar largura mínima (ex.: 1024) e mostrar aviso em telas menores. Se mobile importa, priorizar **Painéis, Tarefas, Agenda e Notificações** (consulta rápida em campo) com lista em cartões em vez de tabela.

### G5 · Navegação: menu escondido e "voltar" ambíguo · P1
**Como é:**
- O menu lateral abre por um ícone de **3 pontos verticais** (⋮) no canto superior esquerdo, que normalmente significa "mais opções". Os itens fixados ficam truncados ("Pré-Vendas (Inbou…").
- O "← voltar" mostra o nome da tela anterior do histórico, então o rótulo muda a cada caminho: já vi "← Workspace", "← Workflow", "← Lixeira" e "← Kanban" na mesma tela de destino, e ele convive com a trilha de migalhas e com o Voltar do navegador (três mecanismos).
- A mesma área tem nomes diferentes: menu **"Dados"**, título **"Registros"**, rota `/registros`; voltar do dashboard diz **"Workspace"** enquanto a seção chama **"Painéis"**; o menu ⋮ do dashboard diz **"Área de trabalho"**.
**Sugestão:**
- Trocar o ícone por **☰ (menu)** com tooltip "Menu"; em telas ≥ 1280 px, oferecer a barra fixa aberta por padrão (a preferência de fixar já existe).
- Fazer o voltar apontar para o **pai hierárquico** (o mesmo que a trilha `breadcrumbsFor` já calcula) e usar o histórico apenas quando a pessoa veio de outra seção, com rótulo fixo "Voltar".
- Escolher **um** nome por conceito (ex.: "Painéis" e "Registros") e aplicar em menu, título, trilha e botão voltar.

### G6 · Validação de formulário com balão nativo do navegador · P1
**Como é:** ao enviar "Nova tarefa" sem título aparece o balão cinza padrão do Chrome ("Preencha este campo."), fora do tema e do idioma do app em alguns navegadores, e some sem deixar a marca de erro no campo.
**Sugestão:** erro **inline** abaixo do campo, em vermelho, com `aria-invalid` (o `Button` e os inputs já têm estilo `aria-invalid:ring-destructive/20`). Usar `noValidate` no form e validar no cliente, mantendo o `required` para acessibilidade.

### G7 · Feedback de carregamento e de criação inconsistente · P1
**Como é:**
- Dashboard grande: skeleton por **~20 s** na primeira abertura; a trilha mostra "Dashboard" genérico até carregar.
- Criar dashboard: botão "Criando…" por mais de 10 s e, ao terminar, o painel lateral continua aberto só com o texto "criado" (sem link, sem redirecionamento). Criar **kanban** redireciona direto para o quadro. Dois comportamentos para a mesma ideia.
- Home: dezenas de cards em "Carregando prévia…" ao mesmo tempo.
**Sugestão:** padrão único: **criar → fechar o painel → abrir o item criado** (como o kanban faz). Skeleton com o **nome real** do painel assim que a rota resolver (o dado está na lista). Prévias: carregar só as visíveis (lazy/IntersectionObserver), manter cache e mostrar um ícone do tipo de painel quando a prévia não existir.

### G8 · Três "idiomas" de painel lateral e popover · P2
**Como é:** Novo kanban, Nova tarefa e Novo campo usam painel **branco**; o construtor de widget usa painel **cinza** (`bg-muted`, `widget-builder.tsx`) com faixas de acordeão **pretas**; "Colunas" do kanban é um popover pequeno com rolagem dentro de rolagem.
**Sugestão:** um só padrão de superfície para formulários em painel (fundo da página, seções com separador, cabeçalho e rodapé fixos) e reservar popover para escolhas de uma linha.

### G9 · Ícone de fixar confunde estado e ação · P2
**Como é:** nos cards fixados aparece o ícone de **alfinete riscado** (`PinOff`, `components/home/pin-button.tsx`, linha 69). Para quem lê, "riscado" significa "desativado", e não "clique para desafixar".
**Sugestão:** mostrar o estado com alfinete **preenchido** (fixado) e o contorno vazio (não fixado); o "desafixar" vira tooltip. Mesma lógica em `components/feed/entity-feed.tsx`.

### G10 · Pontos fortes que devem ser mantidos
- Nenhum controle interativo sem nome acessível nas telas medidas.
- Microcopy boa em formulários de kanban, tarefas e automações; estados vazios com exemplo ("Nenhuma regra ainda. Crie a primeira — ex.: …").
- Biblioteca de componentes coerente (shadcn) com anel de foco visível.
- Tooltips e rótulos em português consistentes; configurações bem agrupadas (Organização / Dados e Operação / Aparência e Conta).

---

## 4. Achados por tela

### 4.1 Painéis (home)

**H1 · Prévias lentas, escuras e pouco informativas · P1**
- *Como é:* cada card exibe uma miniatura; muitas aparecem como retângulos pretos ou "Carregando prévia…" por longo tempo. A miniatura é um recorte do canto superior esquerdo, nem sempre representativo.
- *Sugestão:* mostrar miniatura só quando pronta; caso contrário, um **ícone de tipo + número de abas/widgets**. Oferecer a visão **Lista** como padrão quando houver mais de ~12 painéis (ela já existe).

**H2 · Barra de controles só com ícones · P2**
- *Como é:* três botões de visualização (cartão/lista/prévia), ordenação e um ícone de configuração, sem texto.
- *Sugestão:* tooltips imediatos e rótulo de texto no seletor ativo ("Prévia"); o ícone de ajuste vira "Exibição".

**H3 · Criar vs. Criar com IA · P2**
- *Como é:* dois botões lado a lado com pesos diferentes (um branco, um preto). "Criar com IA" abre painel com **"Aplicar automaticamente" marcado por padrão**.
- *Sugestão:* manter a hierarquia, mas **desmarcar** "Aplicar automaticamente" por padrão (ou explicar que existe Desfazer). Seguir o padrão do "Atualizar com IA" de Registros, que diz "Nada é gravado sem a sua confirmação".

**H4 · Cards com informação demais no cabeçalho · P2**
- *Como é:* título em até 3 linhas + "Compartilhado: Vendedor, Gestor, Administrador" + 2 ícones.
- *Sugestão:* uma linha de título com reticências + selo curto ("3 papéis"), com a lista completa no tooltip.

**H5 · Painel recém-criado some na lista · P1** *(ver G7)*

### 4.2 Dashboard (tela de um painel)

**D1 · Cabeçalho com duas formas de editar e menu ⋮ de 10 itens · P1**
- *Como é:* título com lápis, desfazer/refazer (sempre visíveis, desabilitados quando não há o que desfazer), **Editar ▾** (Manual/IA), **Adicionar widget** e **⋮** com: Modo tela cheia, Apresentar, Estilo e apresentação, Aparência do dashboard, Área de trabalho, Bases, Base manual, Acesso, Snapshots, Exportar PDF. Sem agrupamento nem separadores por tema (só um separador antes de Acesso).
- *Sugestão:* separar **Visualizar** (padrão, sem botões de edição) de **Editar** (entra no modo de edição e então mostra Adicionar widget, Desfazer/Refazer). Reagrupar o ⋮ em **Exibir** (tela cheia, apresentar), **Visual** (um único item "Aparência e estilo"), **Dados** (Bases, Base manual), **Compartilhar** (Acesso, Snapshots, PDF). Os itens "Estilo e apresentação" e "Aparência do dashboard" se sobrepõem no nome.

**D2 · Estado vazio sem ação · P1**
- *Como é:* "Nenhum widget ainda. Adicione o primeiro." em uma faixa, com a barra de período visível acima.
- *Sugestão:* cartão central com botão **Adicionar widget** e atalhos ("Gráfico", "Tabela", "Criar com IA"); esconder a barra de período enquanto não houver widget.

**D3 · Primeira carga lenta e trilha genérica · P1** *(ver G7)*

**D4 · Widgets cortados na borda direita sem pista de rolagem · P2**
- *Como é:* em alguns painéis (ex.: Overview, Tabelas de leads) o widget mais à direita termina cortado pela borda do conteúdo. Pelo código isso é **intencional**: o contêiner do grid tem `overflow-x-auto` ("a largura do grid pode passar da tela", `components/dashboards/dashboard-grid.tsx:1531`). O problema é só que a barra de rolagem fica no **fim** do canvas (abaixo da dobra), então quem vê o corte não sabe que dá para rolar.
- *Sugestão:* exibir sombra/seta na borda cortada ou fixar a barra horizontal na base da janela; e avisar no modo edição "layout mais largo que a tela".

**D5 · Abas muito numerosas quebram em várias linhas · P2**
- *Como é:* em painéis com 20–36 abas, as pílulas ocupam 3–5 linhas antes do conteúdo.
- *Sugestão:* barra de abas com rolagem horizontal e botão "Todas as abas" (lista com busca), mantendo a aba ativa visível.

### 4.3 Construtor de widget (Adicionar widget)

**B1 · Seletor de campos trava o navegador · P0**
- *Como é:* Adicionar widget → Dimensões → Adicionar dimensão → clicar no seletor: a aba **congelou por mais de 35 s** (reproduzido duas vezes; precisei fechar a aba).
- *Causa provável (código):* `components/fields/field-picker.tsx` monta **todas** as opções no DOM dentro do `CommandList` (linhas 176–226), e cada uma pode criar um `Tooltip`. `max-h-96` só limita a altura visual, não a quantidade de elementos; o `cmdk` ainda pontua todos os itens a cada tecla. Com centenas de campos de todas as bases, o custo explode.
- *Sugestão:*
  1. **Virtualizar** a lista (`@tanstack/react-virtual`) ou renderizar apenas o grupo expandido.
  2. Criar o `Tooltip` **sob demanda** (ao passar o mouse na linha), não um por item.
  3. Abrir já **filtrado pela(s) base(s) do widget** (a seção "Bases de dados" já existe) e usar chips de base como filtro inicial em vez de "Todas".
  4. Limitar a 50 resultados enquanto a busca está vazia, com "Mostrar mais".

**B2 · Formulário comprido, sem pré-visualização · P1**
- *Como é:* Título, Visual, e 6 seções em acordeão (Bases, Dimensões, Métricas, Filtros, Comparação, Dia útil e meta, Opções avançadas), todas colapsadas por padrão, com faixas **pretas** de ~32 px e painel cinza. Não há gráfico de exemplo enquanto se monta.
- *Sugestão:* **layout em duas colunas** (configuração à esquerda, **prévia ao vivo** à direita) ou uma prévia compacta fixa no topo. Faixas de acordeão em tom neutro com número do passo ("1 · Dados", "2 · Agrupar", "3 · Medir"). Abrir por padrão só o passo atual.

**B3 · Lista de tipos de visual é um texto corrido de 20 itens · P1**
- *Como é:* o seletor "Visual" lista Card, Métrica calculada, Calculadora, Nota (post-it), Forma, Linha divisória, Imagem, Tabela, Tabela Livre, Barra vertical, Barra horizontal, Linha, Pizza, Funil, Filtro de período, Filtro por campo, Kanban, Agenda, Tree, Base do Dashboard — **sem ícones, sem agrupamento**, misturando gráficos, elementos de layout e filtros.
- *Sugestão:* galeria com miniatura/ícone e três grupos: **Gráficos** (barra, linha, pizza, funil), **Números e tabelas** (card, métrica, tabelas), **Elementos** (nota, forma, imagem, linha), **Controles** (filtros), **Avançados** (kanban, agenda, tree, base). Manter a busca.

**B4 · Rótulo do botão final · P1**
- *Como é:* o botão de confirmação se chama **"Posicionar"**, o que não diz que o widget será criado.
- *Sugestão:* "Criar widget" (e, depois, o próprio ato de posicionar no canvas). Um segundo texto: "Você poderá mover e redimensionar depois".

**B5 · Exclusão de linha sem confirmação · P2**
- *Como é:* a lixeira em cada dimensão remove na hora.
- *Sugestão:* aceitável com **Desfazer** em toast; evitar diálogo para algo trivial.

### 4.4 Kanban

**K1 · Barra de ferramentas com 9 controles · P1**
- *Como é:* modos (Kanban/Lista/Agenda), período, intervalo de datas, Exportar CSV, Colunas, Métricas, Automações, Configurar com IA e Aparência (e "Novo registro" no kanban de widget).
- *Sugestão:* manter visíveis **modo, período e Novo registro**; mover Exportar, Colunas, Métricas, Automações, Aparência para "⚙ Configurar quadro". Intervalo de datas só aparece ao escolher "Personalizado".

**K2 · Popover "Colunas" apertado · P2**
- *Como é:* lista de colunas com rolagem interna minúscula, campos de WIP, cor e "Ocultar" em uma linha de 4 controles, e um aviso de write-back de 4 linhas.
- *Sugestão:* painel lateral (como Automações) com linhas maiores, arrastar para reordenar e o aviso do Bitrix em destaque como seção própria.

**K3 · Colunas vazias ocupam altura total · P2**
- *Como é:* "Sem cards" centralizado em colunas altas.
- *Sugestão:* coluna vazia com altura mínima e área de soltar destacada ao arrastar.

**K4 · Cards mostram pouco · P2**
- *Como é:* título + 2 links ("+tarefa", "+comentário") em 11 px, sem indicadores de valor, responsável ou prazo por padrão.
- *Sugestão:* permitir 2–3 campos no card por padrão (responsável, valor, data) e agrupar as ações rápidas num "⋯" para reduzir ruído.

**K5 · Pontos fortes:** Automações têm explicação clara e estado vazio com exemplo; criação de kanban redireciona e traz padrões sensatos.

### 4.5 Operação (hub, Agenda, Tarefas, Remuneração, Mapeamentos, Workflow)

**O1 · Hub: números pequenos demais · P2**
- *Como é:* cada card tem o número (ex.: "128") e uma legenda de **11 px** ("hoje", "vencem até hoje"); o "3 d" laranja de Remuneração não explica a cor.
- *Sugestão:* número em 24 px, legenda em 12 px, legenda completa ("3 dias para fechar a competência") e cor com significado fixo (laranja = atenção, vermelho = atraso) mais um ícone.

**O2 · Agenda: calendário comprimido · P1**
- *Como é:* a visão **Mês** mostra 4–5 chips por dia com **rolagem interna** (setas ▲▼ de ~8 px), texto de 12 px riscado quando concluído e linhas de rótulo cortadas. Quase tudo clicável é menor que 28 px.
- *Sugestão:* mostrar até 3 itens e "**+N mais**" abrindo um popover/dia; chips com 28–32 px; concluídas em cinza (sem riscar); abrir **Semana** como padrão quando houver muitos itens por dia.

**O3 · Agenda abre com um filtro de pessoa ativo sem aviso claro · P2**
- *Como é:* o filtro "Responsável" já vinha preenchido por uma pessoa específica.
- *Sugestão:* se o filtro é preferência salva, mostrar **chip "Filtro ativo: Nome ✕"** e botão "Ver todos"; senão abrir em "Todos".

**T1 · Tarefas: 500 linhas de uma vez, sem paginação · P0/P1**
- *Como é:* a página busca `.limit(500)` (`app/(app)/operacao/tarefas/page.tsx:45`) e renderiza **todas** (≈2.000 elementos interativos, DOM ≈10.200 nós). "Selecionar todas (500)" sugere que há mais de 500 abertas sem avisar o corte. Cada linha tem Concluir + caixa de seleção (16 px) + editar + excluir bem próximos; datas vencidas em chip vermelho; subtítulo de 11 px.
- *Sugestão:* **agrupar por prazo** (Atrasadas · Hoje · Esta semana · Depois) com contadores, **paginar ou virtualizar**, e mostrar "Mostrando 500 de N" quando houver corte. Mover excluir para o menu ⋯ com confirmação. Aumentar a caixa de seleção para 20 px com área de 36 px.

**T3 · Visão "Por fase" empilha tudo em uma coluna · P1**
- *Como é:* a coluna "A fazer" mostra **500** cartões estreitos em uma só coluna, enquanto "Em andamento" e "Concluída" estão vazias; cada cartão tem data vencida em vermelho e responsável em 11 px.
- *Sugestão:* mesma limitação por prazo/paginação da lista (T1) e contagem "500+" quando houver corte; colunas com largura maior e filtro de prazo no topo.

**T2 · Formulário Nova tarefa · P2**
- *Como é:* claro e completo, mas opções avançadas (Espelhar no Bitrix, Travar exclusão, Global) têm o mesmo peso dos campos básicos; "até" (hora fim) não explica; o campo de data fica estreito e o ícone do calendário encosta no limite.
- *Sugestão:* agrupar o que é raro em "Mais opções"; rotular "Hora de início / Hora de fim"; dar à data a largura da linha.

**M1 · Remuneração: editor em uma única página longa · P1**
- *Como é:* ao abrir Novo plano a tela tem: dados do plano, indicadores (com Fontes, Teto, Piso, Métrica de meta, "O realizado vem de", fórmula), condições do recorte, **Crédito por membro** (um par de seletores por pessoa) e **Meta por membro** (um campo por pessoa), comissões, fórmula avançada. São **mais de 3 telas** de rolagem; parágrafos explicativos de 11–12 px; o botão **Criar plano** só aparece no fim; o aviso laranja "Os pesos não somam 100%" aparece **antes** de qualquer entrada.
- *Sugestão:* **assistente em passos** (1 Plano → 2 Indicadores → 3 Comissões → 4 Revisar) ou abas; **barra de ação fixa** (Salvar/Descartar) no rodapé; tabela única "Membros × Crédito/Meta" em vez de repetir blocos; mover os parágrafos longos para um "ⓘ Como funciona" recolhido; mostrar o aviso de pesos só depois da primeira edição.

**M2 · Remuneração: cartões com tabela cortada · P2**
- *Como é:* o cartão de cada plano tem uma tabela com rolagem horizontal interna e cabeçalhos truncados ("Valo…"); "Total do mês" e "Subtotal" aparecem em lugares diferentes.
- *Sugestão:* largura mínima por coluna e quebra de linha no cabeçalho; consolidar totais em um único lugar.

**P1 · Mapeamentos: botão desabilitado sem motivo · P2**
- *Como é:* "Classificar com IA" aparece apagado quando não há pendências, sem explicação; a aba "Segmentos" tem um selo vermelho "1" sem legenda; a lista é uma tabela de ~2.650 linhas com campos editáveis em cada linha.
- *Sugestão:* tooltip "Sem pendências para classificar"; legenda do selo ("1 valor pendente"); lista com paginação/virtualização e busca fixa no topo.

**W1 · Workflow: documentação misturada com ação · P2**
- *Como é:* a aba Esquemas lista Formulário (1), Automação (2) e "Do sistema" (8). Os itens "Do sistema" são **textos explicativos longos** (listas numeradas) com a mesma aparência dos itens acionáveis. "Novo esquema" abre um formulário inline que empurra toda a lista para baixo; as **Execuções** são linhas idênticas ("Concluída · Formulário") distinguidas só pela data.
- *Sugestão:* separar **"Meus fluxos"** (acionáveis) de **"Como o sistema funciona"** (colapsado ou página de ajuda). "Novo esquema" em modal/painel. Em Execuções, mostrar **quem executou, o que foi criado e o resultado por passo** no resumo da linha.

### 4.6 Registros

**R1 · Tabela de 45.556 px e ação principal escondida · P0**
- *Como é (medido):* cada linha tem **270 células**; a tabela mede **45.556 px** (≈25 telas de largura); ≈10.640 elementos interativos na página; a **primeira coluna não é fixa**; clicar no nome do registro **não faz nada** (só realça a linha); o botão "Editar registro" fica **na última coluna**, ao fim da rolagem horizontal. Os campos editáveis aparecem como caixas de entrada vazias em toda célula.
- *Por que importa:* para abrir o detalhe de um registro a pessoa precisa rolar dezenas de telas; a página é pesada; ao rolar, perde-se o contexto de qual linha está vendo.
- *Sugestão:*
  1. **Clique na linha abre o painel de detalhe** (o `RecordEditForm` já existe) e o título vira link.
  2. **Fixar** a coluna de nome (`position: sticky; left: 0`) e uma coluna de ações à direita.
  3. **Conjunto padrão de colunas por Base** (≈8–10) com um seletor "Colunas" e presets ("Resumo", "Financeiro", "Qualificação"); o resto fica em "Mais colunas".
  4. **Virtualizar** linhas e colunas (`@tanstack/react-virtual`) e renderizar o `<input>` só quando a célula entra em edição (clique ou Enter), mostrando texto puro antes.
  5. Mostrar o total de colunas escondidas e um botão "Restaurar padrão".

**R2 · Cabeçalho com 9 botões iguais e painel de sincronização dominante · P1**
- *Como é:* Atualizar com IA, Exportar CSV, Importar CSV, Bases, Campos desta Base, Novas bases de Sync, Base manual, Log e Lixeira com o mesmo peso. Abaixo, o cartão "Sincronização (Bitrix)" ocupa ~190 px com dois pequenos formulários (Reconciliar/Backfill) que são tarefas **administrativas raras**. Depois vêm 12 abas de bases e 5 sub-abas, e o painel de filtros (~190 px). No viewport de 1366×577 a primeira linha de dados só aparece depois de rolar ~500 px.
- *Sugestão:* manter **Importar, Exportar, Atualizar com IA** à vista; o resto em **"Gerenciar ▾"**. Reduzir "Sincronização" a **uma linha** (status + "Reconciliar agora" + engrenagem para opções). Filtros recolhidos por padrão num botão "Filtros (n)" com chips dos filtros ativos. Abas de bases com rolagem horizontal e menu "Mais".

**R3 · Filtros com muitos controles e vocabulário técnico · P2**
- *Como é:* "Tem tarefa" tem três caixas + dois campos numéricos ("dias atrás", "dias à frente") sem título para o par; datas em formato nativo `dd/mm/aaaa`; "Etapa contém" aceita texto livre.
- *Sugestão:* "Tarefas: Pendentes / Atrasadas / Concluídas" como grupo segmentado; "Prazo: de __ até __ dias" com rótulo claro; presets de data (Hoje, 7 dias, Este mês).

**R4 · "Importar CSV" sem resposta visível · P2**
- *Como é:* o clique não mostrou diálogo em ~2 s (provável seletor de arquivo do sistema).
- *Sugestão:* abrir um assistente (passo 1: escolher Base e arquivo; passo 2: mapear; passo 3: revisar) e, enquanto o seletor do sistema abre, indicar o estado no botão.

### 4.7 Bases, Base manual, Sync, Log, Lixeira

**BS1 · Bases: ações só com ícone · P2**
- *Como é:* por linha, setas ↑↓, lápis e lixeira; sem rótulos.
- *Sugestão:* tooltips e menu ⋯ com "Editar / Excluir"; **confirmação** para excluir (o catálogo tem um `confirm-dialog`).

**BM1 · Base manual: 21 colunas lado a lado · P2**
- *Como é:* a aba Lançamentos exibe as 21 métricas como colunas, em rolagem horizontal, com texto introdutório de 3 linhas.
- *Sugestão:* inverter para **uma linha por métrica** (nome, valor do mês, ✎) ou permitir fixar a coluna do período; encurtar o parágrafo e linkar "Saiba mais".

**SY1 · Novas bases de Sync: só texto de espera · P2**
- *Como é:* "Lendo os processos do portal…" sem skeleton nem estimativa.
- *Sugestão:* skeleton da lista e mensagem de erro/retentativa caso o portal demore.

**LX1 · Lixeira vazia · P2**
- *Como é:* a Lixeira vazia mostra uma faixa simples; o botão voltar fica à **direita**, enquanto em outras telas fica à esquerda (e centralizado na Base manual).
- *Sugestão:* usar o `EmptyState` do sistema (`components/ui/empty-state.tsx`) com ícone e explicação ("Registros excluídos ficam 30 dias"); alinhar o voltar sempre no mesmo lugar.

**LG1 · Log: muitas linhas iguais e coluna vazia · P2**
- *Como é:* 50 linhas "Concluído · Reconciliação · Automático · 1 · 0 / 113", uma por hora; a coluna **Detalhe** está vazia em todas; "Novos / Atualizados" aparece como "0 / 113" sem dizer qual número é qual; os chips de filtro (Todos 50, Reconciliações 50, Backfills 0, Erros 0) são ótimos.
- *Sugestão:* **agrupar execuções sem mudança** ("12 reconciliações sem novidades entre 13h e 00h"), destacar só as que trouxeram algo ou falharam; cabeçalho "Novos / Atualizados" com rótulos nas células ("0 novos · 113 atualizados"); remover a coluna Detalhe quando vazia ou preenchê-la com a duração. O padrão de **selo verde de status + filtros com contagem** pode ser reaproveitado em Workflow › Execuções.

### 4.8 Campos

**C1 · Dois níveis de abas e seis ou mais controles na mesma linha · P1**
- *Como é:* abas superiores (Campos, Correspondências, Conexões, Moedas, Reclassificações) + **15 abas de base** com contadores, que quebram em duas linhas, + busca + "Criar com IA" + "Novo campo". Na tabela, as colunas **Chave** (código técnico em monospace), **Origem**, **Exibir** (ícone de olho) e **Visível** (traço "—") não são autoexplicativas.
- *Sugestão:* trocar as abas de base por um **seletor de Base** (com busca) acima da tabela; esconder a coluna Chave por padrão (mostrar em hover/detalhe); rotular "Exibir" como "Nos seletores" e "Visível" como "Papéis com acesso"; "—" vira "Todos" ou "Ninguém" conforme a regra real.

**C2 · Formulário "Novo campo" longo e cheio de jargão · P1**
- *Como é:* Rótulo, Tipo, atalhos por objetivo (ótimos), "Visível para os papéis", "Editável pelos papéis", **"Aplica-se a" com 15 caixas** (uma por base), "Exibir nos seletores", "Campo só do app (nunca vem do sync)" e "Ordem 0" sem explicação. Com todas as caixas de papel vazias não está claro se significa "todos" ou "ninguém".
- *Sugestão:* **revelação progressiva**: no topo Rótulo + Tipo; o resto em "Avançado ▸". Trocar as 15 caixas por "Todas as bases" + lista com busca. Textos: "Campo só do app (não sincroniza com o Bitrix)"; "Ordem de exibição". Quando nenhuma caixa de papel estiver marcada, mostrar a frase "Ninguém marcado = todos os papéis".

**C3 · Sub-abas de Campos (Correspondências, Conexões, Moedas, Reclassificações) · P2**
- *Como é:* as abas **não mudam a URL** (continua `/campos`), então não dá para compartilhar nem recarregar uma delas. **Correspondências**: a coluna "Colunas ligadas" lista 15+ linhas de texto minúsculo por registro e deixa a linha altíssima. **Conexões**: clara e curta (boa). **Moedas**: parágrafo longo antes da tabela; cada linha tem "Aplicar" próprio e "Atualizar agora"; a explicação de prioridade anual × trimestral está em 11 px. **Reclassificações**: ao abrir mostra apenas o texto "Carregando reclassificações…".
- *Sugestão:* refletir a aba na URL (`/campos?aba=moedas`); em Correspondências mostrar "15 colunas ligadas" com expansão; resumir o texto de Moedas em duas frases e mover o detalhe para um "ⓘ"; usar skeleton em Reclassificações.

### 4.9 Configurações

**S1 · Estrutura boa; páginas longas e ações escondidas · P2**
- *Como é:* a barra lateral agrupa bem (Organização / Dados e Operação / Aparência e Conta). Mas:
  - **Snapshots**: três ícones sem rótulo por linha (atualizar, colunas, **excluir em vermelho**) lado a lado.
  - **Conta**: só altera senha, sem botão de mostrar/ocultar senha e sem dados do perfil.
  - **Usuários** e **Responsáveis** repetem o bloco "Mapeamento Bitrix".
  - **Integrações**: página longa com chaves de API, webhooks e provedor de IA no mesmo scroll.
  - **Tema**: página muito longa com muitos seletores de cor.
- *Sugestão:* tooltips e menu ⋯ com confirmação em Snapshots; botão de mostrar senha e nome de exibição em Conta; manter Mapeamento Bitrix em **um** só lugar (com link na outra); dividir Integrações em abas (Entrada, Saída, IA); agrupar o Tema em "Cores", "Modo" e "Avançado" colapsado.

**S2 · Responsáveis: rótulo do seletor "— próprio nome —" · P2**
- *Como é:* o seletor de agrupamento usa o placeholder "— próprio nome —" para dizer "não agrupar".
- *Sugestão:* "Não agrupar" como primeira opção e "Agrupar sob…" como título do seletor.

---

## 5. Roteiro de correções (ordem sugerida)

### Primeiro (P0) — desbloquear tarefas centrais
1. **Virtualizar o `FieldPicker`** e criar `Tooltip` sob demanda (`components/fields/field-picker.tsx`). *(B1)*
2. **Registros:** clique na linha abre detalhe; coluna de nome e de ações fixas; conjunto de colunas padrão por Base; virtualização. *(R1)*
3. **Tarefas:** agrupar por prazo, paginar/virtualizar e avisar quando há corte (`app/(app)/operacao/tarefas/page.tsx`). *(T1)*

### Em seguida (P1) — consistência e clareza
4. Padrão único **criar → abrir o item criado** (dashboard, widget, plano). *(G7, H5)*
5. Erros **inline** nos formulários (substituir o balão nativo). *(G6)*
6. Escala tipográfica com papéis e ajuda ≥ 12 px; área de clique mínima de 32 px. *(G1, G3)*
7. Navegação: ícone ☰, voltar hierárquico, nomes unificados ("Painéis", "Registros"). *(G5)*
8. Construtor: galeria de visuais agrupada, prévia, botão "Criar widget". *(B2–B4)*
9. Dashboard: separar Visualizar × Editar e reagrupar o ⋮; estado vazio com ação. *(D1, D2)*
10. Remuneração: assistente em passos com barra de ação fixa. *(M1)*
11. Campos: seletor de Base e formulário com "Avançado". *(C1, C2)*
12. Definir alvo de dispositivo (desktop-only declarado ou mobile para home/tarefas/agenda). *(G4)*

### Depois (P2) — polimento
13. Fixar: estado preenchido em vez de ícone riscado. *(G9)*
14. Hub: números maiores, legendas completas. *(O1)*
15. Kanban: reduzir a barra e transformar "Colunas" em painel. *(K1, K2)*
16. Workflow: separar "Meus fluxos" de "Como o sistema funciona". *(W1)*
17. Configurações: tooltips, confirmação de exclusão, mostrar senha. *(S1)*

---

## 6. Apêndice: números medidos

| Tela | Elementos interativos | Alvos < 28 px | Tamanhos de fonte (px → nº de textos) | Observação |
|---|---|---|---|---|
| Painéis (`/`) | 142 | 21 | 12→21 · 14→30 · 16→32 · 18→1 · 24→1 | Equilibrada |
| Tarefas | 2.021 | 1.503 | 11→500 · 12→1.485 · 14→503 · 24→1 | DOM ≈10.200 nós; `.limit(500)` |
| Agenda | 1.064 | 1.046 | 12→55 · 14→5 · 24→1 | Quase tudo em 12 px |
| Registros | 10.640 | 2.142 | 12→9 · 14→6.007 · 16→1 · 24→1 | 270 células por linha; tabela 45.556 px |

Breakpoints responsivos (`sm:`/`md:`/`lg:`/`xl:`) por área: layout 0 · records 0 · kanban 1 · home 6 · dashboards 11.
Arquivos de referência: `app/globals.css` (tokens), `components/ui/button.tsx` (tamanhos: padrão 36 px, `sm` 32 px), `components/fields/field-picker.tsx`, `components/home/pin-button.tsx`, `components/layout/route-tracker.tsx`, `components/ui/back-link.tsx`, `components/dashboards/widget-builder.tsx`, `app/(app)/operacao/tarefas/page.tsx`.

**Itens de teste criados (privados, podem ser apagados):** dashboard `ZZ-TESTE-UI` (com Nota, Forma, Card, Tabela Livre e estilo Editorial aplicado) e kanban `ZZ-KANBAN-UI`.

---

# 7. Segunda rodada: clique direito, personalização do dashboard e construção de widgets

> Complemento pedido em 28/11/2026. Desta vez **usei** os widgets (não só os inseri): escrevi texto e cálculos numa Nota com campos, digitei números e fórmula numa Tabela Livre, troquei o período, arrastei widgets, apliquei um estilo ao dashboard e abri todos os painéis de personalização. Tudo no dashboard de teste `ZZ-TESTE-UI`.

## 7.1 Resumo do que foi feito e do que funcionou

| O que tentei | Resultado |
|---|---|
| Inserir Nota, Forma, Card e Tabela Livre pelo clique direito | **Funcionou** (pela busca de tipo; ver U1) |
| Card com métrica salva (Ticket médio do MRR) | **Funcionou** depois de ajustar a base: 1.611,27 em todo período |
| Trocar o período (barra global) | **Funcionou**: o Card passou a 2.590,69 em "Últimos 90 dias" e a URL ganhou `?periodo=ultimos_90` |
| Arrastar um widget pela alça | **Funcionou** |
| Nota com cálculo usando campo (`{= [Contagem de registros] }`) | **Funcionou**: "Total de registros: 8.743" e "Metade: 4.371,5" |
| Tabela Livre: `10`, `20` e `=A1+B1` | **Funcionou**: C1 = 30 (com ressalvas, ver U8) |
| Estilo "Editorial" no dashboard inteiro | **Funcionou muito bem** (papel quente, títulos em serifa) |
| Montar um gráfico de barras (dimensão + métrica) | **Quase bloqueado**: o seletor de dimensão congelou a aba 3 vezes (>35 s); na 4ª tentativa, esperando ~60 s, ele abriu (ver seção 8, V1). Os gráficos acabaram criados pela IA |

## 7.2 Mapa completo do clique direito

> O app usa o clique direito em **seis** lugares. Nada na tela indica que ele existe: o estado vazio diz só "Adicione o primeiro" e nenhum botão tem dica.

| Onde | O que abre | Testado | Quem vê |
|---|---|---|---|
| Espaço vazio do canvas | **Inserir ▸** (todos os tipos, com busca) e **Colar widget** (mostra "Nada copiado" se vazio) | Sim | Só quem pode editar |
| Sobre um widget | **Ponteiro Laser** e **Editar layout** (vira "Concluir edição" em edição) | Sim | Todos veem o laser; editar só para quem pode |
| Com o Ponteiro Laser ativo | O mesmo menu, reaberto pelo overlay do laser | Pelo código (`laser-pointer-overlay.tsx:216`) | Todos |
| Célula ou seleção da **Tabela Livre** | Popover **Aparência da célula**: abas Preenchimento / Texto / Borda, alinhamento, atalhos "Cor da linha…" e "Cor da coluna…" | Sim | Quem edita o widget |
| Cabeçalho/células de **tabelas e gráficos** (aparência in-loco) | Menu **Ordem / Cor** (ordenar, cores por valor, formato de data) | Pelo código (`appearance-editing.tsx`, `widget-chart.tsx`, `record-list-table.tsx`, `entity-list-table.tsx`) | Quem edita |
| Canvas da **Tree (Root)** | **Nova branch a partir daqui**, **Abrir em destaque** (duplo-clique), **Editar texto**, **Editar anotação…**, **Copiar id do nó**, **Tornar independente**, **Excluir anotação** | Pelo código (`tree-root-view.tsx:980–1071`) | Quem edita |

Modos de desenho/posicionamento (`draw-to-create.tsx`, `place-widget-overlay.tsx`) também tratam o clique direito, mas **não os exercitei**.

### Achados do clique direito

**RC1 · O submenu "Inserir" abre espremido e quase inutilizável · P0**
- *Como é:* ao passar para "Inserir ▸" o painel do submenu aparece com ~100×80 px, com **duas barras de rolagem** e só a caixa de busca e **um** item ("Card") visíveis; os outros 19 tipos só aparecem rolando dentro dessa janelinha. Só funciona se a pessoa **digitar** o nome do tipo.
- *Causa (medida no DOM):* o submenu (224×311 px, `absolute`) é filho do menu pai, que tem `overflow-y-auto` e altura 112 px. O pai **corta** o filho. Vem do teto de altura que o `FloatingPanel` ganhou na v1.3 de `components/dashboards/appearance-editing.tsx` ("menu maior saía da tela") combinado com o flyout do `pasteMenu` em `components/dashboards/dashboard-grid.tsx:1372–1408`.
- *Sugestão:* renderizar o submenu em **portal** (`BodyPortal`, já usado na Tabela Livre) com posição calculada, em vez de filho do menu com rolagem; ou trocar por um **diálogo de busca** ("Inserir widget") com a galeria de tipos agrupada (ver B3). Esse deveria ser o caminho principal de criar widget, e hoje é o mais frágil.

**RC2 · Perto da borda direita o submenu nem aparece · P1**
- *Como é:* clicando com o direito a ~1270 px de uma tela de 1366, o menu abre, mas o submenu fica fora da área visível e nada acontece ao digitar. O código tenta espelhar para a esquerda (`alignLeft`, `dashboard-grid.tsx:1386`) só quando está a menos de 400 px da borda de uma janela de 1821 px, e a janela real aqui tinha outra largura.
- *Sugestão:* decidir o lado pelo espaço **medido** do menu (`getBoundingClientRect`), não por constante.

**RC3 · A busca do submenu nem sempre recebe o foco · P1**
- *Como é:* na 1ª vez o campo "Buscar tipo…" vinha focado; nas seguintes, não. Digitar sem foco descarta o texto sem aviso e o Enter não insere nada.
- *Sugestão:* `autoFocus` sempre que o submenu abrir.

**RC4 · Clique direito sobre um widget não oferece ações do widget · P1**
- *Como é:* sobre um widget, o menu só tem **Ponteiro Laser** e **Editar layout**. As ações que a pessoa espera ali (Editar dados, Aparência, Copiar, Excluir) estão apenas no ⋮ do cabeçalho.
- *Sugestão:* levar ao clique direito do widget as mesmas ações do ⋮ (e manter laser/layout como itens finais). É o padrão de qualquer ferramenta de design.

**RC5 · O clique direito no vazio exige achar espaço vazio · P2**
- *Como é:* com widgets grandes (a Nota nasce com ~650×340 px), quase não sobra "espaço vazio"; o clique direito cai sobre um widget e abre o menu do laser em vez do "Inserir".
- *Sugestão:* tamanhos iniciais menores (U6) e um botão "Inserir" visível no modo de edição.

**RC6 · Popover de aparência da célula é cortado na borda da tela · P1**
- *Como é:* o popover abre à direita da célula e fica pela metade: a aba "Borda" e o botão de alinhamento à direita ficam fora da tela.
- *Sugestão:* mesma regra de posicionamento por espaço medido do RC2; `FloatingMenu` já tem clamp vertical, falta o horizontal.

**RC7 · Nada ensina que o clique direito existe · P1**
- *Sugestão:** dica no estado vazio ("Clique com o botão direito para inserir"), tooltip no botão "Adicionar widget" e item "Atalhos" no ⋮ do dashboard.

## 7.3 Tudo que é personalizável no dashboard

| Nível | O que dá para personalizar | Onde | Observações de UX |
|---|---|---|---|
| **Painel** | Nome (lápis ao lado do título) | Cabeçalho | Edição direta, clara |
| | Abas (**+ Aba**, mover, nomear) | Modo de edição | O botão só aparece em edição |
| | Período global e campo de data | Barra de período | Troca atualiza a URL (`?periodo=`), bom para compartilhar; o card não diz qual período está aplicado |
| | Barra de período por aba | Botão "Mostrar barra de período nesta aba" | Comportamento diferente entre abas |
| | **Estilo e apresentação**: 5 estilos (Clássico, Editorial, Editorial escuro, Executivo, Operacional) + ajustes (cor de destaque, tipografia, papel, superfície, tinta), **Modo Apresentar** (enquadramento, entrada do slide) e **Esqueleto de slide** (rótulo, rodapé, data, número) | ⋮ | Galeria com miniaturas: **melhor painel do produto**. O botão Salvar fica no fim da rolagem |
| | **Aparência do dashboard**: fundo interno, fundo externo, formato de data, escala da fonte, "cromo dos cards" (ocultar texto de comparação e selo "Nº dia útil") | ⋮ | **Sobrepõe** o "Estilo" (ambos mexem em fundo/papel) |
| | **Área de trabalho**: largura da coluna, número de colunas do grid (120), altura da linha | ⋮ | Vocabulário técnico ("colunas do grid", "células quadradas") |
| | **Bases** e **Base manual** | ⋮ | |
| | **Acesso** por função e por pessoa | ⋮ | "Aplicar funções" e "Adicionar" são dois botões separados |
| | **Snapshots**, **Exportar PDF**, **Tela cheia**, **Apresentar** | ⋮ | |
| | **Conectar** (linhas entre widgets) | Barra, só em edição | O clique não mostrou nenhum modo ativo na tela (ver U10) |
| **Widget** | Layout: arrastar pela alça ⠿, redimensionar no canto | Modo de edição | Funciona; alça só visível em edição |
| | **Editar dados** (construtor) | ⋮ do widget | Mesmos painéis do "Novo widget" |
| | **Aparência** (cada tipo tem seções próprias; Nota: Texto, Título e borda, Nota/texto) | ⋮ | Botão "Aplicar"; sem prévia ao vivo |
| | **Copiar widget** e **Colar widget** (clique direito) | ⋮ / canvas | Não existe "Duplicar" |
| | **Adicionar página** (mescla widgets em um com paginação) | ⋮ | O nome não explica o efeito |
| | **Ocultar ao apresentar** | ⋮ | |
| | **Exportar CSV** / **Exportar registros (CSV)** | ⋮ (widgets de dados) | Duas opções com nomes quase iguais |
| | Filtros rápidos no card, busca e filtros da tabela | Dentro do widget | Não explorei todos |
| **Dentro do widget** | Nota: texto com markdown leve, cálculos `{= … }`, links; Tabela Livre: células, fórmulas, colunas/linhas, cores por célula | In-loco | Ver U8/U9 |

## 7.4 Construção de cada tipo de widget

> Legenda: ✅ testado ao vivo · 🔶 testado em parte · 📖 só pelo manual/código. O manual de construção lista **20 tipos** (seção 5 de `docs/manual-de-construcao-de-dashboards.md`).

| Tipo | Como se cria | O que se configura | Teste | Achados |
|---|---|---|---|---|
| **Nota** (post-it) | Inserir ▸ Nota (cria na hora) | Texto com markdown leve (`#`, `-`, `**`, `---`), cálculos `{=…}`, links `[rótulo](@destino)`, variantes (post-it/texto/comentário/rodapé) | ✅ | Funciona e é poderosa; ver U9 |
| **Forma** | Inserir ▸ Forma | Forma (retângulo, arredondado, elipse, losango, triângulo, seta, hexágono), texto, **atalho para widget** (clicar leva ao alvo); cores em Aparência | ✅ | Painel repete o subtítulo genérico do construtor; título "Forma" preenchido embora a forma não tenha título |
| **Linha divisória** | Inserir ▸ Linha divisória, ou desenhar | Traçado com pontas, espessura, cor | 📖 | Não testado ao vivo |
| **Imagem** | Inserir ▸ Imagem | Upload/URL, ajuste | 📖 | Não testado |
| **Card** (KPI) | Inserir ▸ Card (**abre o editor sozinho**) | 5 modos: Número (agregação), Valor de um registro (maior/menor), Ranking (Top N), Lista de valores, Fórmula; opção "Card de Data atual"; bases, dimensões, métricas, filtros, comparação | ✅ | Ver U3, U4, U7 |
| **Métrica calculada** | Visual "Métrica calculada" | Fórmula própria sobre métricas | 📖 | |
| **Calculadora** | Inserir ▸ Calculadora | Calculadora de bolso (sem dados) | 🔶 | Inserção bloqueada pelos problemas RC1–RC5; não consegui usá-la |
| **Tabela** | Adicionar widget → Tabela | Colunas, agrupamentos, filtros, opções da tabela, clique de linha (detalhe/nenhum) | 📖 | Bloqueado pelo seletor de campos (U1) |
| **Tabela Livre** | Inserir ▸ Tabela Livre | Planilha: células livres, fórmulas (`=A1+B1`, `=SOMA(A1:A10)`), colunas/linhas, papéis que podem editar, metas ligadas a indicadores | ✅ | `=A1+B1` → 30; ver U8 |
| **Barra vertical / horizontal, Linha, Pizza, Funil** | Adicionar widget → escolher o visual | Dimensões, métricas, filtros, comparação, dia útil e meta, opções avançadas | 🔶 | O fluxo parou no seletor de dimensão (U1); só vi a estrutura do formulário |
| **Filtro de período / Filtro por campo** | Inserir ▸ ou Adicionar widget | Campo de data / campo e valores; valem para o painel | 📖 | Não testados (usam o seletor de campos) |
| **Kanban / Agenda** (widget) | Adicionar widget | Base, colunas, modo, campos do card | 📖 | O kanban de página inteira foi testado na 1ª rodada |
| **Tree** | Adicionar widget | Mapa de nós, indicador, plano, ritual; visualizações Lista e Root | 📖 | Seu menu de clique direito foi mapeado só pelo código |
| **Base do Dashboard** (`base_manual`) | Adicionar widget | Lançamentos manuais no próprio painel | 📖 | |

## 7.5 Problemas encontrados ao usar

**U1 · Seletor de dimensão trava a aba, mesmo com uma base selecionada · P0**
- *Como é:* repetido 3 vezes. Na última, com a base Deals já marcada, o clique no seletor congelou a aba e foi preciso fechá-la. **Correção da seção 8:** numa 4ª tentativa, esperando cerca de 60 s sem tocar na aba, o seletor abriu e a seleção funcionou. Então o problema é **lentidão extrema** (dezenas de segundos de aba congelada), não bloqueio total, mas na prática quem clica duas vezes ou recarrega perde o trabalho.
- *Por que ainda acontece com uma base escolhida:* o construtor recebe `available: AvailableField[]` (prop, `widget-builder.tsx:406`) com **todos** os campos de todas as bases e monta `availableOptions`/`rpcFieldOptions` (linhas 1280–1291) sem restringir às bases do widget. A lista de métricas abriu (≈288 itens), a de dimensões não.
- *Sugestão:* além da virtualização do `FieldPicker` (B1), **filtrar o catálogo pelas bases escolhidas no widget** (mantendo os campos unificados/correspondentes entre elas), com um botão "Mostrar campos de outras bases".

**U2 · A busca do seletor de campos quase não filtra · P1**
- *Como é:* digitei "MRR" e **288 de 288** opções continuaram visíveis (só 64 contêm "MRR"); com "MRRx" caiu para 27. A primeira linha continuava sendo "Conversão (High)".
- *Causa:* em `components/fields/field-picker.tsx:185` o `value` do `CommandItem` junta rótulo + valor + `searchText` + grupo em uma só string; o `cmdk` usa casamento "fuzzy" por subsequência, e uma string longa contém quase qualquer 3 letras em ordem.
- *Sugestão:* passar o texto buscável em `keywords` (curto), usar um `filter` próprio (token + sem acento, "começa com" antes de "contém") ou `shouldFilter={false}` com filtragem própria; destacar o trecho achado e ordenar por relevância.

**U3 · Métrica de outra base dá "—" sem explicação · P1**
- *Como é:* o Card com a métrica "Deals · Ticket médio do MRR" e a base "Estudo de Fechamentos" salvou normalmente e mostrou só "—". Nenhum aviso diz que a métrica pertence a outra base.
- *Sugestão:* ao escolher a métrica, comparar a base dela com as bases do widget e mostrar um aviso inline com ação "Adicionar a base Deals ao widget"; e no card mostrar "Sem dados nesta base" em vez de "—".

**U4 · O painel de edição esconde o resultado · P1**
- *Como é:* ao abrir "Editar dados", o painel cobre ~55% da tela e escurece o resto; mudanças só aparecem depois de **Salvar widget** (o Card continuou mostrando 26.876 após eu escolher outra base e métrica).
- *Sugestão:* prévia ao vivo dentro do painel (ou widget destacado ao lado, sem escurecer). Já existe cálculo no servidor; basta uma prévia com debounce.

**U5 · Widgets inseridos se sobrepõem e o layout "anda" sozinho · P1**
- *Como é:* o Card nasceu **dentro** da Nota (inserido no ponto do clique), a Tabela Livre nasceu sobre o Card; mais tarde, depois de editar células, a ordem dos widgets mudou na tela (a Forma foi parar mais abaixo). Não há aviso de colisão.
- *Sugestão:* ao inserir, **empurrar** para o primeiro espaço livre; ao reorganizar, mostrar um toast "Layout reorganizado" com Desfazer.

**U6 · Tamanhos iniciais grandes demais · P2**
- *Como é:* uma Nota (post-it) nasce com ~650×340 px, a Forma com ~430×250 px e o Card com ~430×250 px, ocupando quase uma tela.
- *Sugestão:* tamanhos padrão por tipo (post-it 240×180, Card 220×140, Forma 200×120) e arrastar para definir tamanho (o app já tem `draw-to-create`).

**U7 · Abrir o editor ao criar é inconsistente · P2**
- *Como é:* Card abre o editor na hora; Nota, Forma e Tabela Livre não.
- *Sugestão:* regra única: widgets de dados abrem o editor; decorativos, não, mas com o painel mostrando "Editar" ao lado.

**U8 · Tabela Livre: edição por teclado diferente do esperado · P1**
- *Como é:* clicar numa célula e digitar **não** inseriu o valor (o `10` entrou na A1, mas `20` na B1 foi descartado duas vezes); com **duplo-clique** funciona. **Tab** não confirmou nem avançou. O comentário do código diz "clique seleciona, digitar substitui", mas na prática falhou depois da primeira célula. Fórmulas e a barra "fx" funcionam bem (`=A1+B1` = 30).
- *Sugestão:* garantir que digitar sobre célula selecionada entra em edição; Tab/Shift+Tab avançam e confirmam; Enter desce; mostrar a célula em edição com destaque.

**U9 · Nota: botão "Cálculo" sem ajuda para campos · P1**
- *Como é:* o botão **Cálculo** só insere `{=|}` e posiciona o cursor. Para usar um campo é preciso saber digitar `[`; só então aparece um autocomplete. Esse autocomplete abre **espremido** (≈55 px de altura, cortado na borda inferior do card) e começa por "Contagem de…". Um nome errado gera "Cálculo 2: Coluna desconhecida: [Soma de MRR]" no pé do card, **sem sugerir nomes válidos**. A numeração ("Cálculo 2") se refere à ordem das expressões na nota, não a algo visível.
- Além disso: **Esc descarta todo o rascunho** sem perguntar (perdi o texto digitado); o resultado "Total de registros: 8.743" **soma todas as bases** sem dizer qual base/período vale; o texto de ajuda do editor tem ~10 px.
- *Sugestão:* "Cálculo" deve abrir um **seletor** (função + campo/métrica + base), com prévia do valor, e inserir a expressão pronta; o autocomplete precisa de painel próprio com altura mínima (portal); erros devem listar 3 nomes parecidos; Esc pede confirmação se há alterações; mostrar a base/período aplicados ao lado do valor ou escolher a base na nota.

**U10 · Primeiro clique depois de Escape é "engolido" · P1**
- *Como é:* reproduzi **6 vezes**: fechar um painel/menu com Escape e clicar em seguida num botão (⋮, Conectar, Concluir, Editar) não faz nada; só o segundo clique funciona. "Conectar" parece não ter efeito, por isso não consegui avaliá-lo.
- *Sugestão:* devolver o foco ao elemento que abriu o painel ao fechar (padrão do Radix `onCloseAutoFocus`) e não prender o próximo clique no "dismiss".

**U11 · Menus e painéis ficam abertos por trás · P2**
- *Como é:* depois de abrir "Aparência" pelo ⋮ de um widget, o menu continuou aberto por trás do painel; depois de salvar o Estilo, o menu ⋮ do dashboard também seguiu aberto.
- *Sugestão:* fechar o menu de origem ao abrir um painel.

**U12 · Estilo e Aparência se sobrepõem · P2**
- *Como é:* "Estilo e apresentação" tem papel, superfície, tinta, cor de destaque e tipografia; "Aparência do dashboard" tem fundo interno, fundo externo, formato de data e escala de fonte. Quem quer mudar o fundo não sabe qual abrir.
- *Sugestão:* uma só entrada "Aparência" com duas abas (Estilo · Ajustes finos) e um botão **Restaurar padrão do estilo**.

**U13 · Alguns painéis exigem "Aplicar/Salvar", outros gravam sozinhos · P1**
- *Como é:* Nota exige Salvar; Tabela Livre grava a cada célula; Aparência do widget pede "Aplicar"; Estilo pede "Salvar" no fim da rolagem; período muda na hora. Não há padrão visível nem indicação de "alterações não salvas".
- *Sugestão:* regra única: formulários em painel têm barra fixa **Salvar/Descartar** com aviso de alterações; edição in-loco grava sozinha com "Salvo ✓".

**U14 · Cores sem valor aparecem azuis · P2**
- *Como é:* nos painéis de Aparência todo seletor de cor sem valor mostra uma amostra **azul** com "—" ao lado, o que parece uma cor escolhida.
- *Sugestão:* amostra em xadrez/cinza com "Padrão" e botão para limpar.

**U15 · 404 falso em um painel existente · P1**
- *Como é:* uma abertura do dashboard de teste mostrou "404 · Não encontrado — Este dashboard… não existe — ou você não tem acesso a ele", embora ele existisse (a lista o exibia e a abertura seguinte funcionou).
- *Sugestão:* distinguir "não encontrado" de falha momentânea (erro de rede/servidor) com botão "Tentar de novo". A página de 404 em si é clara e tem botão de saída (ponto positivo).

**U16 · Textos pequenos · P2**
- *Como é:* "1 selecionada(s)" (plural entre parênteses), subtítulo genérico "Escolha as bases, dimensões, métricas, filtros e o visual." em tipos que não têm bases (Forma, Nota), e o subtítulo da Aparência da Nota fala em "reordenar, ordenar e colorir colunas/linhas".
- *Sugestão:* textos por tipo de widget e pluralização correta ("1 selecionada" / "2 selecionadas").

## 7.6 Pontos fortes confirmados nesta rodada

- **Galeria de estilos** do dashboard (miniatura + descrição + resultado coerente no painel inteiro).
- **Cálculo com campos na Nota** funciona e aceita aritmética (`/ 2`), com formatação pt-BR (8.743; 4.371,5).
- **Validação de fórmula** na Nota aponta a expressão com erro e impede salvar.
- **Período na URL** (`?periodo=`) para compartilhar a mesma visão.
- **Tabela Livre** com barra de fórmula "fx", referências `A1` e `=SOMA(A1:A10)`.
- **Quick-create** pelo clique direito é uma ótima ideia, desde que o submenu seja corrigido (RC1).

## 7.7 Roteiro adicional (acrescenta ao 5)

**Primeiro (P0):** RC1 (submenu em portal), U1 (filtrar catálogo por base + virtualizar), U2 (busca do seletor).
**Em seguida (P1):** RC2–RC4, RC6–RC7, U3, U4, U5, U8, U9, U10, U13, U15.
**Depois (P2):** RC5, U6, U7, U11, U12, U14, U16.

## 7.8 O que continua sem cobertura

- Montar widgets de gráfico (barra, linha, pizza, funil), Tabela, Filtro de período/campo, Kanban/Agenda/Tree e Base do Dashboard **pelo construtor** (bloqueado por U1). Descritos só pelo manual e pelo código.
- Linha divisória, Imagem, Calculadora, Conectar e o menu de clique direito de tabelas/gráficos/Tree **ao vivo**.
- O ícone de ajustes à direita da barra de período (filtros rápidos do painel) e os modos Apresentar/Tela cheia.
- Mobile e modo escuro (limitação do ambiente, ver seção 2).

> **Atualização:** quase todo o que está listado acima como "sem cobertura" foi testado na seção 8.

---

# 8. Terceira rodada: widgets que faltavam, Conectar, organização do layout e IA

> Testado no dashboard `ZZ-TESTE-UI` (2 abas criadas por mim). Nada existente foi alterado.

## 8.1 Resultado por widget (agora ao vivo)

| Widget | Como criei | Resultado |
|---|---|---|
| **Calculadora** | Adicionar widget → Visual → Calculadora → Posicionar | ✅ Funciona: `7×6` mostra **42** ao vivo. Tem "Variáveis de campos" (digitar `[` no cartão) |
| **Linha divisória** | Visual → Linha divisória | ✅ Criada (traço roxo). Painel: texto, atalho para widget; "arraste o corpo ou as pontas no painel" |
| **Imagem** | Visual → Imagem (URL, ajuste, "ao clicar", texto alternativo) | ❌ **Nunca carrega imagem externa** (ver W1) |
| **Conectar** | Edição → Conectar → clique na origem, clique no destino | ✅ Cria seta curva entre widgets (ver CN1) |
| **Filtro de período** | Visual → Filtro de período | ✅ Funciona, mas conflita com a barra global (ver F1) |
| **Filtro por campo** | Visual → Filtro por campo (Base, campo de busca, campos filtráveis, "Aplicar a") | ✅ Funciona: com "Gabriella Salles", Card foi a 9.120 |
| **Kanban** (widget) | Visual → Kanban (base, colunas por campo, métrica no cabeçalho, até 3 indicadores, 4 campos extras, cor por campo) | ✅ Renderiza colunas com "Sem cards" (filtros ativos); tem CSV, Colunas, Automações, Quadro/Lista |
| **Agenda** (widget) | Visual → Agenda (base opcional, tarefas, anotações, visão inicial) | ✅ Funciona; formulário curto e claro |
| **Tree** | Visual → Tree (nós de "Histórico de um registro", Lista/Root, organização, registro fixo, o que exibir) | 🔶 Criada; sem registro mostra "Escolha um registro…" (boa orientação). Não consegui ligar o clique de uma linha |
| **Base do Dashboard** | Visual → Base do Dashboard | ✅ Tabela de lançamentos manuais com navegação por mês e "Lançar Novembro/2026" |
| **Tabela** | Visual → Tabela → "Linhas = registros individuais" | ✅ Depois de adicionar a dimensão "Fase do negócio" |
| **Barra / Pizza / Linha / Funil** | Criados pela **IA** do próprio dashboard (pedi "contagem de deals por Pipeline, Situação, mês, fase") | ✅ Renderizam; ver G1–G4 |

## 8.2 Problemas por widget

### Imagem
**W1 · O widget Imagem não consegue exibir nenhuma imagem de URL · P0**
- *Como é:* o painel diz "Link https:// direto para a imagem (png, jpg, webp, gif, svg…)". Ao posicionar, o widget mostra "Imagem indisponível — verifique a URL", mesmo com uma URL pública válida.
- *Causa (confirmada no código):* `next.config.ts:19` define `img-src 'self' data: blob:` na política de segurança (CSP), então o navegador bloqueia **qualquer** `https://` externo. O componente (`components/dashboards/image-widget.tsx`) foi feito para URL https externa, e o construtor também não oferece upload.
- *Sugestão:* ou liberar domínios no CSP (lista de permitidos configurável por organização) ou, melhor, **upload de imagem** guardado no Storage do próprio app (mesmo domínio). Enquanto isso, mostrar no construtor "Imagens externas são bloqueadas por segurança" em vez do texto atual. A mensagem de erro "verifique a URL" culpa a pessoa por um bloqueio do sistema.

### Filtros
**F1 · Filtro por widget sobrepõe a barra de período global sem aviso · P0/P1**
- *Como é:* a barra global dizia "Últimos 90 dias" e os valores eram de 90 dias (Nota 8.743; Card 2.590,69). Ao inserir o Filtro de período (padrão "Todo o período"), Nota e Card passaram para valores de **todo o período** (26.876; 1.611,27), enquanto a barra continuava escrevendo "Últimos 90 dias". Com o filtro em "Últimos 7 dias", os valores mudaram de novo (Nota 95; Card 3.943,33) e a barra global ainda dizia 90 dias.
- *Por que importa:* dois controles de período para o mesmo número, com a barra "mentindo". É o tipo de erro que leva a decisão errada.
- *Sugestão:* mostrar em cada widget afetado um selo "Período: Últimos 7 dias (filtro do painel)"; quando houver filtro de widget ativo, a barra global deve indicar "Sobrescrito por 1 filtro"; e o padrão de um novo Filtro de período deve **herdar** o período da barra global, não "Todo o período".

**F2 · Filtros em outra aba filtram esta aba sem pista · P1**
- *Como é:* os gráficos criados na "Aba 2" mostravam só 2 deals por Pipeline porque o Filtro de período (7 dias) e o Filtro por campo (Responsável = uma pessoa), ambos na Aba 1, valem para o painel inteiro. Nada na Aba 2 avisa disso.
- *Sugestão:* mostrar um chip "2 filtros ativos (Aba 1)" na barra da aba com botão "ver/limpar".

**F3 · "Novo widget" reabre com a configuração do widget anterior · P1**
- *Como é:* o formulário de Novo widget herda **título, tipo e bases** do último widget criado (ex.: abriu como "Filtro por campo" com a base Deals marcada; os títulos "Filtro periodo teste", "Kanban teste", "Agenda teste" apareceram em widgets novos). Resultado: dois filtros com o mesmo título e uma Tree chamada "Agenda teste".
- *Sugestão:* reiniciar o formulário a cada abertura (título vazio, visual padrão, bases vazias). Hoje exige limpar tudo à mão.

**F4 · O campo "Aba" do Novo widget abre na primeira aba, não na ativa · P1**
- *Como é:* estando na "Aba 2", o campo "Aba" veio com "Aba 1"; sem perceber, o widget iria para a outra aba. Também desloca todos os campos 57 px para baixo (o clique no "Visual" caía no "Aba").
- *Sugestão:* pré-selecionar a aba ativa.

### Conectar
**CN1 · Conectar não explica como se usa e as âncoras são minúsculas · P1**
- *Como é:* ao clicar em "Conectar" aparecem pontos laranja de ~8 px nas bordas dos widgets, sem nenhuma instrução. Arrastar de um ponto a outro **não** cria nada; é preciso **clicar na origem e depois clicar no destino** (descoberto lendo `connector-layer.tsx`). A linha criada tem ~2 px; clicar nela para editar (forma, cor, espessura, rótulo, excluir) não abriu o painel em duas tentativas.
- *Sugestão:* barra de dica no topo do canvas ("Clique no ponto de origem e depois no ponto de destino. Esc para sair"), âncoras de 14 px com realce ao passar o mouse, área de clique da linha de 12 px e cursor `pointer` sobre ela.

### Gráficos criados pela IA
**G1 · Pizza com códigos crus do sistema · P1** — a legenda mostra `lose`, `open`, `won` (valores internos do Bitrix), sem tradução nem rótulos de valor/percentual nas fatias.
**G2 · Barras sem rótulo de valor, só eixo 0–2 · P2** — duas barras gigantes de uma cor, sem números nas barras.
**G3 · Funil com rótulo fora da forma ("Negócios Perdidos") · P2** — o texto fica ao lado da ponta, em fonte pequena, parecendo solto.
**G4 · Chips de legenda iguais a botões · P2** — "Enterprise / Vendas" parecem botões mas são só legenda; a personalização real (ordem, cor da coluna) está no **duplo-clique** no chip (ver RC8).
**G5 · Cor sem valor mostrada como azul · P2** — "Cor da barra — Vendas" mostra uma amostra azul enquanto a barra é laranja (já em U14).

### Tabela (modo registros)
**T4 · Tabela sem colunas mostra linhas vazias e a coluna "Contagem" fica em branco · P1**
- *Como é:* recém-criada sem dimensões, mostra só o cabeçalho "CONTAGEM · *" e quatro linhas fantasma, sem mensagem. Depois de adicionar a coluna "Fase do negócio", a coluna "Contagem" continuou em branco em todas as linhas (no modo registros a métrica não se aplica).
- *Sugestão:* estado vazio "Adicione colunas em Editar dados → Dimensões" e esconder a métrica quando as linhas são registros.

**T5 · Ícone de ajustes da tabela é um filtro · P2** — o ícone de "sliders" no canto da busca abre "Nenhum filtro. Adicione um campo, operador e valor" (é filtro, não ajustes de coluna).

### Tree
**TR1 · Construtor da Tree mostra seções que não se aplicam · P1**
- *Como é:* o formulário mantém "Bases de dados", "Dimensões", "Métricas" e "Filtros" além de "Tree (segue o clique)". "Registro fixo" pede um **ID cru** de registro. "O que exibir" tem duas caixas rotuladas **"Tarefa"**, sem diferença visível, além de Comentário e Alteração.
- *Sugestão:* esconder as seções de dados não usadas; escolher o registro fixo por busca (nome da empresa), não por ID; diferenciar os dois "Tarefa" (ex.: "Tarefa avulsa" e "Tarefa da série").

### Seletor de campo
**V1 · Seletor de dimensão: lento por dezenas de segundos, depois abre · P0** — ver correção em U1. Na tentativa de sucesso a lista mostrou "Recentes: Fase do negócio", "Campos comuns: -Data da assinatura-…" e o botão de busca "Buscar campo ou código (UF_CRM…)". A lentidão é a mesma já explicada (lista inteira no DOM).
**V2 · No Filtro por campo, o seletor abre rápido (lista menor) · ponto positivo**, o que mostra que é possível a mesma tela ser rápida quando renderiza menos itens.

## 8.3 Organizar widgets: a experiência

> Tarefa: arrumar 9 widgets sobrepostos (2 filtros, Card, Nota, Calculadora, Forma, Tabela Livre, Imagem, Kanban) em linhas.

**Como funciona hoje:** o grid é 100% manual (`compactType={null}`, `allowOverlap`, `components/dashboards/dashboard-grid.tsx:1611–1618`): você arrasta pela alça ⠿, redimensiona no canto e solta onde quiser. Não há botão "Organizar", alinhar, distribuir, nem guias de encaixe.

**O que aconteceu:**
1. Consegui montar uma linha de topo (Filtro por campo, Filtro de período, Card) com arrastar + redimensionar. Cada alça de redimensionar mede ~8 px.
2. **Os widgets se mexem sozinhos.** Depois de mover uma peça, outras já arrumadas se deslocaram (a Nota desceu ~120 px; ao mover a Calculadora os filtros que eu tinha alinhado trocaram de lugar), apesar de o código dizer que "nada se move durante o gesto".
3. **Widget coberto não pode ser pego**: a Forma ficou sob a Tabela Livre, e o arraste só selecionou texto da página. Não existe "trazer para frente / enviar para trás" nem lista de camadas.
4. **O arraste só alcança a janela visível**: para mover algo para baixo é preciso soltar, rolar a página e arrastar de novo (sem auto-rolagem).
5. **Tamanhos padrão grandes** (~650×340 px) fazem 9 widgets ocuparem mais de duas telas; a janela de 1366 px mostra ~2 widgets por vez.
6. **Sem guias nem encaixe visual**: ao subir a Calculadora ela passou por cima dos filtros; só percebi depois.
7. **Desfazer (↶) ajuda pouco**: reverteu a última ação (a Calculadora voltou), mas não os deslocamentos automáticos dos outros widgets.
8. **No estilo Editorial os widgets não têm borda**, então sobreposições viram texto em cima de texto e não se enxerga onde um widget termina.
9. **Posicionar automaticamente funciona bem**: em "Posicionar" apertar **Esc** coloca o widget no primeiro espaço livre embaixo, sem sobrepor. Foi a melhor parte da experiência.

**Sugestões:**
- Botão **"Organizar"** no modo edição (compactar para cima, alinhar à grade, distribuir em linhas) com Desfazer.
- **Guias de alinhamento e encaixe** (linhas magnéticas ao passar por bordas de outros widgets) e **realce do widget sob o cursor**.
- Alça de redimensionar de 16 px visível, e **"trazer para frente / enviar para trás"** (também no menu do widget).
- **Auto-rolagem** ao arrastar perto da borda da janela e **mini-mapa** ou zoom do canvas.
- Seleção múltipla (Shift) e mover em conjunto.
- Tamanho inicial por tipo (ver U6) e **não deslocar** widgets já posicionados: mostrar o destino fantasma antes de soltar.

## 8.4 Abas do dashboard

**AB1 · Criar e nomear abas · P2**
- *Como é:* "+ Aba" cria "Aba 1" com um campo de renomear que **não vem selecionado**; digitar "Dados" resultou em **"Aba 2Dados"**. Cada aba tem bolinha de cor e **x** de excluir logo ao lado do nome (sem confirmação visível). Ao criar a primeira aba, todos os widgets existentes foram para ela.
- *Sugestão:* selecionar o texto ao abrir o renomear, confirmar com Enter e pedir confirmação ao excluir uma aba com widgets.

## 8.5 IA do dashboard (Editar ▸ IA)

**IA1 · Funciona e é visível, mas lenta e sem progresso · P1**
- *Pontos fortes:* painel não modal (a página continua visível), conversa salva, "Aplicar automaticamente", **Desfazer edição da IA** e **Recomeçar**; avisa claramente a sobrecarga do modelo ("gemini-3.8-flash está sobrecarregado (429). Tentando gemini-3.7-flash…"); o primeiro pedido criou 4 gráficos corretos na aba pedida.
- *Problemas:*
  - O 1º pedido levou **~2 minutos** só com "Gerando com IA…", sem tempo decorrido nem etapas.
  - O 2º pedido falhou após **~4 minutos** com a mensagem técnica *"A IA não conseguiu gerar um JSON válido após algumas tentativas. Revise o resumo e ajuste/importe manualmente. • "dashboard.name" é obrigatório."* — texto de desenvolvedor que a pessoa não consegue agir.
  - O raciocínio do modelo aparece **em inglês** ("Clarifying Record Source…", "Confirming Data Connections…") numa interface em português.
  - Com "Aplicar automaticamente" marcado, o resultado entra no dashboard sem prévia.
- *Sugestão:* barra de progresso com tempo decorrido e botão Cancelar; mensagem de erro em linguagem comum ("Não consegui montar isso. Tente descrever só um widget por vez") com botão "Tentar de novo"; esconder ou traduzir o raciocínio (ou rotular "Raciocínio do modelo (inglês)"); prévia antes de aplicar por padrão.

## 8.6 Cliques direitos, agora completos

| Local | O que tem | Observação |
|---|---|---|
| Canvas vazio | Inserir ▸ / Colar widget | Corrigir submenu (RC1) |
| Widget (qualquer, em leitura ou edição) | Ponteiro Laser, Editar layout / Concluir edição | Sem Editar dados/Copiar/Excluir (RC4) |
| **Barra do gráfico** (testado) | **O mesmo menu** Laser/Layout; o tooltip do dado fica sobreposto ao menu | Nada de cor/ordem no clique direito |
| **Linha/cabeçalho da tabela** (testado) | **O mesmo menu** Laser/Layout | Idem |
| **Legenda do gráfico / cabeçalho da tabela: DUPLO-CLIQUE** (testado) | **Ordem** (Crescente, Decrescente, Maior→menor, Menor→maior) e **Aparência › Coluna** (cor) | **RC8**: recurso poderoso, sem nenhuma pista visual (a legenda parece estática) |
| Célula da Tabela Livre | Popover Aparência da célula | Cortado na borda (RC6) |
| Tree (Root) | Nova branch, Abrir em destaque, Editar texto/anotação, Copiar id, Tornar independente, Excluir anotação | Só pelo código; sem registro a Tree não renderiza |

**RC8 · A personalização in-loco de tabelas e gráficos está escondida em duplo-clique · P1** — o clique direito (o gesto esperado) mostra só laser/layout. Sugestão: mostrar no clique direito do cabeçalho/legenda o mesmo menu Ordem/Aparência e desenhar um ícone ⋯ ao passar o mouse no cabeçalho.
**RC9 · Esc nem sempre fecha popovers · P2** — o popover de cor ("Cor da barra — Vendas") não fechou com Esc e ficou aberto por trás da navegação seguinte.

## 8.7 Ícone de ajustes da barra de período

**BP1 · Popover estreito e com rolagem nos dois sentidos · P2**
- *Como é:* o ícone ao lado direito da barra abre **Período padrão**, **Campo de data primário (visível)** e **Campo de data por base** (um seletor por base, rótulos cortados "Geral · Data de f…", com barras de rolagem vertical e horizontal num popover de ~190 px).
- *Sugestão:* abrir como painel lateral (como Aparência) ou popover largo com a tabela "Base → campo de data"; explicar a diferença entre "Período padrão" e o que está selecionado (o painel mostra "Todo o período" como padrão enquanto a barra mostra "Últimos 90 dias").

## 8.8 Roteiro adicional (acrescenta ao 5 e ao 7.7)

**P0:** W1 (Imagem não funciona), F1 (filtro de widget vs barra global), RC1, U1/V1.
**P1:** F2, F3, F4, CN1, T4, TR1, RC8, IA1, organização (8.3: botão Organizar, guias, camadas, não deslocar).
**P2:** G1–G5, T5, AB1, RC9, BP1.

## 8.9 O que ainda não foi coberto

- **Menu de clique direito da Tree ao vivo**, por não conseguir ligar o clique de uma linha da tabela a ela (só código).
- **Opções avançadas** de widget (Comparação, Dia útil e meta), **Aparência por tipo** em gráficos e Tabela, e **Automações** do Kanban de widget.
- **Modo Apresentar, Tela cheia, Snapshots públicos, mobile e modo escuro** (limitações do ambiente ou fora do pedido).

---

# 9. Status das correções (branch `fix/ux-ui-auditoria-2026-11-28`)

> Aplicadas em 28/11/2026. Verificação: `eslint` limpo, `tsc --noEmit` limpo e `vitest` (3.054+ testes; três arquivos mostraram timeouts de 5 s só na execução completa em paralelo e passam isolados — flakiness de carga já existente).
> **Não houve commit nem push**: as mudanças estão no working tree do branch.

**Correções às afirmações deste relatório (o código desmentiu):** (1) a exclusão de aba **já** pede confirmação (AB1); (2) a tabela de Registros **já** abria o detalhe com duplo-clique na linha — o que faltava era um clique simples no nome, agora existente.

## Aplicado

| Item | O que mudou |
|---|---|
| B1 / V1 / U2 / U1 | `components/fields/field-picker.tsx`: lista limitada a 60 itens por vez ("Mostrar mais"), `title` nativo no lugar de um Tooltip por item, **busca própria** (todos os termos como substring, sem acento, ordenada por relevância), abre já na base do widget (`PreferredFieldChipsContext`, alimentado por `widget-builder.tsx`). Testes novos em `components/fields/field-picker.test.ts` |
| RC1 | Já corrigido no commit anterior `4b178ff` (overflow-visible no painel) |
| RC2 / RC6 | `FloatingPanel` mede o próprio tamanho (ResizeObserver) em vez de constantes 240×220; a decisão de abrir o submenu à esquerda usa a largura real |
| RC3 | O clique em "Inserir" **abre** (antes alternava e fechava o submenu que o hover tinha aberto) |
| RC4 | Clique direito sobre um widget ganhou **"Opções do widget…"** (abre o ⋮ do widget) |
| RC7 / D2 | Estado vazio do dashboard explica "Adicionar widget" e o clique direito |
| F1 | Filtro de período novo herda o período da barra global (`?periodo=`) e o widget avisa "Vale no lugar da barra de período…" |
| F3 / F4 | "Novo widget" reabre **limpo** (wrapper remonta após criar) e o campo Aba abre na aba ativa |
| B4 / U16 | Botão "Criar widget" (+ dica de posicionamento); descrição do painel por tipo de widget; "1 selecionada" / "N selecionadas" |
| G8 | Painel do construtor deixou o fundo cinza (`bg-muted`) e segue o padrão dos demais |
| W1 | **Corrigido por UPLOAD** (28/11/2026, decisão do dono do produto) — o widget Imagem não usa mais URL: o construtor tem "Enviar imagem" (PNG/JPG/WebP/GIF, até 2 MB), o arquivo vai para um bucket privado e é servido pela própria origem (migração `0157`), inclusive no link público de snapshot. O CSP **não** foi aberto (`img-src` voltou a `'self' data: blob:`), então não há risco de pixel de rastreio. Widgets antigos por link mostram "Imagem por link não é mais exibida — clique para enviar o arquivo" |
| G1 | Tokens `--text-2xs` 10→11 px e `--text-micro` 11→12 px (toda ajuda que usa a escala fica ≥ 11/12 px) |
| G3 | Botão do menu 24→32 px; links da trilha com mais altura; caixas de seleção com área de clique +8 px |
| G4 | `NarrowScreenNotice`: aviso fixo abaixo de 1024 px (dispensável por sessão) |
| G5 | Menu ☰ em vez de ⋮; "← Voltar" com rótulo fixo (destino no tooltip) e **sempre à esquerda**; "Workspace" → "Painéis"; "Área de trabalho" → "Grade e densidade"; trilha de `/registros` agora "Dados / Registros" |
| G6 | `InlineValidation`: troca o balão nativo por mensagem inline sob o campo (`aria-invalid`) em todos os formulários do app |
| G7 / H5 | Criar dashboard leva ao painel criado (como o kanban já fazia) |
| G9 | Fixar usa alfinete **preenchido** (fixado) × vazado (não fixado) em vez de alfinete riscado |
| T1 / T3 | Tarefas: cabeçalhos por prazo (Atrasadas · Hoje · Próximos 7 dias · Depois · Sem prazo · Concluídas) com contagem, **100 por vez** + "Mostrar mais", aviso "Há N tarefas no total; esta tela carrega as primeiras 500". `lib/tasks/due-groups.ts` + testes |
| R1 | Registros: **nome clicável** (1 clique abre o detalhe) e colunas de seleção/nome/Editar **fixas** ao rolar |
| R2 | Menu **Gerenciar** (Bases, Campos desta Base, Novas bases de Sync, Base manual, Log, Lixeira) no lugar de 6 botões |
| LG1 | Log: coluna "Registros" ("0 novos · 113 atualizados") e "Sem erros" no Detalhe |
| S1 | Conta: "Mostrar senhas" |
| C2 | Formulário de campo: "não é sincronizado com o Bitrix", "Ordem de exibição" e dicas de papel (nenhum marcado = só administradores) |
| P1 | Mapeamentos: o motivo do botão apagado fica escrito ao lado |
| CN1 | Conectar: dica na tela, âncoras maiores (16 px) e área de clique da linha 18 px |
| U3 | Aviso "Esta métrica é da base X, que não está no widget" com botão "Incluir a base no widget" |
| U6 | Tamanhos iniciais menores (Nota, Card, Forma, Imagem, filtros) |
| U9 | Esc/Cancelar na Nota pede confirmação quando há alterações |
| U14 | Cor sem valor aparece em xadrez ("Padrão"), não azul |
| AB1 | Renomear aba seleciona o texto (digitar substitui) |
| D1 (parcial) | Menu ⋮ do dashboard agrupado em Exibir · Visual · Dados · Compartilhar; "Aparência do dashboard" virou "Fundo, data e fonte" (a separação Visualizar × Editar fica pendente) |
| G2 | Papéis de cor, tipografia, alvos de clique e demais regras documentados em [`convencoes-de-ui.md`](./convencoes-de-ui.md) |
| TR1 | Tree: Dimensões/Métricas escondidas; "Tarefa" × "Tarefa da sequência"; texto do "Registro fixo" explicado |
| U15 | `dashboards/[id]/page.tsx`: erro da CONSULTA do board (rede/timeout) agora sobe para o `error.tsx` ("Tentar novamente") em vez do 404 falso; só "sem dado e sem erro" segue 404 |
| U10 / U11 / RC9 | Os 3 menus ⋮ que abrem painéis (dashboard, widget, "Editar") passaram a `DropdownMenu modal={false}`: o modo modal deixava `pointer-events:none` no body ao abrir um painel a partir do item (clique "engolido" e menu aparentando aberto por trás). **Não verificado ao vivo** |
| G1 (pizza) | Situação (`stage_semantic`) sai como "Aberto / Ganho / Perdido" nos rótulos do gráfico (engine, só o rótulo; filtros seguem no código) |
| O2 | Agenda: até 3 itens por dia no mês e "+N mais" / "Mostrar menos" (a semana mostra tudo) |
| O3 | Agenda: aviso "Filtro ativo: Nome · Ver todos" quando responsável/operação estão filtrando |
| B3 | Seletor "Visual" agrupado: Gráficos · Números e tabelas · Elementos de layout · Filtros · Avançados (`VISUAL_TYPE_GROUPS`, exaustivo por tipo) |
| F2 | Selo com ícone de filtro e contagem nas abas que contêm Filtro de período/campo (valem para o painel inteiro) |
| H1 | Painéis: abre em Lista quando há mais de 12 e ninguém escolheu o formato (escolha do usuário/org sempre vence) |
| O1 | Hub de Operação: número em 18 px e a cor tem significado dito no tooltip (atenção/atraso) |
| LX1 / S2 / T5 / BS1 / K3 / SY1 | Lixeira vazia com `EmptyState`; "Não agrupar (usa o próprio nome)"; ícone de filtro (funil) na tabela; tooltips nas ações de Bases (a confirmação de excluir **já existia**); coluna vazia do kanban com "arraste um card para cá"; triagem de Sync com skeleton e "Tentar de novo" |
| TR1 (registro fixo) | Tree: o "Registro fixo" é uma busca de registro por nome (`RecordSearchCombobox` com `onChange`), não um id cru |
| C1 / C3 | Campos: as ~15 abas de base viraram **um seletor de Base pesquisável** (com contagem, agrupado por pasta); cabeçalhos "Nos seletores" e "Papéis com acesso" ("—" virou "Todos"); Chave em cinza discreto; a aba de `/campos` vive na URL (`?aba=moedas`) |
| BP1 | Popover de ajustes da barra de período: 34 rem de largura, sem rolagem horizontal, rótulo de base legível e explicação "Período padrão × última escolha" |
| RC8 / G4 | Ícone ⋯ ao passar o mouse no cabeçalho da tabela e em cada chip de legenda: abre o MESMO menu de Ordem/Cor do duplo-clique |
| G3 | Funil: nome da etapa em fonte ≥ 12 px e peso médio |
| K1 | Kanban: barra enxuta (modo, período, "Configurar quadro", Novo registro); Exportar, Colunas, Métricas, Automações, IA e Aparência vivem no painel recolhível "Configurar quadro" |
| U12 | "Estilo e apresentação" e "Fundo, data e fonte" ganharam link cruzado ("Só quer mudar o fundo…? Ajustes finos →" / "Quer trocar a linguagem visual inteira? →"); o sheet de ajustes finos deixou de se chamar "Aparência do dashboard" |
| 8.3 | Botão **Organizar** no modo edição (compacta para cima sem mexer em colunas/tamanhos, resolve sobreposições, Desfazer ↶; lógica pura em `lib/dashboards/compact-layout.ts` + teste) |
| M1 / M2 | Remuneração: barra Salvar/Criar plano **fixa** no rodapé, aviso "pesos não somam 100%" só depois da primeira entrada, largura mínima nos cabeçalhos da grade e do cartão (não corta "Valo…") |
| BM1 | Base manual: coluna do período fixa (sticky) na rolagem horizontal |
| U9 (parcial) | Erro "Coluna desconhecida: [X]" agora sugere até 3 nomes parecidos (`suggestSimilarLabels`, com teste) |
| U4 / B2 | **Prévia ao vivo** no construtor (opt-in "Ver prévia ao vivo"): gráficos, KPI e tabela agregada mostram o resultado no próprio painel, com o período e os filtros do dashboard, sem gravar. Servidor: `previewWidgetDraft` + `scopeForDraftWidget` (widget-scope, invariante 12); o rascunho sai do MESMO `save()` (`previewSink`) |
| D1 | Visualizar × Editar: fora do modo edição o cabeçalho mostra "Editar" + ⋮; "Adicionar widget" só na edição (ou com o painel vazio) e Desfazer/Refazer só quando há algo a desfazer |
| 8.3 (camadas, guias, auto-rolagem) | "Trazer para frente / Enviar para trás" no clique direito (modo edição; `settings.layer` −3..3, `saveWidgetLayer` regrava só a chave); guias de alinhamento ao arrastar/redimensionar (`lib/dashboards/align-guides.ts`); auto-rolagem perto da borda durante o gesto (`lib/dashboards/drag-autoscroll.ts`) |
| G2 | Gráfico de barras NOVO nasce com o valor na barra (`dataLabels.show`); widgets existentes não mudam |
| K4 | Kanban NOVO mostra responsável e valor no card; as ações rápidas ("+tarefa", "+comentário") aparecem ao passar o mouse/com foco |
| T4 | Tabela agregada sem dimensões: aviso no modo edição "a tabela mostra só o total — adicione colunas em Editar dados → Dimensões" |
| M1 (passos) | Editor de plano com barra de passos fixa no topo (1 Plano · 2 Indicadores · 3 Comissões · 4 Total e revisão), além da barra de ação fixa |
| BM1 (invertida) | Base manual: botão "Uma linha por métrica" troca linhas e colunas da grade (mesmas células editáveis) |
| U9 (seletor) | Nota: "Cálculo" abre um seletor de métrica/campo e insere `{= [Nome] }` pronto; a lista de autocompletar ganhou espaço próprio (não é mais cortada na borda) |
| U13 | Estilo e apresentação: "Alterações não salvas" + confirmação ao fechar com alteração e Salvar fixo no rodapé; Nota: aviso "Não salvo" |
| H1 | Prévias da home já carregam sob demanda (IntersectionObserver em `dashboard-preview.tsx`) — confirmado no código |
| IA1 | IA: tempo decorrido + aviso de duração, rótulo "Raciocínio do modelo (pode vir em inglês)", erro em linguagem comum com "Detalhes técnicos" recolhidos |
| 8.3 (seleção múltipla) | Modo edição: **Shift+clique** junta widgets num grupo (contorno na cor de destaque + contador acima do canvas, Esc limpa); arrastar um membro leva o grupo pelo mesmo deslocamento, limitado para nenhum membro sair do canvas, e os vizinhos abrem espaço como num drop comum (`lib/dashboards/group-move.ts` + teste; `resolveDropCollisions` aceita vários fixos) |
| 8.3 (mini-mapa) | Modo edição com canvas maior que a tela: **mini-mapa** no canto (widgets, grupo selecionado e a janela visível); clicar ou arrastar no mapa leva a vista até lá; recolhível (`canvas-minimap.tsx`) |
| M1 (passos que travam) | Plano NOVO vira assistente: uma seção por vez, "Próximo" só libera com o passo resolvido ("Para seguir: …"), passos adiante travados e ✓ nos concluídos; "Criar plano" só no último passo. A trava usa a MESMA régua do save (`factorsError`/`buildCommissions`). Plano existente segue com tudo visível, e o passo com pendência fica marcado |
| U13 (Fundo e Aparência) | "Fundo, data e fonte" e a Aparência do widget: "Alterações não aplicadas" ao lado do Aplicar (fixo no rodapé), Aplicar desligado sem alteração e confirmação ao fechar com alteração. No Fundo, descartar volta o rascunho ao que está gravado (o estado vive no menu e não remonta) |
| G2 (gráficos existentes) | Barra vertical/horizontal SEM escolha de rótulo gravada mostra o valor na barra (`effectiveDataLabels`, leitura — nada é regravado); quem desligou em Aparência segue desligado, e os demais tipos não mudam |

## Ainda não aplicado (por tamanho ou por exigir decisão de produto)

- **Grade (8.3):** zoom do canvas. O destino fantasma já existe (placeholder do grid) e o "não deslocar" é decisão de design: o drop empurra o vizinho o mínimo para não sobrepor (§3.4 do manual). Seleção múltipla vale para MOVER; redimensionar e excluir seguem um widget por vez.
- **Remuneração (M1):** o assistente trava por passo, mas o editor continua um componente único (~2.000 linhas); dividir em telas separadas pede refatoração própria.

**Verificação:** typecheck, ESLint e testes (Vitest). A verificação no navegador desta rodada está registrada abaixo, na entrega.

## Decisões suas

- Nenhuma pendente. W1 (imagem externa) foi resolvido em 28/11/2026 com upload de arquivo (migração `0157`); o CSP segue fechado.
