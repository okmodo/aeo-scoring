-- Existing and in-flight audits remain pinned to their original rubric.
ALTER TABLE audit_queue_jobs ADD COLUMN rubric_version TEXT NOT NULL DEFAULT '3.0.0' CHECK(rubric_version IN ('3.0.0','4.0.0'));
