import type { AuditProgress } from '../progress.mjs'

// The backend owns this proposed wire contract. Keep frontend view models separate.
export type AssessmentStatus = 'pending' | 'complete' | 'incomplete' | 'unable_to_assess'
export type CheckStatus = 'measured' | 'not_measured' | 'not_applicable'
export type Pillar = 'structure' | 'content'

export interface Submission {
  url: string
}

export interface Problem {
  code: string
  message: string
  retryAfterSeconds: number | null
}

export interface Evidence {
  id: string
  url: string
  method: 'raw' | 'rendered' | 'synthetic'
  kind: 'source_excerpt' | 'derived_observation'
  observedAt: string
  location: string
  excerpt: string
}

export interface CheckComponent {
  id: string
  maxPoints: number
  availablePoints?: number
  status: CheckStatus
  fraction: number | null
  points: number | null
  evidenceIds: string[]
  reason: string | null
}

export interface Subcheck extends CheckComponent {
  // Supplied by grouped rubric versions 3.0.0 and 4.0.0. An unresolved combined row can still have verified points.
  earnedPoints?: number
  components?: CheckComponent[]
  presentation?: { name: string; description: string; improve: string; fullCredit: string }
}

export interface Criterion {
  id: string
  pillar: Pillar
  maxPoints: number
  points: number
  complete: boolean
  subchecks: Subcheck[]
}

export interface PriorityFix {
  id: string
  title: string
  owner: string
  checkIds: string[]
  evidenceIds: string[]
  recoverablePoints: number | null
  condition: string
}

export interface AuditReport {
  status: 'complete' | 'incomplete'
  rubricVersion: string
  contractVersion?: '1.0.0'
  engineVersion?: string
  categoryVersion?: string
  category: string | null
  productName: string | null
  variant: string | null
  market: string | null
  currency: string | null
  score: { total: number; structure: number; content: number } | null
  scoreBasis?: 'earned_points'
  earnedPoints: number
  criteria: Criterion[]
  evidence: Evidence[]
  fixes: PriorityFix[]
  coverage: {
    semantic?: { model: string; version: string }
    measured: number
    notMeasured: number
    notApplicable?: number
    total: number
    category: string | null
    extraction: { html: boolean; bodyText: boolean; usable: boolean; visibility: 'unknown'; jsonLdTruncated: boolean } | null
    limitations: string[]
  }
}

export interface Assessment {
  version: '1'
  id: string
  status: AssessmentStatus
  statusUrl: string
  progress?: AuditProgress
  submittedUrl: string
  assessedUrl: string | null
  createdAt: string
  checksCompletedAt?: string | null
  completedAt: string | null
  expiresAt: string
  cache: { hit: boolean; validUntil: string | null }
  report: AuditReport | null
  error: Problem | null
}

export interface ErrorResponse {
  version: '1'
  error: Problem
}
