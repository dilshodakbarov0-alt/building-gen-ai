-- Building Gen AI admin, analytics, and technologist-memory schema.
-- Target: PostgreSQL / Supabase-compatible SQL.

create extension if not exists "pgcrypto";

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists roles (
  id uuid primary key default gen_random_uuid(),
  name text unique not null check (name in ('super_admin','admin','organization_owner','organization_member','user')),
  created_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  full_name text,
  organization_id uuid references organizations(id) on delete set null,
  role_id uuid references roles(id) on delete set null,
  status text not null default 'active',
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  role_id uuid references roles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  plan text not null default 'free',
  status text not null default 'active',
  started_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists industries (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists industry_modules (
  id uuid primary key default gen_random_uuid(),
  industry_id uuid references industries(id) on delete cascade,
  slug text not null,
  name text not null,
  created_at timestamptz not null default now(),
  unique (industry_id, slug)
);

create table if not exists module_fields (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references industry_modules(id) on delete cascade,
  field_key text not null,
  field_type text not null,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  organization_id uuid references organizations(id) on delete set null,
  industry_id uuid references industries(id) on delete set null,
  title text not null,
  status text not null default 'draft',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  file_name text not null,
  file_type text,
  storage_path text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists project_results (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  result_type text not null,
  title text,
  content text,
  structured_result jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists material_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  parent_id uuid references material_categories(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists materials (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references material_categories(id) on delete set null,
  name text not null,
  normalized_name text,
  aliases text[] not null default '{}',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists material_properties (
  id uuid primary key default gen_random_uuid(),
  material_id uuid references materials(id) on delete cascade,
  property_name text not null,
  value_text text,
  value_numeric numeric,
  unit text,
  source text,
  created_at timestamptz not null default now()
);

create table if not exists material_interest_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  anonymous_id text,
  material_id uuid references materials(id) on delete set null,
  material_name text,
  industry_id uuid references industries(id) on delete set null,
  action_type text not null check (action_type in ('viewed','searched','selected','compared','saved','improved','cost_optimized','tested','downloaded')),
  goal text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete set null,
  material_id uuid references materials(id) on delete set null,
  name text not null,
  status text not null default 'hypothesis',
  created_at timestamptz not null default now()
);

create table if not exists recipe_components (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid references recipes(id) on delete cascade,
  material_id uuid references materials(id) on delete set null,
  component_name text not null,
  dosage numeric,
  unit text,
  role text,
  created_at timestamptz not null default now()
);

create table if not exists recipe_results (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid references recipes(id) on delete cascade,
  result_data jsonb not null default '{}'::jsonb,
  conclusion text,
  created_at timestamptz not null default now()
);

create table if not exists recipe_versions (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid references recipes(id) on delete cascade,
  version_number integer not null,
  changes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists production_technologies (
  id uuid primary key default gen_random_uuid(),
  material_id uuid references materials(id) on delete set null,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists technology_steps (
  id uuid primary key default gen_random_uuid(),
  technology_id uuid references production_technologies(id) on delete cascade,
  step_order integer not null,
  title text not null,
  description text,
  control_point text,
  created_at timestamptz not null default now()
);

create table if not exists technology_parameters (
  id uuid primary key default gen_random_uuid(),
  technology_id uuid references production_technologies(id) on delete cascade,
  parameter_name text not null,
  value_text text,
  value_numeric numeric,
  unit text,
  tolerance text,
  created_at timestamptz not null default now()
);

create table if not exists technology_improvements (
  id uuid primary key default gen_random_uuid(),
  technology_id uuid references production_technologies(id) on delete cascade,
  problem text,
  recommendation text not null,
  expected_effect text,
  evidence jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  organization_id uuid references organizations(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  industry_id uuid references industries(id) on delete set null,
  module_id uuid references industry_modules(id) on delete set null,
  material_id uuid references materials(id) on delete set null,
  language text,
  request_type text not null check (request_type in ('material_creation','recipe_generation','cost_optimization','technology_improvement','defect_analysis','standard_check','comparison','lab_plan','report_generation','general_question')),
  user_prompt text not null,
  extracted_goal text,
  extracted_material text,
  extracted_problem text,
  extracted_constraints jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists ai_responses (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references ai_requests(id) on delete cascade,
  model_name text,
  response_text text,
  structured_result jsonb not null default '{}'::jsonb,
  used_sources jsonb not null default '[]'::jsonb,
  used_standards jsonb not null default '[]'::jsonb,
  confidence_score numeric,
  risk_warnings jsonb not null default '[]'::jsonb,
  token_input integer,
  token_output integer,
  estimated_cost numeric,
  latency_ms integer,
  created_at timestamptz not null default now()
);

create table if not exists ai_results (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references ai_requests(id) on delete cascade,
  response_id uuid references ai_responses(id) on delete cascade,
  result_type text,
  structured_result jsonb not null default '{}'::jsonb,
  saved_to_project boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists ai_feedback (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references ai_requests(id) on delete cascade,
  response_id uuid references ai_responses(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  rating integer check (rating between 1 and 5),
  feedback_text text,
  error_type text,
  corrected_answer text,
  created_at timestamptz not null default now()
);

create table if not exists ai_errors (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references ai_requests(id) on delete set null,
  error_type text,
  message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  anonymous_id text,
  organization_id uuid references organizations(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  event_type text not null,
  industry_id uuid references industries(id) on delete set null,
  module_id uuid references industry_modules(id) on delete set null,
  material_id uuid references materials(id) on delete set null,
  request_id uuid references ai_requests(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists user_interest_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  anonymous_id text,
  profile_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists material_trends (
  id uuid primary key default gen_random_uuid(),
  material_name text not null,
  trend_period text not null,
  metrics jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists problem_trends (
  id uuid primary key default gen_random_uuid(),
  problem_name text not null,
  trend_period text not null,
  metrics jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists ai_quality_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_period text not null,
  metrics jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists technologist_memory (
  id uuid primary key default gen_random_uuid(),
  material_id uuid references materials(id) on delete set null,
  recipe_id uuid references recipes(id) on delete set null,
  technology_id uuid references production_technologies(id) on delete set null,
  source_type text,
  memory_type text not null check (memory_type in ('successful_recipe','failed_recipe','useful_feedback','common_problem','defect_solution','cost_reduction_method','technology_improvement','standard_requirement','lab_result','user_preference_pattern')),
  title text,
  content text,
  structured_data jsonb not null default '{}'::jsonb,
  confidence_level text,
  verification_status text not null default 'hypothesis' check (verification_status in ('hypothesis','user_claim','ai_generated','lab_verified','expert_verified','rejected')),
  created_from_request_id uuid references ai_requests(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists technologist_lessons (
  id uuid primary key default gen_random_uuid(),
  source_type text,
  lesson_type text,
  title text,
  content text,
  evidence jsonb not null default '{}'::jsonb,
  priority text,
  created_at timestamptz not null default now()
);

create table if not exists technologist_recommendations (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid references technologist_memory(id) on delete set null,
  recommendation text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists technologist_verified_results (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid references technologist_memory(id) on delete set null,
  verification_type text,
  result_data jsonb not null default '{}'::jsonb,
  verified_by text,
  created_at timestamptz not null default now()
);

create table if not exists ai_insights (
  id uuid primary key default gen_random_uuid(),
  insight_type text not null check (insight_type in ('popular_material','popular_problem','weak_ai_answer','missing_standard','missing_material_data','ui_improvement','monetization_opportunity','product_feature_request','technology_trend','cost_optimization_trend')),
  title text not null,
  description text,
  evidence jsonb not null default '{}'::jsonb,
  priority text not null default 'medium',
  recommended_action text,
  status text not null default 'new' check (status in ('new','reviewed','in_progress','done','ignored')),
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid references users(id) on delete set null,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_events_created_at on analytics_events(created_at desc);
create index if not exists idx_analytics_events_type on analytics_events(event_type);
create index if not exists idx_analytics_events_user on analytics_events(user_id, anonymous_id);
create index if not exists idx_ai_requests_created_at on ai_requests(created_at desc);
create index if not exists idx_ai_requests_type on ai_requests(request_type);
create index if not exists idx_ai_requests_material on ai_requests(extracted_material);
create index if not exists idx_ai_feedback_rating on ai_feedback(rating);
create index if not exists idx_material_interest_logs_created_at on material_interest_logs(created_at desc);
create index if not exists idx_material_interest_logs_material on material_interest_logs(material_name);
create index if not exists idx_ai_insights_status on ai_insights(status, priority);

-- Supabase RLS recommendation:
-- alter table analytics_events enable row level security;
-- alter table ai_requests enable row level security;
-- alter table ai_responses enable row level security;
-- alter table ai_feedback enable row level security;
-- Admin-only read policies should check JWT role in ('super_admin','admin').
-- Organization data policies should restrict rows to organization_members.
