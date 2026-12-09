-- Versão: 1.0 | Data: 08/12/2026
-- 0158 — GRUPO "OU" nos filtros dos RPCs de widget (predicado de sub-base).
--
-- Até aqui toda lista de filtros era um E puro. O recorte de uma SUB-BASE
-- precisa de "Fonte em (A,B) E (Aceito = Sim OU Etapa = Lead Qualificado)".
-- O engine manda isso como UM filtro {field:'@or', op:'or', value:[alts]} (só
-- o predicado de sub-base o produz — lib/widgets/or-filter.ts).
--
-- Como entra no laço: o grupo é ACHATADO antes do laço de filtros — cada
-- alternativa passa pelo MESMO laço (todos os operadores e ramos — núcleo,
-- custom, unified, match, @bucket — valem dentro do grupo sem ser duplicados),
-- marcada com `__or_tag`. As partes de WHERE que uma alternativa marcada gerar
-- são recolhidas em v_or_parts em vez de irem para o E; depois do laço cada
-- grupo vira UMA parte `(alt1 or alt2 ...)`, com o pass-through por fonte do
-- próprio grupo (_widget_wrap_record_types). Alternativa que não gera predicado
-- (ex.: @bucket vazio) casa tudo ⇒ o grupo não filtra. Um nível só: grupo
-- dentro de grupo é recusado.
--
-- Sem grupo '@or' no payload o SQL gerado é BYTE-IDÊNTICO ao da 0153.
--
-- Invariante 1: o par run_widget_query / run_widget_query_snapshot é recriado
-- JUNTO a partir da 0153, com as MESMAS linhas acrescentadas nas duas
-- (fiscalizado por tests/rpc-parity.test.ts). Idempotente.

create or replace function public.run_widget_query(
  p_source text,
  p_dimensions jsonb default '[]'::jsonb,
  p_metrics jsonb default '[]'::jsonb,
  p_filters jsonb default '[]'::jsonb,
  p_correspondences jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_allowed_cols text[] := array[
    'title',
    'record_type','source_system','owner_user_id','pipeline','stage','stage_semantic',
    'temperature','sale_type','channel','currency','closed','value','mrr',
    'responsible_id','operation_id','related_lead_id','lead_time_days',
    'closed_at','opened_at','source_created_at','source_modified_at',
    'created_at','updated_at','last_synced_at'
  ];
  v_num_cols  text[] := array['value','mrr','lead_time_days'];
  v_date_cols text[] := array[
    'closed_at','opened_at','source_created_at','source_modified_at',
    'created_at','updated_at','last_synced_at'
  ];
  v_select_parts text[] := array[]::text[];
  v_group_parts  text[] := array[]::text[];
  v_where_parts  text[] := array[]::text[];
  v_item jsonb;
  v_field text; v_transform text; v_agg text; v_alias text; v_week_mode text;
  v_expr text; v_op text; v_val jsonb; v_base text;
  -- Fontes-alvo do filtro (pass-through): array jsonb de record_types.
  v_rts jsonb;
  -- Grupo OU (0158): filtros achatados + partes de WHERE de cada alternativa.
  v_flat jsonb;
  v_or_tag text;
  v_or_len int := 0;
  v_or_parts jsonb := '{}'::jsonb;
  v_sql text; v_result jsonb; v_idx int;
  -- Fase 12: mocks de Data Reunião (0051) só entram em consultas que
  -- referenciam uma das duas chaves do campo (lead/negócio).
  v_mock_params text;
  v_include_mocks boolean := false;
begin
  if p_source is distinct from 'records' then
    raise exception 'Fonte não suportada: %', p_source;
  end if;

  -- ===== Regra dos mocks (Fase 12) =====
  -- Referência direta em dimensões/métricas/filtros (inclui o byType do
  -- @period e o field do @bucket, que viajam dentro de p_filters)...
  v_mock_params := coalesce(p_dimensions::text, '')
    || coalesce(p_metrics::text, '') || coalesce(p_filters::text, '');
  v_include_mocks :=
    v_mock_params like '%bitrix_uf_crm_1743441331%'
    or v_mock_params like '%bitrix_uf_crm_67eacefcccd98%';
  -- ...ou indireta, via campo unificado REFERENCIADO cuja correspondência
  -- contenha uma das chaves de Data Reunião.
  if not v_include_mocks then
    declare
      v_ck text;
      v_carr jsonb;
    begin
      for v_ck, v_carr in
        select key, value from jsonb_each(coalesce(p_correspondences, '{}'::jsonb))
      loop
        if position('unified:' || v_ck in v_mock_params) > 0
           and (v_carr::text like '%bitrix_uf_crm_1743441331%'
                or v_carr::text like '%bitrix_uf_crm_67eacefcccd98%') then
          v_include_mocks := true;
          exit;
        end if;
      end loop;
    end;
  end if;
  if not v_include_mocks then
    -- `::text` explícito: literal sem tipo à direita de || vira array e quebra.
    v_where_parts := v_where_parts || 'not is_mock'::text;
  end if;

  -- ===== Lixeira (0121) =====
  -- Registro na lixeira (soft delete) fica fora de TODA consulta de widget.
  -- No snapshot o predicado é NO-OP deliberado: snapshot_records.deleted_at
  -- é sempre null (a CAPTURA já exclui a lixeira e não copia a coluna) —
  -- espelhado mesmo assim para manter a paridade byte a byte.
  v_where_parts := v_where_parts || 'deleted_at is null'::text;

  -- ===== Dimensões =====
  v_idx := 0;
  for v_item in select value from jsonb_array_elements(coalesce(p_dimensions, '[]'::jsonb))
  loop
    v_idx := v_idx + 1;
    v_field := v_item->>'field';
    v_transform := coalesce(v_item->>'transform', 'none');
    v_week_mode := coalesce(v_item->>'weekMode', 'restricted');
    if v_field is null then raise exception 'Dimensão sem "field"'; end if;

    if v_field = '@rate_date' then
      if v_transform in ('day','week','month','quarter','year') then
        -- 0085: trunc no dia de Brasília (coalesce de timestamptz → overload).
        v_expr := format(
          'date_trunc(%L, public._widget_local_ts(coalesce(closed_at, opened_at, source_created_at)))',
          v_transform
        );
      elsif v_transform = 'none' then
        v_expr := 'coalesce(closed_at, opened_at, source_created_at)';
      else
        raise exception 'transform "%" não suportado para @rate_date', v_transform;
      end if;
    elsif v_field like 'unified:%' then
      -- Campo unificado: sem transform usa o coalesce textual; com transform de
      -- data, os membros já saem como timestamp no dia de Brasília
      -- (_widget_col_date_expr 0085) — NÃO embrulhar de novo.
      if v_transform = 'none' then
        v_expr := public._widget_unified_expr(substring(v_field from 9), p_correspondences, false);
      else
        v_base := public._widget_unified_date_expr(substring(v_field from 9), p_correspondences);
        if v_transform in ('day','week','month','quarter','year') then
          v_expr := format('date_trunc(%L, %s)', v_transform, v_base);
        elsif v_transform = 'weekday' then
          v_expr := format('extract(isodow from %s)::int', v_base);
        elsif v_transform in ('month_name','month_year') then
          v_expr := format('date_trunc(%L, %s)', 'month', v_base);
        elsif v_transform = 'week_year' then
          v_expr := format('date_trunc(%L, %s)', 'week', v_base);
        elsif v_transform = 'week_month' then
          if v_week_mode = 'full' then
            v_expr := format('date_trunc(%L, %s)', 'week', v_base);
          else
            v_expr := format('greatest(date_trunc(%L, %s), date_trunc(%L, %s))',
              'week', v_base, 'month', v_base);
          end if;
        else
          raise exception 'transform inválido: %', v_transform;
        end if;
      end if;
    elsif v_field like 'match:%' then
      -- Campo do registro casado: subconsulta escalar (aceita transform de data).
      v_base := public._widget_match_expr(substring(v_field from 7), false);
      if v_transform <> 'none' then
        -- 0085: a subconsulta é tipada pela coluna do parceiro (timestamptz
        -- núcleo / text custom) — o overload resolve o dia de Brasília.
        v_base := format('public._widget_local_ts(%s)', v_base);
      end if;
      if v_transform = 'none' then
        v_expr := v_base;
      elsif v_transform in ('day','week','month','quarter','year') then
        v_expr := format('date_trunc(%L, %s)', v_transform, v_base);
      elsif v_transform = 'weekday' then
        v_expr := format('extract(isodow from %s)::int', v_base);
      elsif v_transform in ('month_name','month_year') then
        v_expr := format('date_trunc(%L, %s)', 'month', v_base);
      elsif v_transform = 'week_year' then
        v_expr := format('date_trunc(%L, %s)', 'week', v_base);
      elsif v_transform = 'week_month' then
        if v_week_mode = 'full' then
          v_expr := format('date_trunc(%L, %s)', 'week', v_base);
        else
          v_expr := format('greatest(date_trunc(%L, %s), date_trunc(%L, %s))',
            'week', v_base, 'month', v_base);
        end if;
      else
        raise exception 'transform inválido: %', v_transform;
      end if;
    elsif v_field like 'custom:%' then
      v_expr := format('(custom_fields ->> %L)', substring(v_field from 8));
    elsif v_field = any(v_allowed_cols) then
      if v_transform <> 'none' then
        if not (v_field = any(v_date_cols)) then
          raise exception 'transform "%" exige coluna de data', v_transform;
        end if;
        -- 0085: transforms de data do núcleo no dia de Brasília.
        if v_transform in ('day','week','month','quarter','year') then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', v_transform, v_field);
        elsif v_transform = 'weekday' then
          v_expr := format('extract(isodow from public._widget_local_ts(%I))::int', v_field);
        elsif v_transform in ('month_name','month_year') then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'month', v_field);
        elsif v_transform = 'week_year' then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'week', v_field);
        elsif v_transform = 'week_month' then
          if v_week_mode = 'full' then
            v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'week', v_field);
          else
            v_expr := format(
              'greatest(date_trunc(%L, public._widget_local_ts(%I)), date_trunc(%L, public._widget_local_ts(%I)))',
              'week', v_field, 'month', v_field
            );
          end if;
        else
          raise exception 'transform inválido: %', v_transform;
        end if;
      else
        v_expr := format('%I', v_field);
      end if;
    else
      raise exception 'Coluna de dimensão não permitida: %', v_field;
    end if;

    v_alias := 'dim_' || v_idx;
    v_select_parts := v_select_parts || format('%s as %I', v_expr, v_alias);
    v_group_parts  := v_group_parts || v_expr;
  end loop;

  -- ===== Métricas =====
  v_idx := 0;
  for v_item in select value from jsonb_array_elements(coalesce(p_metrics, '[]'::jsonb))
  loop
    v_idx := v_idx + 1;
    v_field := v_item->>'field';
    v_agg := lower(coalesce(v_item->>'agg', 'count'));
    if v_agg not in ('sum','count','avg','min','max') then
      raise exception 'Agregação inválida: %', v_agg;
    end if;
    v_alias := 'metric_' || v_idx;

    if v_agg = 'count' then
      -- nullif(expr, ''): string vazia conta como "não preenchido" (0049).
      if v_field is null or v_field = '*' then
        v_expr := 'count(*)';
      elsif v_field like 'unified:%' then
        v_expr := format('count(nullif(%s, %L))', public._widget_unified_expr(substring(v_field from 9), p_correspondences, false), '');
      elsif v_field like 'match:%' then
        v_expr := format('count(nullif(%s, %L))', public._widget_match_expr(substring(v_field from 7), false), '');
      elsif v_field like 'custom:%' then
        v_expr := format('count(nullif(custom_fields ->> %L, %L))', substring(v_field from 8), '');
      elsif v_field = any(v_allowed_cols) then
        v_expr := format('count(%I)', v_field);
      else
        raise exception 'Coluna de métrica não permitida: %', v_field;
      end if;
    else
      if v_field like 'unified:%' then
        v_expr := format('%s(%s)', v_agg, public._widget_unified_expr(substring(v_field from 9), p_correspondences, true));
      elsif v_field like 'match:%' then
        v_expr := format('%s(%s)', v_agg, public._widget_match_expr(substring(v_field from 7), true));
      elsif v_field like 'custom:%' then
        v_expr := format('%s(nullif(custom_fields ->> %L, %L)::numeric)', v_agg, substring(v_field from 8), '');
      elsif v_field = any(v_num_cols) then
        v_expr := format('%s(%I)', v_agg, v_field);
      else
        raise exception 'Métrica %/% requer coluna numérica', v_agg, coalesce(v_field, 'null');
      end if;
    end if;

    v_select_parts := v_select_parts || format('%s as %I', v_expr, v_alias);
  end loop;

  if array_length(v_select_parts, 1) is null then
    raise exception 'Widget sem dimensões nem métricas';
  end if;

  -- ===== Filtros =====
  -- Todo predicado gerado neste loop passa por _widget_wrap_record_types:
  -- com `record_types` no filtro vira o pass-through por fonte; sem, é no-op.
  -- Grupo OU (0158): cada alternativa de um filtro '@or' entra no laço com a
  -- marca `__or_tag` (<grupo>:<alternativa>), na posição do grupo.
  select coalesce(jsonb_agg(x.item order by x.o1, x.o2), '[]'::jsonb)
    into v_flat
  from (
    select f.value as item, f.o as o1, 0::bigint as o2
    from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
    where (f.value->>'field') is distinct from '@or'
    union all
    select a.value || jsonb_build_object('__or_tag', f.o::text || ':' || a.o::text),
           f.o, a.o
    from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
    cross join lateral jsonb_array_elements(
      case when jsonb_typeof(f.value->'value') = 'array'
        then f.value->'value' else '[]'::jsonb end
    ) with ordinality a(value, o)
    where f.value->>'field' = '@or'
      and jsonb_typeof(a.value) = 'object'
  ) x;

  for v_item in select value from jsonb_array_elements(v_flat)
  loop
    -- Partes da alternativa ANTERIOR (de um grupo OU) saem do E para o grupo.
    if v_or_tag is not null then
      v_or_parts := v_or_parts || jsonb_build_object(v_or_tag,
        to_jsonb(coalesce(v_where_parts[v_or_len + 1:], array[]::text[])));
      v_where_parts := v_where_parts[1:v_or_len];
    end if;
    v_or_tag := v_item->>'__or_tag';
    v_or_len := coalesce(array_length(v_where_parts, 1), 0);
    v_field := v_item->>'field';
    v_op := lower(coalesce(v_item->>'op', 'eq'));
    v_val := v_item->'value';
    v_rts := v_item->'record_types';
    if v_field is null then raise exception 'Filtro sem "field"'; end if;
    if v_field = '@or' then
      raise exception 'Grupo OU dentro de outro grupo OU não é aceito';
    end if;

    -- Período por fonte: campo sintético `@period` (op 'between').
    if v_field = '@period' and v_op = 'between' then
      declare
        v_from text := v_val->>'from';
        v_to   text := v_val->>'to';
        v_from_eff text;
        v_to_eff   text;
        v_or   text[] := array[]::text[];
        v_rt   text;
        v_col  text;
        v_colexpr text;
        v_conds text[];
      begin
        for v_rt, v_col in
          select key, value from jsonb_each_text(coalesce(v_val->'byType', '{}'::jsonb))
        loop
          -- Coluna de data por fonte: núcleo OU custom (comparação textual —
          -- os valores de data em custom_fields são ISO, ordem lexicográfica
          -- correta; mesmo precedente do ramo de filtro custom abaixo).
          if v_col like 'custom:%' then
            v_colexpr := format('(custom_fields ->> %L)', substring(v_col from 8));
            -- Bounds VERBATIM: ancorar o lower bound excluiria date-only
            -- ('2026-07-01' < '2026-07-01T00:00:00-03:00' em texto).
            v_from_eff := v_from;
            v_to_eff := v_to;
          elsif v_col = any(v_date_cols) then
            v_colexpr := format('%I', v_col);
            -- 0085: bound ancorado no dia de Brasília — literal com offset
            -- explícito compara o instante exato independente do fuso da
            -- sessão (UTC), direto contra a coluna (sargável).
            v_from_eff := case
              when v_from is null or v_from = '' then v_from
              when length(v_from) = 10 then v_from || 'T00:00:00-03:00'
              when v_from !~ '(Z|[+-]\d{2}:?\d{2})$' then v_from || '-03:00'
              else v_from end;
            v_to_eff := case
              when v_to is null or v_to = '' then v_to
              when length(v_to) = 10 then v_to || 'T23:59:59-03:00'
              when v_to !~ '(Z|[+-]\d{2}:?\d{2})$' then v_to || '-03:00'
              else v_to end;
          else
            raise exception 'Coluna de data inválida no período: %', v_col;
          end if;
          v_conds := array[ format('record_type = %L', v_rt) ];
          if v_from_eff is not null and v_from_eff <> '' then
            v_conds := v_conds || format('%s >= %L', v_colexpr, v_from_eff);
          end if;
          if v_to_eff is not null and v_to_eff <> '' then
            v_conds := v_conds || format('%s <= %L', v_colexpr, v_to_eff);
          end if;
          v_or := v_or || ('(' || array_to_string(v_conds, ' and ') || ')');
        end loop;
        if array_length(v_or, 1) is not null then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            '(' || array_to_string(v_or, ' or ') || ')', v_rts
          );
        end if;
      end;
      continue;
    end if;

    -- Filtro rápido por BUCKET de data (formato das dimensões): campo sintético
    -- `@bucket` (op 'in'). value = { field, transform, weekMode, keys: [...] }.
    -- A chave canônica gerada aqui DEVE bater com canonicalBucketKey no cliente.
    if v_field = '@bucket' and v_op = 'in' then
      declare
        v_bfield text := v_val->>'field';
        v_btrans text := coalesce(v_val->>'transform', 'none');
        v_bweek  text := coalesce(v_val->>'weekMode', 'restricted');
        v_keys   jsonb := coalesce(v_val->'keys', '[]'::jsonb);
        v_dexpr  text;
        v_kexpr  text;
      begin
        if v_bfield is null or v_bfield = '' then
          raise exception 'Filtro @bucket sem "field"';
        end if;
        if jsonb_typeof(v_keys) is distinct from 'array'
           or jsonb_array_length(v_keys) = 0 then
          continue; -- sem seleção = sem filtro
        end if;

        -- Expressão de data (timestamp no dia de Brasília, 0085) do campo, com
        -- os mesmos helpers das dimensões: núcleo/custom, unificado e casado.
        if v_bfield like 'unified:%' then
          v_dexpr := public._widget_unified_date_expr(substring(v_bfield from 9), p_correspondences);
        elsif v_bfield like 'match:%' then
          v_dexpr := format('public._widget_local_ts(%s)',
            public._widget_match_expr(substring(v_bfield from 7), false));
        else
          v_dexpr := public._widget_col_date_expr(v_bfield);
        end if;

        v_kexpr := case v_btrans
          when 'weekday'    then format('extract(isodow from %s)::int::text', v_dexpr)
          when 'month_name' then format('extract(month from %s)::int::text', v_dexpr)
          when 'year'       then format('extract(year from %s)::int::text', v_dexpr)
          when 'quarter'    then format('to_char(%s, %L)', v_dexpr, 'YYYY-"Q"Q')
          when 'month_year' then format('to_char(%s, %L)', v_dexpr, 'YYYY-MM')
          when 'week_year'  then format('to_char(date_trunc(%L, %s), %L)', 'week', v_dexpr, 'YYYY-MM-DD')
          when 'week_month' then
            case when v_bweek = 'full'
              then format('to_char(date_trunc(%L, %s), %L)', 'week', v_dexpr, 'YYYY-MM-DD')
              else format('to_char(greatest(date_trunc(%L, %s), date_trunc(%L, %s)), %L)',
                'week', v_dexpr, 'month', v_dexpr, 'YYYY-MM-DD')
            end
          else null
        end;
        if v_kexpr is null then
          raise exception 'transform inválido no @bucket: %', v_btrans;
        end if;

        v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
          '%s in (select jsonb_array_elements_text(%L::jsonb))', v_kexpr, v_keys::text
        ), v_rts);
      end;
      continue;
    end if;

    -- Busca textual (contém).
    if v_op = 'ilike' then
      declare
        v_or text[] := array[]::text[];
        v_sub text;
        v_sub_expr text;
        v_term text := '%' ||
          (case when jsonb_typeof(v_val) = 'string' then v_val #>> '{}'
                else coalesce(v_val::text, '') end) || '%';
      begin
        foreach v_sub in array string_to_array(v_field, '|')
        loop
          if v_sub is null or v_sub = '' then continue; end if;
          if v_sub like 'unified:%' then
            v_sub_expr := public._widget_unified_expr(substring(v_sub from 9), p_correspondences, false);
          elsif v_sub like 'match:%' then
            v_sub_expr := public._widget_match_expr(substring(v_sub from 7), false);
          else
            v_sub_expr := public._widget_col_expr(v_sub, false);
          end if;
          v_or := v_or || format('%s ilike %L', v_sub_expr, v_term);
        end loop;
        if array_length(v_or, 1) is not null then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            '(' || array_to_string(v_or, ' or ') || ')', v_rts
          );
        end if;
      end;
      continue;
    end if;

    if v_field like 'unified:%' then
      v_expr := public._widget_unified_expr(substring(v_field from 9), p_correspondences, false);
    elsif v_field like 'match:%' then
      v_expr := public._widget_match_expr(substring(v_field from 7), false);
    elsif v_field like 'custom:%' then
      v_expr := format('(custom_fields ->> %L)', substring(v_field from 8));
    elsif v_field = any(v_allowed_cols) or v_field = 'id' then
      v_expr := format('%I', v_field);
    else
      raise exception 'Coluna de filtro não permitida: %', v_field;
    end if;

    if v_op = 'is_null' then
      -- Sob o pass-through, `is null` só vale nas fontes-alvo: linhas de outras
      -- fontes passam mesmo com o campo NULL (semântica desejada).
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s is null', v_expr), v_rts);
    elsif v_op = 'not_null' then
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s is not null', v_expr), v_rts);
    elsif v_op in ('eq_ci', 'neq_ci') then
      -- Igualdade de texto NORMALIZADA (0050; condições de SOMASE/CONT.SE):
      -- lower(btrim(...)) + booleanos canonizados + null ≡ ''. Colunas de data
      -- do núcleo comparam tipado plain (data não tem caixa).
      declare
        v_txt text := case when jsonb_typeof(v_val) = 'string'
          then v_val #>> '{}' else coalesce(v_val::text, '') end;
        v_cmp text := case when v_op = 'eq_ci' then '=' else '<>' end;
      begin
        if v_field = any(v_date_cols) then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s %s %L', v_expr, v_cmp, v_txt), v_rts);
        else
          v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
            'public._widget_norm_text((%s)::text) %s public._widget_norm_text(%L)',
            v_expr, v_cmp, v_txt
          ), v_rts);
        end if;
      end;
    elsif v_op in ('eq_num', 'neq_num', 'gt_num', 'gte_num', 'lt_num', 'lte_num') then
      -- Comparação NUMÉRICA com cast seguro (0050; condição com literal
      -- numérico). Campo que não parseia → null: não casa em '=', casa em '<>'
      -- (IS DISTINCT FROM), como o valEquals do avaliador JS.
      declare
        v_num numeric := public._widget_safe_numeric(
          case when jsonb_typeof(v_val) = 'string'
            then v_val #>> '{}' else v_val::text end
        );
        v_lhs text;
        v_cmp text := case v_op
          when 'eq_num' then '=' when 'gt_num' then '>'
          when 'gte_num' then '>=' when 'lt_num' then '<'
          when 'lte_num' then '<=' else '<>' end;
      begin
        if v_num is null then
          raise exception 'Valor numérico inválido no filtro: %', v_val;
        end if;
        if v_field = any(v_num_cols) then
          v_lhs := v_expr;
        else
          v_lhs := format(
            'public._widget_safe_numeric(nullif((%s)::text, %L))', v_expr, ''
          );
        end if;
        if v_op = 'neq_num' then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s is distinct from %s', v_lhs, v_num), v_rts);
        else
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s %s %s', v_lhs, v_cmp, v_num), v_rts);
        end if;
      end;
    elsif v_op = 'in_ci' then
      -- Pertencimento com a MESMA normalização do eq_ci (0050). Op INTERNO da
      -- fusão de perfis de operação (lib/config/operation-scope.ts) — fora da
      -- UI de filtros e do SPEC da IA.
      v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
        'public._widget_norm_text((%s)::text) in (select public._widget_norm_text(x) from jsonb_array_elements_text(%L::jsonb) x)',
        v_expr, coalesce(v_val, '[]'::jsonb)::text
      ), v_rts);
    elsif v_op = 'in' then
      -- `::text` no lado esquerdo: a lista vem do jsonb como TEXTO; colunas
      -- uuid (responsible_id/operation_id) não comparam com text sem cast.
      v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
        '(%s)::text in (select jsonb_array_elements_text(%L::jsonb))', v_expr, coalesce(v_val, '[]'::jsonb)::text
      ), v_rts);
    else
      v_op := case v_op
        when 'eq'  then '='
        when 'neq' then '<>'
        when 'gt'  then '>'
        when 'gte' then '>='
        when 'lt'  then '<'
        when 'lte' then '<='
        else null
      end;
      if v_op is null then raise exception 'Operador inválido'; end if;
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s %s %L', v_expr, v_op,
          case when jsonb_typeof(v_val) = 'string' then v_val #>> '{}' else v_val::text end),
        v_rts);
    end if;
  end loop;
  -- Última alternativa marcada (o laço só recolhe a anterior no início).
  if v_or_tag is not null then
    v_or_parts := v_or_parts || jsonb_build_object(v_or_tag,
      to_jsonb(coalesce(v_where_parts[v_or_len + 1:], array[]::text[])));
    v_where_parts := v_where_parts[1:v_or_len];
  end if;

  -- Cada grupo OU vira UMA parte do E: `(alt1 or alt2 ...)`. Alternativa sem
  -- predicado casa tudo ⇒ o grupo inteiro é neutro (não filtra).
  declare
    v_grp record;
    v_alt record;
    v_alts text[];
    v_alt_parts text[];
    v_neutral boolean;
  begin
    for v_grp in
      select f.value as item, f.o
      from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
      where f.value->>'field' = '@or'
    loop
      v_alts := array[]::text[];
      v_neutral := false;
      for v_alt in
        select a.o
        from jsonb_array_elements(
          case when jsonb_typeof(v_grp.item->'value') = 'array'
            then v_grp.item->'value' else '[]'::jsonb end
        ) with ordinality a(value, o)
        where jsonb_typeof(a.value) = 'object'
      loop
        select coalesce(array_agg(e), array[]::text[]) into v_alt_parts
        from jsonb_array_elements_text(coalesce(
          v_or_parts -> (v_grp.o::text || ':' || v_alt.o::text), '[]'::jsonb
        )) e;
        if array_length(v_alt_parts, 1) is null then
          v_neutral := true;
          exit;
        end if;
        v_alts := v_alts || ('(' || array_to_string(v_alt_parts, ' and ') || ')');
      end loop;
      if not v_neutral and array_length(v_alts, 1) is not null then
        v_where_parts := v_where_parts || public._widget_wrap_record_types(
          '(' || array_to_string(v_alts, ' or ') || ')', v_grp.item->'record_types'
        );
      end if;
    end loop;
  end;

  -- ===== Monta e executa =====
  v_sql := 'select coalesce(jsonb_agg(t), ''[]''::jsonb) from (select '
        || array_to_string(v_select_parts, ', ')
        || ' from public.records';
  if array_length(v_where_parts, 1) is not null then
    v_sql := v_sql || ' where ' || array_to_string(v_where_parts, ' and ');
  end if;
  if array_length(v_group_parts, 1) is not null then
    v_sql := v_sql || ' group by ' || array_to_string(v_group_parts, ', ');
  end if;
  v_sql := v_sql || ') t';

  execute v_sql into v_result;
  return coalesce(v_result, '[]'::jsonb);
end;
$$;

grant execute on function public.run_widget_query(text, jsonb, jsonb, jsonb, jsonb) to authenticated;

create or replace function public.run_widget_query_snapshot(
  p_snapshot_id uuid,
  p_source text,
  p_dimensions jsonb default '[]'::jsonb,
  p_metrics jsonb default '[]'::jsonb,
  p_filters jsonb default '[]'::jsonb,
  p_correspondences jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_allowed_cols text[] := array[
    'title',
    'record_type','source_system','owner_user_id','pipeline','stage','stage_semantic',
    'temperature','sale_type','channel','currency','closed','value','mrr',
    'responsible_id','operation_id','related_lead_id','lead_time_days',
    'closed_at','opened_at','source_created_at','source_modified_at',
    'created_at','updated_at','last_synced_at'
  ];
  v_num_cols  text[] := array['value','mrr','lead_time_days'];
  v_date_cols text[] := array[
    'closed_at','opened_at','source_created_at','source_modified_at',
    'created_at','updated_at','last_synced_at'
  ];
  v_select_parts text[] := array[]::text[];
  v_group_parts  text[] := array[]::text[];
  v_where_parts  text[] := array[]::text[];
  v_item jsonb;
  v_field text; v_transform text; v_agg text; v_alias text; v_week_mode text;
  v_expr text; v_op text; v_val jsonb; v_base text;
  -- Fontes-alvo do filtro (pass-through): array jsonb de record_types.
  v_rts jsonb;
  -- Grupo OU (0158): filtros achatados + partes de WHERE de cada alternativa.
  v_flat jsonb;
  v_or_tag text;
  v_or_len int := 0;
  v_or_parts jsonb := '{}'::jsonb;
  v_sql text; v_result jsonb; v_idx int;
  -- Fase 12: mocks de Data Reunião (0051) só entram em consultas que
  -- referenciam uma das duas chaves do campo (lead/negócio).
  v_mock_params text;
  v_include_mocks boolean := false;
  -- Restrições do snapshot (aplicadas aqui, mock-aware — 0057).
  v_snap public.snapshots%rowtype;
  v_restr text[] := array[]::text[];
begin
  if p_source is distinct from 'records' then
    raise exception 'Fonte não suportada: %', p_source;
  end if;
  if p_snapshot_id is null then
    raise exception 'Snapshot obrigatório';
  end if;

  -- ===== Escopo do snapshot (garantia no banco) =====
  v_where_parts := v_where_parts
    || format('records.snapshot_id = %L', p_snapshot_id)
    || 'not records.partner_only'::text;

  -- ===== Restrições do snapshot, mock-aware (0057) =====
  -- Mocks de Data Reunião ignoram as restrições (entram sempre na cópia);
  -- linhas reais fora da restrição nem existem na cópia — este predicado é a
  -- segunda camada, no próprio banco. Restrição vazia ({}) fica fail-closed
  -- para linhas reais.
  select * into v_snap from public.snapshots where id = p_snapshot_id;
  if not found then
    raise exception 'Snapshot inexistente: %', p_snapshot_id;
  end if;
  if v_snap.allowed_sources is not null then
    v_restr := v_restr
      || format('records.record_type = any (%L::text[])', v_snap.allowed_sources);
  end if;
  if v_snap.allowed_responsible_ids is not null then
    v_restr := v_restr
      || format('records.responsible_id = any (%L::uuid[])', v_snap.allowed_responsible_ids);
  end if;
  if v_snap.allowed_operation_ids is not null then
    v_restr := v_restr
      || format('records.operation_id = any (%L::uuid[])', v_snap.allowed_operation_ids);
  end if;
  if array_length(v_restr, 1) is not null then
    v_where_parts := v_where_parts
      || ('(records.is_mock or (' || array_to_string(v_restr, ' and ') || '))');
  end if;

  -- ===== Regra dos mocks (Fase 12) =====
  v_mock_params := coalesce(p_dimensions::text, '')
    || coalesce(p_metrics::text, '') || coalesce(p_filters::text, '');
  v_include_mocks :=
    v_mock_params like '%bitrix_uf_crm_1743441331%'
    or v_mock_params like '%bitrix_uf_crm_67eacefcccd98%';
  if not v_include_mocks then
    declare
      v_ck text;
      v_carr jsonb;
    begin
      for v_ck, v_carr in
        select key, value from jsonb_each(coalesce(p_correspondences, '{}'::jsonb))
      loop
        if position('unified:' || v_ck in v_mock_params) > 0
           and (v_carr::text like '%bitrix_uf_crm_1743441331%'
                or v_carr::text like '%bitrix_uf_crm_67eacefcccd98%') then
          v_include_mocks := true;
          exit;
        end if;
      end loop;
    end;
  end if;
  if not v_include_mocks then
    v_where_parts := v_where_parts || 'not is_mock'::text;
  end if;

  -- ===== Lixeira (0121) =====
  -- Registro na lixeira (soft delete) fica fora de TODA consulta de widget.
  -- No snapshot o predicado é NO-OP deliberado: snapshot_records.deleted_at
  -- é sempre null (a CAPTURA já exclui a lixeira e não copia a coluna) —
  -- espelhado mesmo assim para manter a paridade byte a byte.
  v_where_parts := v_where_parts || 'deleted_at is null'::text;

  -- ===== Dimensões =====
  v_idx := 0;
  for v_item in select value from jsonb_array_elements(coalesce(p_dimensions, '[]'::jsonb))
  loop
    v_idx := v_idx + 1;
    v_field := v_item->>'field';
    v_transform := coalesce(v_item->>'transform', 'none');
    v_week_mode := coalesce(v_item->>'weekMode', 'restricted');
    if v_field is null then raise exception 'Dimensão sem "field"'; end if;

    if v_field = '@rate_date' then
      if v_transform in ('day','week','month','quarter','year') then
        -- 0085: trunc no dia de Brasília (coalesce de timestamptz → overload).
        v_expr := format(
          'date_trunc(%L, public._widget_local_ts(coalesce(closed_at, opened_at, source_created_at)))',
          v_transform
        );
      elsif v_transform = 'none' then
        v_expr := 'coalesce(closed_at, opened_at, source_created_at)';
      else
        raise exception 'transform "%" não suportado para @rate_date', v_transform;
      end if;
    elsif v_field like 'unified:%' then
      -- 0085: membros já saem como timestamp no dia de Brasília — não embrulhar.
      if v_transform = 'none' then
        v_expr := public._widget_unified_expr(substring(v_field from 9), p_correspondences, false);
      else
        v_base := public._widget_unified_date_expr(substring(v_field from 9), p_correspondences);
        if v_transform in ('day','week','month','quarter','year') then
          v_expr := format('date_trunc(%L, %s)', v_transform, v_base);
        elsif v_transform = 'weekday' then
          v_expr := format('extract(isodow from %s)::int', v_base);
        elsif v_transform in ('month_name','month_year') then
          v_expr := format('date_trunc(%L, %s)', 'month', v_base);
        elsif v_transform = 'week_year' then
          v_expr := format('date_trunc(%L, %s)', 'week', v_base);
        elsif v_transform = 'week_month' then
          if v_week_mode = 'full' then
            v_expr := format('date_trunc(%L, %s)', 'week', v_base);
          else
            v_expr := format('greatest(date_trunc(%L, %s), date_trunc(%L, %s))',
              'week', v_base, 'month', v_base);
          end if;
        else
          raise exception 'transform inválido: %', v_transform;
        end if;
      end if;
    elsif v_field like 'match:%' then
      v_base := public._widget_match_expr_snap(substring(v_field from 7), false);
      if v_transform <> 'none' then
        -- 0085: overload resolve o dia de Brasília pela coluna do parceiro.
        v_base := format('public._widget_local_ts(%s)', v_base);
      end if;
      if v_transform = 'none' then
        v_expr := v_base;
      elsif v_transform in ('day','week','month','quarter','year') then
        v_expr := format('date_trunc(%L, %s)', v_transform, v_base);
      elsif v_transform = 'weekday' then
        v_expr := format('extract(isodow from %s)::int', v_base);
      elsif v_transform in ('month_name','month_year') then
        v_expr := format('date_trunc(%L, %s)', 'month', v_base);
      elsif v_transform = 'week_year' then
        v_expr := format('date_trunc(%L, %s)', 'week', v_base);
      elsif v_transform = 'week_month' then
        if v_week_mode = 'full' then
          v_expr := format('date_trunc(%L, %s)', 'week', v_base);
        else
          v_expr := format('greatest(date_trunc(%L, %s), date_trunc(%L, %s))',
            'week', v_base, 'month', v_base);
        end if;
      else
        raise exception 'transform inválido: %', v_transform;
      end if;
    elsif v_field like 'custom:%' then
      v_expr := format('(custom_fields ->> %L)', substring(v_field from 8));
    elsif v_field = any(v_allowed_cols) then
      if v_transform <> 'none' then
        if not (v_field = any(v_date_cols)) then
          raise exception 'transform "%" exige coluna de data', v_transform;
        end if;
        -- 0085: transforms de data do núcleo no dia de Brasília.
        if v_transform in ('day','week','month','quarter','year') then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', v_transform, v_field);
        elsif v_transform = 'weekday' then
          v_expr := format('extract(isodow from public._widget_local_ts(%I))::int', v_field);
        elsif v_transform in ('month_name','month_year') then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'month', v_field);
        elsif v_transform = 'week_year' then
          v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'week', v_field);
        elsif v_transform = 'week_month' then
          if v_week_mode = 'full' then
            v_expr := format('date_trunc(%L, public._widget_local_ts(%I))', 'week', v_field);
          else
            v_expr := format(
              'greatest(date_trunc(%L, public._widget_local_ts(%I)), date_trunc(%L, public._widget_local_ts(%I)))',
              'week', v_field, 'month', v_field
            );
          end if;
        else
          raise exception 'transform inválido: %', v_transform;
        end if;
      else
        v_expr := format('%I', v_field);
      end if;
    else
      raise exception 'Coluna de dimensão não permitida: %', v_field;
    end if;

    v_alias := 'dim_' || v_idx;
    v_select_parts := v_select_parts || format('%s as %I', v_expr, v_alias);
    v_group_parts  := v_group_parts || v_expr;
  end loop;

  -- ===== Métricas =====
  v_idx := 0;
  for v_item in select value from jsonb_array_elements(coalesce(p_metrics, '[]'::jsonb))
  loop
    v_idx := v_idx + 1;
    v_field := v_item->>'field';
    v_agg := lower(coalesce(v_item->>'agg', 'count'));
    if v_agg not in ('sum','count','avg','min','max') then
      raise exception 'Agregação inválida: %', v_agg;
    end if;
    v_alias := 'metric_' || v_idx;

    if v_agg = 'count' then
      -- nullif(expr, ''): string vazia conta como "não preenchido" (0049).
      if v_field is null or v_field = '*' then
        v_expr := 'count(*)';
      elsif v_field like 'unified:%' then
        v_expr := format('count(nullif(%s, %L))', public._widget_unified_expr(substring(v_field from 9), p_correspondences, false), '');
      elsif v_field like 'match:%' then
        v_expr := format('count(nullif(%s, %L))', public._widget_match_expr_snap(substring(v_field from 7), false), '');
      elsif v_field like 'custom:%' then
        v_expr := format('count(nullif(custom_fields ->> %L, %L))', substring(v_field from 8), '');
      elsif v_field = any(v_allowed_cols) then
        v_expr := format('count(%I)', v_field);
      else
        raise exception 'Coluna de métrica não permitida: %', v_field;
      end if;
    else
      if v_field like 'unified:%' then
        v_expr := format('%s(%s)', v_agg, public._widget_unified_expr(substring(v_field from 9), p_correspondences, true));
      elsif v_field like 'match:%' then
        v_expr := format('%s(%s)', v_agg, public._widget_match_expr_snap(substring(v_field from 7), true));
      elsif v_field like 'custom:%' then
        v_expr := format('%s(nullif(custom_fields ->> %L, %L)::numeric)', v_agg, substring(v_field from 8), '');
      elsif v_field = any(v_num_cols) then
        v_expr := format('%s(%I)', v_agg, v_field);
      else
        raise exception 'Métrica %/% requer coluna numérica', v_agg, coalesce(v_field, 'null');
      end if;
    end if;

    v_select_parts := v_select_parts || format('%s as %I', v_expr, v_alias);
  end loop;

  if array_length(v_select_parts, 1) is null then
    raise exception 'Widget sem dimensões nem métricas';
  end if;

  -- ===== Filtros =====
  -- Todo predicado gerado neste loop passa por _widget_wrap_record_types:
  -- com `record_types` no filtro vira o pass-through por fonte; sem, é no-op.
  -- Grupo OU (0158): cada alternativa de um filtro '@or' entra no laço com a
  -- marca `__or_tag` (<grupo>:<alternativa>), na posição do grupo.
  select coalesce(jsonb_agg(x.item order by x.o1, x.o2), '[]'::jsonb)
    into v_flat
  from (
    select f.value as item, f.o as o1, 0::bigint as o2
    from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
    where (f.value->>'field') is distinct from '@or'
    union all
    select a.value || jsonb_build_object('__or_tag', f.o::text || ':' || a.o::text),
           f.o, a.o
    from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
    cross join lateral jsonb_array_elements(
      case when jsonb_typeof(f.value->'value') = 'array'
        then f.value->'value' else '[]'::jsonb end
    ) with ordinality a(value, o)
    where f.value->>'field' = '@or'
      and jsonb_typeof(a.value) = 'object'
  ) x;

  for v_item in select value from jsonb_array_elements(v_flat)
  loop
    -- Partes da alternativa ANTERIOR (de um grupo OU) saem do E para o grupo.
    if v_or_tag is not null then
      v_or_parts := v_or_parts || jsonb_build_object(v_or_tag,
        to_jsonb(coalesce(v_where_parts[v_or_len + 1:], array[]::text[])));
      v_where_parts := v_where_parts[1:v_or_len];
    end if;
    v_or_tag := v_item->>'__or_tag';
    v_or_len := coalesce(array_length(v_where_parts, 1), 0);
    v_field := v_item->>'field';
    v_op := lower(coalesce(v_item->>'op', 'eq'));
    v_val := v_item->'value';
    v_rts := v_item->'record_types';
    if v_field is null then raise exception 'Filtro sem "field"'; end if;
    if v_field = '@or' then
      raise exception 'Grupo OU dentro de outro grupo OU não é aceito';
    end if;

    -- Período por fonte: campo sintético `@period` (op 'between').
    if v_field = '@period' and v_op = 'between' then
      declare
        v_from text := v_val->>'from';
        v_to   text := v_val->>'to';
        v_from_eff text;
        v_to_eff   text;
        v_or   text[] := array[]::text[];
        v_rt   text;
        v_col  text;
        v_colexpr text;
        v_conds text[];
      begin
        for v_rt, v_col in
          select key, value from jsonb_each_text(coalesce(v_val->'byType', '{}'::jsonb))
        loop
          if v_col like 'custom:%' then
            v_colexpr := format('(custom_fields ->> %L)', substring(v_col from 8));
            -- Bounds VERBATIM: ancorar o lower bound excluiria date-only.
            v_from_eff := v_from;
            v_to_eff := v_to;
          elsif v_col = any(v_date_cols) then
            v_colexpr := format('%I', v_col);
            -- 0085: bound ancorado no dia de Brasília (ver run_widget_query).
            v_from_eff := case
              when v_from is null or v_from = '' then v_from
              when length(v_from) = 10 then v_from || 'T00:00:00-03:00'
              when v_from !~ '(Z|[+-]\d{2}:?\d{2})$' then v_from || '-03:00'
              else v_from end;
            v_to_eff := case
              when v_to is null or v_to = '' then v_to
              when length(v_to) = 10 then v_to || 'T23:59:59-03:00'
              when v_to !~ '(Z|[+-]\d{2}:?\d{2})$' then v_to || '-03:00'
              else v_to end;
          else
            raise exception 'Coluna de data inválida no período: %', v_col;
          end if;
          v_conds := array[ format('record_type = %L', v_rt) ];
          if v_from_eff is not null and v_from_eff <> '' then
            v_conds := v_conds || format('%s >= %L', v_colexpr, v_from_eff);
          end if;
          if v_to_eff is not null and v_to_eff <> '' then
            v_conds := v_conds || format('%s <= %L', v_colexpr, v_to_eff);
          end if;
          v_or := v_or || ('(' || array_to_string(v_conds, ' and ') || ')');
        end loop;
        if array_length(v_or, 1) is not null then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            '(' || array_to_string(v_or, ' or ') || ')', v_rts
          );
        end if;
      end;
      continue;
    end if;

    -- Filtro rápido por BUCKET de data (formato das dimensões): campo sintético
    -- `@bucket` (op 'in'). value = { field, transform, weekMode, keys: [...] }.
    if v_field = '@bucket' and v_op = 'in' then
      declare
        v_bfield text := v_val->>'field';
        v_btrans text := coalesce(v_val->>'transform', 'none');
        v_bweek  text := coalesce(v_val->>'weekMode', 'restricted');
        v_keys   jsonb := coalesce(v_val->'keys', '[]'::jsonb);
        v_dexpr  text;
        v_kexpr  text;
      begin
        if v_bfield is null or v_bfield = '' then
          raise exception 'Filtro @bucket sem "field"';
        end if;
        if jsonb_typeof(v_keys) is distinct from 'array'
           or jsonb_array_length(v_keys) = 0 then
          continue; -- sem seleção = sem filtro
        end if;

        if v_bfield like 'unified:%' then
          v_dexpr := public._widget_unified_date_expr(substring(v_bfield from 9), p_correspondences);
        elsif v_bfield like 'match:%' then
          v_dexpr := format('public._widget_local_ts(%s)',
            public._widget_match_expr_snap(substring(v_bfield from 7), false));
        else
          v_dexpr := public._widget_col_date_expr(v_bfield);
        end if;

        v_kexpr := case v_btrans
          when 'weekday'    then format('extract(isodow from %s)::int::text', v_dexpr)
          when 'month_name' then format('extract(month from %s)::int::text', v_dexpr)
          when 'year'       then format('extract(year from %s)::int::text', v_dexpr)
          when 'quarter'    then format('to_char(%s, %L)', v_dexpr, 'YYYY-"Q"Q')
          when 'month_year' then format('to_char(%s, %L)', v_dexpr, 'YYYY-MM')
          when 'week_year'  then format('to_char(date_trunc(%L, %s), %L)', 'week', v_dexpr, 'YYYY-MM-DD')
          when 'week_month' then
            case when v_bweek = 'full'
              then format('to_char(date_trunc(%L, %s), %L)', 'week', v_dexpr, 'YYYY-MM-DD')
              else format('to_char(greatest(date_trunc(%L, %s), date_trunc(%L, %s)), %L)',
                'week', v_dexpr, 'month', v_dexpr, 'YYYY-MM-DD')
            end
          else null
        end;
        if v_kexpr is null then
          raise exception 'transform inválido no @bucket: %', v_btrans;
        end if;

        v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
          '%s in (select jsonb_array_elements_text(%L::jsonb))', v_kexpr, v_keys::text
        ), v_rts);
      end;
      continue;
    end if;

    -- Busca textual (contém).
    if v_op = 'ilike' then
      declare
        v_or text[] := array[]::text[];
        v_sub text;
        v_sub_expr text;
        v_term text := '%' ||
          (case when jsonb_typeof(v_val) = 'string' then v_val #>> '{}'
                else coalesce(v_val::text, '') end) || '%';
      begin
        foreach v_sub in array string_to_array(v_field, '|')
        loop
          if v_sub is null or v_sub = '' then continue; end if;
          if v_sub like 'unified:%' then
            v_sub_expr := public._widget_unified_expr(substring(v_sub from 9), p_correspondences, false);
          elsif v_sub like 'match:%' then
            v_sub_expr := public._widget_match_expr_snap(substring(v_sub from 7), false);
          else
            v_sub_expr := public._widget_col_expr(v_sub, false);
          end if;
          v_or := v_or || format('%s ilike %L', v_sub_expr, v_term);
        end loop;
        if array_length(v_or, 1) is not null then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            '(' || array_to_string(v_or, ' or ') || ')', v_rts
          );
        end if;
      end;
      continue;
    end if;

    if v_field like 'unified:%' then
      v_expr := public._widget_unified_expr(substring(v_field from 9), p_correspondences, false);
    elsif v_field like 'match:%' then
      v_expr := public._widget_match_expr_snap(substring(v_field from 7), false);
    elsif v_field like 'custom:%' then
      v_expr := format('(custom_fields ->> %L)', substring(v_field from 8));
    elsif v_field = any(v_allowed_cols) or v_field = 'id' then
      v_expr := format('%I', v_field);
    else
      raise exception 'Coluna de filtro não permitida: %', v_field;
    end if;

    if v_op = 'is_null' then
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s is null', v_expr), v_rts);
    elsif v_op = 'not_null' then
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s is not null', v_expr), v_rts);
    elsif v_op in ('eq_ci', 'neq_ci') then
      declare
        v_txt text := case when jsonb_typeof(v_val) = 'string'
          then v_val #>> '{}' else coalesce(v_val::text, '') end;
        v_cmp text := case when v_op = 'eq_ci' then '=' else '<>' end;
      begin
        if v_field = any(v_date_cols) then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s %s %L', v_expr, v_cmp, v_txt), v_rts);
        else
          v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
            'public._widget_norm_text((%s)::text) %s public._widget_norm_text(%L)',
            v_expr, v_cmp, v_txt
          ), v_rts);
        end if;
      end;
    elsif v_op in ('eq_num', 'neq_num', 'gt_num', 'gte_num', 'lt_num', 'lte_num') then
      declare
        v_num numeric := public._widget_safe_numeric(
          case when jsonb_typeof(v_val) = 'string'
            then v_val #>> '{}' else v_val::text end
        );
        v_lhs text;
        v_cmp text := case v_op
          when 'eq_num' then '=' when 'gt_num' then '>'
          when 'gte_num' then '>=' when 'lt_num' then '<'
          when 'lte_num' then '<=' else '<>' end;
      begin
        if v_num is null then
          raise exception 'Valor numérico inválido no filtro: %', v_val;
        end if;
        if v_field = any(v_num_cols) then
          v_lhs := v_expr;
        else
          v_lhs := format(
            'public._widget_safe_numeric(nullif((%s)::text, %L))', v_expr, ''
          );
        end if;
        if v_op = 'neq_num' then
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s is distinct from %s', v_lhs, v_num), v_rts);
        else
          v_where_parts := v_where_parts || public._widget_wrap_record_types(
            format('%s %s %s', v_lhs, v_cmp, v_num), v_rts);
        end if;
      end;
    elsif v_op = 'in_ci' then
      -- Pertencimento com a MESMA normalização do eq_ci (0050). Op INTERNO da
      -- fusão de perfis de operação (lib/config/operation-scope.ts) — fora da
      -- UI de filtros e do SPEC da IA.
      v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
        'public._widget_norm_text((%s)::text) in (select public._widget_norm_text(x) from jsonb_array_elements_text(%L::jsonb) x)',
        v_expr, coalesce(v_val, '[]'::jsonb)::text
      ), v_rts);
    elsif v_op = 'in' then
      -- `::text` no lado esquerdo: a lista vem do jsonb como TEXTO; colunas
      -- uuid (responsible_id/operation_id) não comparam com text sem cast.
      v_where_parts := v_where_parts || public._widget_wrap_record_types(format(
        '(%s)::text in (select jsonb_array_elements_text(%L::jsonb))', v_expr, coalesce(v_val, '[]'::jsonb)::text
      ), v_rts);
    else
      v_op := case v_op
        when 'eq'  then '='
        when 'neq' then '<>'
        when 'gt'  then '>'
        when 'gte' then '>='
        when 'lt'  then '<'
        when 'lte' then '<='
        else null
      end;
      if v_op is null then raise exception 'Operador inválido'; end if;
      v_where_parts := v_where_parts || public._widget_wrap_record_types(
        format('%s %s %L', v_expr, v_op,
          case when jsonb_typeof(v_val) = 'string' then v_val #>> '{}' else v_val::text end),
        v_rts);
    end if;
  end loop;
  -- Última alternativa marcada (o laço só recolhe a anterior no início).
  if v_or_tag is not null then
    v_or_parts := v_or_parts || jsonb_build_object(v_or_tag,
      to_jsonb(coalesce(v_where_parts[v_or_len + 1:], array[]::text[])));
    v_where_parts := v_where_parts[1:v_or_len];
  end if;

  -- Cada grupo OU vira UMA parte do E: `(alt1 or alt2 ...)`. Alternativa sem
  -- predicado casa tudo ⇒ o grupo inteiro é neutro (não filtra).
  declare
    v_grp record;
    v_alt record;
    v_alts text[];
    v_alt_parts text[];
    v_neutral boolean;
  begin
    for v_grp in
      select f.value as item, f.o
      from jsonb_array_elements(coalesce(p_filters, '[]'::jsonb)) with ordinality f(value, o)
      where f.value->>'field' = '@or'
    loop
      v_alts := array[]::text[];
      v_neutral := false;
      for v_alt in
        select a.o
        from jsonb_array_elements(
          case when jsonb_typeof(v_grp.item->'value') = 'array'
            then v_grp.item->'value' else '[]'::jsonb end
        ) with ordinality a(value, o)
        where jsonb_typeof(a.value) = 'object'
      loop
        select coalesce(array_agg(e), array[]::text[]) into v_alt_parts
        from jsonb_array_elements_text(coalesce(
          v_or_parts -> (v_grp.o::text || ':' || v_alt.o::text), '[]'::jsonb
        )) e;
        if array_length(v_alt_parts, 1) is null then
          v_neutral := true;
          exit;
        end if;
        v_alts := v_alts || ('(' || array_to_string(v_alt_parts, ' and ') || ')');
      end loop;
      if not v_neutral and array_length(v_alts, 1) is not null then
        v_where_parts := v_where_parts || public._widget_wrap_record_types(
          '(' || array_to_string(v_alts, ' or ') || ')', v_grp.item->'record_types'
        );
      end if;
    end loop;
  end;

  -- ===== Monta e executa =====
  v_sql := 'select coalesce(jsonb_agg(t), ''[]''::jsonb) from (select '
        || array_to_string(v_select_parts, ', ')
        || ' from public.snapshot_records records';
  -- v_where_parts nunca é vazio (escopo do snapshot entra sempre).
  v_sql := v_sql || ' where ' || array_to_string(v_where_parts, ' and ');
  if array_length(v_group_parts, 1) is not null then
    v_sql := v_sql || ' group by ' || array_to_string(v_group_parts, ', ');
  end if;
  v_sql := v_sql || ') t';

  execute v_sql into v_result;
  return coalesce(v_result, '[]'::jsonb);
end;
$$;

revoke execute on function public.run_widget_query_snapshot(uuid, text, jsonb, jsonb, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.run_widget_query_snapshot(uuid, text, jsonb, jsonb, jsonb, jsonb) to service_role;
