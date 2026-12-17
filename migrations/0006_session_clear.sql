-- Apply explicitly before enabling the release on every instance.
-- Opaque coordination tokens only. No content, raw identifiers or provider IDs.
-- Opaque cutoffs prevent stale registrations across workers.
CREATE TABLE IF NOT EXISTS public.session_clear_barriers (
  owner_tag text PRIMARY KEY,
  cleared_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS session_clear_barrier_expiry ON public.session_clear_barriers (expires_at);
CREATE TABLE IF NOT EXISTS public.session_clear_workers (
  worker uuid PRIMARY KEY,
  lease_until timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS public.session_clear_tickets (
  ticket uuid PRIMARY KEY,
  worker uuid NOT NULL,
  owner_tag text NOT NULL,
  case_tag text,
  parent_case boolean NOT NULL,
  acknowledged boolean NOT NULL DEFAULT false,
  revoked boolean NOT NULL DEFAULT false,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS session_clear_owner ON public.session_clear_tickets (owner_tag);
CREATE INDEX IF NOT EXISTS session_clear_worker ON public.session_clear_tickets (worker) WHERE revoked AND NOT acknowledged;
CREATE INDEX IF NOT EXISTS session_clear_expiry ON public.session_clear_tickets (expires_at);
