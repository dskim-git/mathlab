-- 20261210_sebteuk_models_5_5.sql
-- AI 세특 모델을 현행 세대(5.5)로 교체하면서, DB 에 남은 옛 모델 ID 를 새 ID 로 바꾼다.
--
--   claude-sonnet-4-6 → claude-opus-5-5 + claude-sonnet-5-5   (새 권장 기본값 Opus 5.5 포함)
--   claude-opus-4-7   → claude-opus-5-5
--   claude-haiku-4-5  → claude-haiku-5-5
--
-- 앱 코드(lib/ai/sebteukPrompt.ts 의 LEGACY_SEBTEUK_MODEL_MAP)가 읽을 때 같은 변환을
-- 이미 하므로, 이 파일은 실행하지 않아도 동작한다. 저장값을 정리하는 용도다.
-- 옛 ID 가 남은 행만 건드리므로 재실행해도 결과가 같다(멱등).
-- ai_usage_log.model 의 과거 기록은 그대로 둔다(비용 통계가 옛 단가로 계산).
--
-- 적용:  Supabase SQL 에디터에서 실행.

-- 1) 글로벌 허용 목록 (app_settings, 콤마 문자열)
with m(old_id, new_id) as (
  values
    ('claude-sonnet-4-6', 'claude-opus-5-5'),
    ('claude-sonnet-4-6', 'claude-sonnet-5-5'),
    ('claude-opus-4-7',   'claude-opus-5-5'),
    ('claude-haiku-4-5',  'claude-haiku-5-5')
)
update public.app_settings s
set value = (
  select string_agg(distinct coalesce(m.new_id, x), ',')
  from unnest(string_to_array(s.value, ',')) as x
  left join m on m.old_id = trim(x)
)
where s.key = 'ai_sebteuk_enabled_models'
  and string_to_array(s.value, ',') && array['claude-sonnet-4-6', 'claude-opus-4-7', 'claude-haiku-4-5'];

-- 2) 교사별 허용 목록 (teachers.allowed_sebteuk_models, text[]; NULL = 글로벌 따름 → 그대로)
with m(old_id, new_id) as (
  values
    ('claude-sonnet-4-6', 'claude-opus-5-5'),
    ('claude-sonnet-4-6', 'claude-sonnet-5-5'),
    ('claude-opus-4-7',   'claude-opus-5-5'),
    ('claude-haiku-4-5',  'claude-haiku-5-5')
)
update public.teachers t
set allowed_sebteuk_models = (
  select array_agg(distinct coalesce(m.new_id, x))
  from unnest(t.allowed_sebteuk_models) as x
  left join m on m.old_id = x
)
where t.allowed_sebteuk_models && array['claude-sonnet-4-6', 'claude-opus-4-7', 'claude-haiku-4-5'];

-- 확인
-- select value from public.app_settings where key = 'ai_sebteuk_enabled_models';
-- select allowed_sebteuk_models, count(*) from public.teachers group by 1;
