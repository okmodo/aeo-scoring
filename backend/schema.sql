CREATE TABLE IF NOT EXISTS audits (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  assessed_url TEXT,
  cache_key TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'complete', 'incomplete', 'unable_to_assess')),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  completed_at INTEGER,
  checks_completed_at INTEGER,
  cache_until INTEGER,
  report_json TEXT,
  error_json TEXT,
  lease_ms INTEGER NOT NULL DEFAULT 60000
);
CREATE INDEX IF NOT EXISTS audits_cache ON audits(cache_key, status, cache_until);
CREATE INDEX IF NOT EXISTS audits_expiry ON audits(expires_at);
CREATE TABLE IF NOT EXISTS audit_admissions (
  id TEXT PRIMARY KEY,
  rate_key TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS admissions_rate_window ON audit_admissions(rate_key, created_at);
CREATE INDEX IF NOT EXISTS admissions_global_window ON audit_admissions(created_at);

-- Historical daily-only reservations. Kept for compatibility; no longer grants
-- permission to call inference. New calls require the account allowance ledger.
CREATE TABLE IF NOT EXISTS semantic_budget (
  day INTEGER PRIMARY KEY,
  reserved_neurons INTEGER NOT NULL CHECK (reserved_neurons >= 0 AND reserved_neurons <= 8000)
);

-- Account-wide evidence and conservative reservations protect the included allowance.
CREATE TABLE IF NOT EXISTS allowance_cycles (
  account_id TEXT NOT NULL,
  cycle_start INTEGER NOT NULL,
  cycle_end INTEGER NOT NULL,
  policy_version INTEGER NOT NULL,
  allocations_json TEXT NOT NULL,
  PRIMARY KEY (account_id, cycle_start)
);
CREATE TABLE IF NOT EXISTS allowance_reservations (
  account_id TEXT NOT NULL,
  id TEXT NOT NULL,
  cycle_start INTEGER NOT NULL,
  ai_day TEXT NOT NULL,
  costs_json TEXT NOT NULL,
  requests INTEGER NOT NULL,
  cpu_ms INTEGER NOT NULL,
  d1_reads INTEGER NOT NULL,
  d1_writes INTEGER NOT NULL,
  d1_storage_bytes INTEGER NOT NULL,
  ai_neurons INTEGER NOT NULL,
  PRIMARY KEY (account_id, id)
);
CREATE INDEX IF NOT EXISTS allowance_cycle_usage ON allowance_reservations(account_id, cycle_start);
CREATE INDEX IF NOT EXISTS allowance_daily_usage ON allowance_reservations(account_id, ai_day);

-- The trigger advances fixed-size counters in the same transaction as admission.
CREATE TABLE IF NOT EXISTS allowance_totals (
  account_id TEXT NOT NULL, cycle_start INTEGER NOT NULL,
  requests INTEGER NOT NULL, cpu_ms INTEGER NOT NULL,
  d1_reads INTEGER NOT NULL, d1_writes INTEGER NOT NULL,
  PRIMARY KEY (account_id, cycle_start)
);
CREATE TABLE IF NOT EXISTS allowance_days (
  account_id TEXT NOT NULL, ai_day TEXT NOT NULL, ai_neurons INTEGER NOT NULL,
  PRIMARY KEY (account_id, ai_day)
);
CREATE TABLE IF NOT EXISTS allowance_storage (
  account_id TEXT PRIMARY KEY, d1_storage_bytes INTEGER NOT NULL
);
CREATE TRIGGER IF NOT EXISTS allowance_record_totals AFTER INSERT ON allowance_reservations BEGIN
  INSERT INTO allowance_totals VALUES (NEW.account_id, NEW.cycle_start, NEW.requests, NEW.cpu_ms, NEW.d1_reads, NEW.d1_writes)
  ON CONFLICT(account_id, cycle_start) DO UPDATE SET
    requests = requests + NEW.requests, cpu_ms = cpu_ms + NEW.cpu_ms,
    d1_reads = d1_reads + NEW.d1_reads, d1_writes = d1_writes + NEW.d1_writes;
  INSERT INTO allowance_days VALUES (NEW.account_id, NEW.ai_day, NEW.ai_neurons)
  ON CONFLICT(account_id, ai_day) DO UPDATE SET ai_neurons = ai_neurons + NEW.ai_neurons;
  INSERT INTO allowance_storage VALUES (NEW.account_id, NEW.d1_storage_bytes)
  ON CONFLICT(account_id) DO UPDATE SET d1_storage_bytes = d1_storage_bytes + NEW.d1_storage_bytes;
END;

-- Latest collection attempt invalidates admission before any network request. The
-- retained baseline is minimal and never contains raw provider billing payloads.
CREATE TABLE IF NOT EXISTS allowance_receipts (
  account_id TEXT PRIMARY KEY, generation INTEGER NOT NULL, active INTEGER NOT NULL,
  subscription_id TEXT, cycle_start INTEGER, cycle_end INTEGER, ai_day TEXT,
  observed_at INTEGER, usage_json TEXT, watermarks_json TEXT, diagnostic_status TEXT, diagnostic_highwater_json TEXT, baseline_json TEXT
);


-- Reconciliation is additive: v1 counters and reservation rows remain intact.
CREATE TABLE IF NOT EXISTS allowance_pending_v2 (
  account_id TEXT NOT NULL, metric TEXT NOT NULL, amount INTEGER NOT NULL CHECK (typeof(amount) = 'integer' AND amount >= 0 AND amount <= 9007199254740991),
  PRIMARY KEY(account_id, metric)
);
CREATE TABLE IF NOT EXISTS allowance_settled_v2 (
  account_id TEXT NOT NULL, metric TEXT NOT NULL, period TEXT NOT NULL, amount INTEGER NOT NULL CHECK (typeof(amount) = 'integer' AND amount >= 0 AND amount <= 9007199254740991),
  PRIMARY KEY(account_id, metric, period)
);
CREATE TABLE IF NOT EXISTS allowance_anchors_v2 (
  account_id TEXT NOT NULL, metric TEXT NOT NULL, period TEXT NOT NULL,
  baseline INTEGER NOT NULL CHECK (typeof(baseline) = 'integer' AND baseline >= 0 AND baseline <= 9007199254740991), cutoff INTEGER NOT NULL CHECK (typeof(cutoff) = 'integer' AND cutoff >= 0 AND cutoff <= 9007199254740991),
  PRIMARY KEY(account_id, metric, period)
);
CREATE TABLE IF NOT EXISTS allowance_settlements_v2 (
  account_id TEXT NOT NULL, id TEXT NOT NULL, actual_ai INTEGER NOT NULL CHECK (typeof(actual_ai) = 'integer' AND actual_ai >= 0 AND actual_ai <= 9007199254740991), completed_at INTEGER NOT NULL CHECK (typeof(completed_at) = 'integer' AND completed_at >= 0 AND completed_at <= 9007199254740991),
  completion_cycle TEXT NOT NULL, completion_day TEXT NOT NULL,
  PRIMARY KEY(account_id, id)
);
CREATE TABLE IF NOT EXISTS allowance_migrations_v2 (name TEXT PRIMARY KEY);
CREATE TRIGGER IF NOT EXISTS allowance_pending_v2_insert AFTER INSERT ON allowance_reservations BEGIN
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'requests', NEW.requests) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.requests;
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'cpuMs', NEW.cpu_ms) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.cpu_ms;
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'd1Reads', NEW.d1_reads) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.d1_reads;
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'd1Writes', NEW.d1_writes) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.d1_writes;
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'd1StorageBytes', NEW.d1_storage_bytes) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.d1_storage_bytes;
  INSERT INTO allowance_pending_v2 VALUES (NEW.account_id, 'aiNeurons', NEW.ai_neurons) ON CONFLICT(account_id, metric) DO UPDATE SET amount = amount + NEW.ai_neurons;
END;
-- Raw settlement writes must preserve the same ledger invariants as the API.
CREATE TRIGGER IF NOT EXISTS allowance_settlement_v2_guard BEFORE INSERT ON allowance_settlements_v2 BEGIN
  SELECT CASE WHEN NOT EXISTS (SELECT 1 FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id
    AND NEW.completed_at >= r.cycle_start AND date(NEW.completed_at / 1000, 'unixepoch') = NEW.completion_day
    AND r.ai_day IN (NEW.completion_day, date(NEW.completion_day, '-1 day'))
    AND (CAST(r.cycle_start AS TEXT) = NEW.completion_cycle OR EXISTS (SELECT 1 FROM allowance_cycles c
      WHERE c.account_id = r.account_id AND c.cycle_start = r.cycle_start AND CAST(c.cycle_end AS TEXT) = NEW.completion_cycle)))
    OR NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'requests' AND p.amount >= r.requests AND r.requests >= 0 AND typeof(r.requests) = 'integer') OR
    NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'cpuMs' AND p.amount >= r.cpu_ms AND r.cpu_ms >= 0 AND typeof(r.cpu_ms) = 'integer') OR
    NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'd1Reads' AND p.amount >= r.d1_reads AND r.d1_reads >= 0 AND typeof(r.d1_reads) = 'integer') OR
    NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'd1Writes' AND p.amount >= r.d1_writes AND r.d1_writes >= 0 AND typeof(r.d1_writes) = 'integer') OR
    NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'd1StorageBytes' AND p.amount >= r.d1_storage_bytes AND r.d1_storage_bytes >= 0 AND typeof(r.d1_storage_bytes) = 'integer') OR
    NOT EXISTS (SELECT 1 FROM allowance_pending_v2 p JOIN allowance_reservations r ON r.account_id = p.account_id WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND p.metric = 'aiNeurons' AND p.amount >= r.ai_neurons AND r.ai_neurons >= 0 AND typeof(r.ai_neurons) = 'integer')
    THEN RAISE(ABORT, 'invalid settlement') END;
END;
CREATE TRIGGER IF NOT EXISTS allowance_settlement_v2_insert AFTER INSERT ON allowance_settlements_v2 BEGIN
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT requests FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'requests';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'requests', CAST(r.cycle_start AS TEXT), r.requests FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'requests', NEW.completion_cycle, r.requests FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND NEW.completion_cycle <> CAST(r.cycle_start AS TEXT) ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT cpu_ms FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'cpuMs';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'cpuMs', CAST(r.cycle_start AS TEXT), r.cpu_ms FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'cpuMs', NEW.completion_cycle, r.cpu_ms FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND NEW.completion_cycle <> CAST(r.cycle_start AS TEXT) ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT d1_reads FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'd1Reads';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1Reads', CAST(r.cycle_start AS TEXT), r.d1_reads FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1Reads', NEW.completion_cycle, r.d1_reads FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND NEW.completion_cycle <> CAST(r.cycle_start AS TEXT) ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT d1_writes FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'd1Writes';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1Writes', CAST(r.cycle_start AS TEXT), r.d1_writes FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1Writes', NEW.completion_cycle, r.d1_writes FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND NEW.completion_cycle <> CAST(r.cycle_start AS TEXT) ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT d1_storage_bytes FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'd1StorageBytes';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1StorageBytes', 'stock', r.d1_storage_bytes FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'd1StorageBytes', 'stock', r.d1_storage_bytes FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND 'stock' <> 'stock' ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  UPDATE allowance_pending_v2 SET amount = amount - (SELECT ai_neurons FROM allowance_reservations WHERE account_id = NEW.account_id AND id = NEW.id) WHERE account_id = NEW.account_id AND metric = 'aiNeurons';
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'aiNeurons', r.ai_day, NEW.actual_ai FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
  INSERT INTO allowance_settled_v2 SELECT NEW.account_id, 'aiNeurons', NEW.completion_day, NEW.actual_ai FROM allowance_reservations r WHERE r.account_id = NEW.account_id AND r.id = NEW.id AND NEW.completion_day <> r.ai_day ON CONFLICT(account_id, metric, period) DO UPDATE SET amount = amount + excluded.amount;
END;

CREATE TABLE IF NOT EXISTS browser_audit_work (
  audit_id TEXT PRIMARY KEY,
  state TEXT NOT NULL CHECK (state IN ('capturing','ready','assessing','finished')),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS browser_audit_work_expiry ON browser_audit_work(expires_at);

-- Retained objects share the original capture's strict expiration.
CREATE TABLE IF NOT EXISTS retained_snapshots (
  audit_id TEXT PRIMARY KEY,
  object_prefix TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('pending', 'ready')),
  html_size INTEGER, html_hash TEXT, snapshot_size INTEGER, snapshot_hash TEXT,
  profile_state TEXT CHECK (profile_state IS NULL OR profile_state IN ('pending', 'ready')),
  profile_size INTEGER, profile_hash TEXT,
  facts_state TEXT CHECK (facts_state IS NULL OR facts_state IN ('pending', 'ready')),
  facts_size INTEGER, facts_hash TEXT,
  inputs_state TEXT CHECK (inputs_state IS NULL OR inputs_state IN ('pending', 'ready')),
  inputs_size INTEGER, inputs_hash TEXT,
  prepared_state TEXT CHECK (prepared_state IS NULL OR prepared_state IN ('pending', 'ready')),
  prepared_size INTEGER, prepared_hash TEXT
);
CREATE INDEX IF NOT EXISTS retained_snapshots_expiry ON retained_snapshots(expires_at);

-- Browser admission tables used by native Quick Actions and legacy holds.
CREATE TABLE IF NOT EXISTS browser_allowance_cycles (
  account_id TEXT NOT NULL, cycle_start INTEGER NOT NULL, cycle_end INTEGER NOT NULL,
  usage_highwater INTEGER NOT NULL, baseline INTEGER NOT NULL, cutoff INTEGER NOT NULL, peak_highwater INTEGER NOT NULL, peak_baseline INTEGER NOT NULL, peak_cutoff INTEGER NOT NULL, observed_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, cycle_start)
);
CREATE TABLE IF NOT EXISTS browser_allowance_leases (
  account_id TEXT NOT NULL, id TEXT NOT NULL, cycle_start INTEGER NOT NULL,
  duration_ms INTEGER NOT NULL, created_at INTEGER NOT NULL, launch_started_at INTEGER, session_id TEXT,
  actual_ms INTEGER, settled_at INTEGER, PRIMARY KEY (account_id, id),
  UNIQUE (account_id, session_id)
);
CREATE INDEX IF NOT EXISTS browser_allowance_pending ON browser_allowance_leases(account_id, settled_at);

CREATE TABLE IF NOT EXISTS quick_action_allowance_cycles (
  account_id TEXT NOT NULL, cycle_start INTEGER NOT NULL, cycle_end INTEGER NOT NULL,
  usage_highwater INTEGER NOT NULL, baseline INTEGER NOT NULL, cutoff INTEGER NOT NULL, observed_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, cycle_start)
);
CREATE TABLE IF NOT EXISTS quick_action_allowance_leases (
  account_id TEXT NOT NULL, id TEXT NOT NULL, cycle_start INTEGER NOT NULL,
  duration_ms INTEGER NOT NULL, created_at INTEGER NOT NULL, started_at INTEGER,
  actual_ms INTEGER, settled_at INTEGER, PRIMARY KEY (account_id, id)
);
CREATE INDEX IF NOT EXISTS quick_action_allowance_pending ON quick_action_allowance_leases(account_id, settled_at);

-- Old deployments still insert legacy leases directly during a cutover. The
-- database must serialize both generations even before those deployments update.
-- Once Quick usage starts, old code cannot account for it, so legacy admission
-- remains disabled for this account even after the Quick lease settles.
CREATE TRIGGER IF NOT EXISTS browser_allowance_block_during_quick_action
BEFORE INSERT ON browser_allowance_leases
WHEN NEW.settled_at IS NULL AND EXISTS (
  SELECT 1 FROM quick_action_allowance_leases
  WHERE account_id=NEW.account_id AND (settled_at IS NULL OR started_at IS NOT NULL)
)
BEGIN
  SELECT RAISE(IGNORE);
END;
CREATE TABLE IF NOT EXISTS prepared_assessment_jobs (
  audit_id TEXT NOT NULL, prepared_hash TEXT NOT NULL, policy_version TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('waiting','running','complete','failed','budget_wait','uncertain')),
  owner TEXT, lease_until INTEGER, attempts INTEGER NOT NULL DEFAULT 0,
  retry_at INTEGER, code TEXT, updated_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
  PRIMARY KEY (audit_id, prepared_hash, policy_version)
);
CREATE INDEX IF NOT EXISTS prepared_assessment_jobs_recovery ON prepared_assessment_jobs(state, retry_at, lease_until);
CREATE INDEX IF NOT EXISTS prepared_assessment_jobs_expiry ON prepared_assessment_jobs(expires_at);
CREATE TABLE IF NOT EXISTS prepared_assessment_checkpoints (
  audit_id TEXT NOT NULL, prepared_hash TEXT NOT NULL, policy_version TEXT NOT NULL,
  checkpoint_key TEXT NOT NULL, input_digest TEXT NOT NULL, owner TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('started','completed','failed','uncertain')),
  output_json TEXT, code TEXT, updated_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
  PRIMARY KEY (audit_id, prepared_hash, policy_version, checkpoint_key)
);
CREATE INDEX IF NOT EXISTS prepared_assessment_checkpoints_expiry ON prepared_assessment_checkpoints(expires_at);
CREATE TABLE IF NOT EXISTS audit_pipeline_state (
  audit_id TEXT PRIMARY KEY,
  version TEXT NOT NULL,
  state_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS audit_pipeline_expiry ON audit_pipeline_state(expires_at);

CREATE TABLE IF NOT EXISTS audit_queue_jobs (
  audit_id TEXT PRIMARY KEY,
  phase TEXT NOT NULL CHECK (phase IN ('capture','prepare','assess')),
  sequence INTEGER NOT NULL DEFAULT 0,
  state TEXT NOT NULL CHECK (state IN ('staged','dispatching','waiting','running','terminalizing','complete')),
  owner TEXT, lease_until INTEGER, code TEXT,
  updated_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
  rubric_version TEXT NOT NULL DEFAULT '3.0.0' CHECK(rubric_version IN ('3.0.0','4.0.0'))
);
CREATE INDEX IF NOT EXISTS audit_queue_expiry ON audit_queue_jobs(expires_at);

-- Analytics are estimated; reservations deliberately overlap the account total.
CREATE TABLE IF NOT EXISTS audit_queue_receipts (
  account_id TEXT PRIMARY KEY, subscription_id TEXT NOT NULL,
  cycle_start INTEGER NOT NULL, cycle_end INTEGER NOT NULL,
  observed_at INTEGER NOT NULL, operations INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS audit_queue_reservations (
  account_id TEXT NOT NULL, day_start INTEGER NOT NULL,
  operations INTEGER NOT NULL CHECK (operations > 0),
  PRIMARY KEY (account_id, day_start)
);

CREATE TABLE IF NOT EXISTS model_attempts (
  attempt_id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('live','replay')),
  audit_id TEXT,
  prepared_hash TEXT,
  model TEXT NOT NULL,
  gateway TEXT NOT NULL,
  stage TEXT NOT NULL,
  prompt_version TEXT NOT NULL,
  response_schema_version INTEGER NOT NULL,
  input_digest TEXT NOT NULL,
  request_bytes INTEGER NOT NULL,
  expected_question_ids_json TEXT NOT NULL CHECK (json_valid(expected_question_ids_json)),
  status TEXT NOT NULL CHECK (status IN ('pending','received','complete','incomplete')),
  outcome TEXT,
  http_status INTEGER,
  model_elapsed_ms INTEGER,
  neurons REAL,
  response_origin TEXT CHECK (response_origin IN ('http','saved_model_output')),
  response_body_base64 TEXT,
  response_truncated INTEGER NOT NULL DEFAULT 0 CHECK (response_truncated IN (0,1)),
  response_digest TEXT,
  results_digest TEXT,
  measured INTEGER,
  unmeasured INTEGER,
  earned_points REAL,
  final_score REAL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS model_attempts_expiry ON model_attempts(expires_at);
CREATE TABLE IF NOT EXISTS model_question_results (
  attempt_id TEXT NOT NULL REFERENCES model_attempts(attempt_id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  answer TEXT CHECK (answer IN ('pass','fail')),
  reason TEXT CHECK (reason IS NULL OR length(reason) <= 300),
  evidence_ids_json TEXT NOT NULL CHECK (json_valid(evidence_ids_json)),
  evidence_json TEXT NOT NULL CHECK (json_valid(evidence_json)),
  validation_status TEXT NOT NULL,
  points REAL,
  max_points REAL NOT NULL,
  PRIMARY KEY (attempt_id, question_id)
);

CREATE TABLE IF NOT EXISTS audit_result_outbox (
  audit_id TEXT PRIMARY KEY REFERENCES audits(id) ON DELETE CASCADE,
  sequence INTEGER NOT NULL, status TEXT NOT NULL CHECK(status IN ('complete','incomplete')),
  report_json TEXT NOT NULL CHECK(json_valid(report_json)), assessed_url TEXT NOT NULL,
  checks_completed_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, write_token TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS audit_check_results (
  audit_id TEXT NOT NULL REFERENCES audit_result_outbox(audit_id) ON DELETE CASCADE,
  component_id TEXT NOT NULL, result_json TEXT NOT NULL CHECK(json_valid(result_json)),
  PRIMARY KEY(audit_id,component_id)
);
CREATE INDEX IF NOT EXISTS audit_result_outbox_expiry ON audit_result_outbox(expires_at);
