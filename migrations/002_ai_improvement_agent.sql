-- AI Improvement Agent foundation for Building Gen AI / StroyGen AI.
-- Safe additive migration: creates only new tables and indexes.

create extension if not exists pgcrypto;

create table if not exists test_results (
  id uuid primary key default gen_random_uuid(),
  project_id uuid nullable,
  recipe_id uuid nullable,
  technology_id uuid nullable,
  material_id uuid nullable,
  test_name text,
  method text,
  result_value numeric,
  result_unit text,
  protocol_number text,
  lab_name text,
  verification_status text default 'unverified',
  metadata jsonb default '{}'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists ai_improvement_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  priority text default 'medium',
  status text default 'new',
  affected_module text,
  evidence jsonb default '{}'::jsonb,
  recommended_action text,
  risk_level text default 'low',
  expected_impact text,
  created_by_agent boolean default true,
  reviewed_by uuid nullable,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  constraint ai_improvement_tasks_category_check check (
    category is null or category in (
      'bug_fix',
      'prompt_improvement',
      'database_improvement',
      'ui_improvement',
      'ai_technologist_improvement',
      'new_feature',
      'missing_standard',
      'missing_material_data',
      'analytics_improvement',
      'monetization_opportunity',
      'product_feature_request'
    )
  ),
  constraint ai_improvement_tasks_status_check check (
    status in ('new', 'reviewed', 'approved', 'in_progress', 'done', 'rejected')
  )
);

create table if not exists ai_improvement_reports (
  id uuid primary key default gen_random_uuid(),
  report_period text,
  summary text,
  user_needs jsonb default '{}'::jsonb,
  popular_materials jsonb default '[]'::jsonb,
  popular_tasks jsonb default '[]'::jsonb,
  ai_weaknesses jsonb default '{}'::jsonb,
  product_ux_issues jsonb default '{}'::jsonb,
  recommended_actions jsonb default '{}'::jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists ai_prompt_versions (
  id uuid primary key default gen_random_uuid(),
  prompt_name text not null,
  version integer not null,
  prompt_text text,
  reason_for_change text,
  performance_before jsonb default '{}'::jsonb,
  performance_after jsonb default '{}'::jsonb,
  status text default 'draft',
  created_at timestamp with time zone default now(),
  constraint ai_prompt_versions_status_check check (
    status in ('draft', 'reviewed', 'approved', 'active', 'archived', 'rejected')
  )
);

create table if not exists ai_agent_actions (
  id uuid primary key default gen_random_uuid(),
  agent_name text not null,
  action_type text,
  action_summary text,
  input_data jsonb default '{}'::jsonb,
  output_data jsonb default '{}'::jsonb,
  status text default 'running',
  error_message text,
  created_at timestamp with time zone default now()
);

create table if not exists ai_detected_patterns (
  id uuid primary key default gen_random_uuid(),
  pattern_type text,
  title text not null,
  description text,
  evidence jsonb default '{}'::jsonb,
  confidence_score numeric,
  suggested_action text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

create index if not exists idx_ai_improvement_tasks_status on ai_improvement_tasks(status, priority);
create index if not exists idx_ai_improvement_tasks_category on ai_improvement_tasks(category);
create index if not exists idx_ai_improvement_reports_created_at on ai_improvement_reports(created_at desc);
create index if not exists idx_ai_prompt_versions_name_version on ai_prompt_versions(prompt_name, version desc);
create index if not exists idx_ai_agent_actions_status on ai_agent_actions(status, created_at desc);
create index if not exists idx_ai_detected_patterns_type on ai_detected_patterns(pattern_type, status);
create index if not exists idx_test_results_material on test_results(material_id, verification_status);

-- Supabase/RLS recommendation:
-- alter table ai_improvement_tasks enable row level security;
-- alter table ai_improvement_reports enable row level security;
-- alter table ai_prompt_versions enable row level security;
-- alter table ai_agent_actions enable row level security;
-- alter table ai_detected_patterns enable row level security;
-- Grant SELECT/UPDATE only to admin/super_admin roles through application policies.
