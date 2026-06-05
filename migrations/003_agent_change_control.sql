-- Building Gen AI / StroyGen AI
-- Safe AI Improvement Agent change-control layer.
-- The agent can recommend and draft fixes, but production changes require admin approval.

create table if not exists agent_change_proposals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  priority text,
  risk_level text,
  affected_module text,
  current_state jsonb default '{}'::jsonb,
  proposed_change jsonb default '{}'::jsonb,
  evidence jsonb default '{}'::jsonb,
  expected_impact text,
  rollback_plan text,
  status text not null default 'draft',
  created_by_agent boolean default true,
  reviewed_by uuid null,
  admin_comment text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint agent_change_proposals_status_check check (
    status in (
      'draft',
      'waiting_admin_review',
      'approved',
      'rejected',
      'needs_revision',
      'applied_to_staging',
      'applied_to_production',
      'rolled_back'
    )
  ),
  constraint agent_change_proposals_risk_check check (
    risk_level is null or risk_level in ('low', 'medium', 'high')
  )
);

create table if not exists agent_approval_requests (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid references agent_change_proposals(id) on delete cascade,
  requested_action text not null,
  requested_by_agent boolean default true,
  approval_status text not null default 'waiting_admin_review',
  approved_by uuid null,
  rejected_by uuid null,
  admin_comment text null,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz null,
  constraint agent_approval_requests_status_check check (
    approval_status in ('waiting_admin_review', 'approved', 'rejected', 'needs_revision')
  )
);

create table if not exists agent_change_versions (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid references agent_change_proposals(id) on delete cascade,
  version_type text not null,
  version_name text,
  old_value jsonb default '{}'::jsonb,
  new_value jsonb default '{}'::jsonb,
  applied_by uuid null,
  applied_at timestamptz null,
  is_active boolean default false,
  environment text default 'staging',
  created_at timestamptz not null default now(),
  constraint agent_change_versions_type_check check (
    version_type in (
      'prompt',
      'ai_technologist_settings',
      'ui_config',
      'module_config',
      'database_migration',
      'rag_settings',
      'analytics_rule',
      'system_setting'
    )
  ),
  constraint agent_change_versions_environment_check check (
    environment in ('staging', 'production')
  )
);

create table if not exists agent_rollbacks (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid references agent_change_proposals(id) on delete cascade,
  version_id uuid references agent_change_versions(id) on delete set null,
  rollback_reason text,
  rollback_by uuid,
  old_value_restored jsonb default '{}'::jsonb,
  rollback_status text not null default 'completed',
  created_at timestamptz not null default now()
);

create table if not exists agent_admin_feedback (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid references agent_change_proposals(id) on delete set null,
  admin_id uuid null,
  feedback_type text,
  comment text,
  agent_should_learn boolean default true,
  created_at timestamptz not null default now()
);

create table if not exists feature_flags (
  id text primary key,
  key text not null unique,
  enabled boolean not null default false,
  description text,
  source text,
  changed_by uuid null,
  proposal_id uuid null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into feature_flags (id, key, enabled, description, source)
values
  ('enable_ai_improvement_agent', 'enable_ai_improvement_agent', true, 'Enable the internal AI Improvement Agent analysis module.', 'system_default'),
  ('enable_ai_agent_auto_analysis', 'enable_ai_agent_auto_analysis', true, 'Allow scheduled daily and weekly AI Improvement Agent runs.', 'system_default'),
  ('enable_ai_agent_staging_apply', 'enable_ai_agent_staging_apply', true, 'Allow approved proposals to be marked as applied to staging.', 'system_default'),
  ('enable_new_cost_optimization_module', 'enable_new_cost_optimization_module', false, 'Gate future Cost Optimization module rollout.', 'system_default'),
  ('enable_prompt_version_v2', 'enable_prompt_version_v2', false, 'Gate future active AI Technologist prompt v2 rollout.', 'system_default'),
  ('enable_new_material_analytics_dashboard', 'enable_new_material_analytics_dashboard', false, 'Gate future advanced material analytics dashboard.', 'system_default')
on conflict (id) do nothing;

create index if not exists idx_agent_change_proposals_status on agent_change_proposals(status, priority, risk_level);
create index if not exists idx_agent_change_proposals_category on agent_change_proposals(category);
create index if not exists idx_agent_approval_requests_proposal on agent_approval_requests(proposal_id, created_at desc);
create index if not exists idx_agent_change_versions_proposal on agent_change_versions(proposal_id, created_at desc);
create index if not exists idx_agent_rollbacks_proposal on agent_rollbacks(proposal_id, created_at desc);
create index if not exists idx_agent_admin_feedback_proposal on agent_admin_feedback(proposal_id, created_at desc);

-- Supabase/Postgres note:
-- enable RLS in production and allow only super_admin/admin roles to read or mutate these tables.
