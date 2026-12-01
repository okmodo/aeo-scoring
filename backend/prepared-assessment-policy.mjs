// Internal input/job/cache policy; no public report contract change.
export const PREPARED_ASSESSMENT_POLICY = 'prepared-assessment-v3';
export const KEYED_GRANITE_ASSESSMENT_POLICY = 'prepared-assessment-granite-keyed-v1';

export function keyedGraniteEnabled(env) {
  return env.AUDIT_QUEUE_MODE === 'enabled' && env.AUDIT_AI_PROVIDER === 'granite' && env.AUDIT_GRANITE_KEYED === 'enabled';
}

export function newAuditRubricVersion(env) {
  return keyedGraniteEnabled(env) ? '4.0.0' : '3.0.0';
}

export function preparedAssessmentPolicy(provider, keyed = false, rubricVersion = '3.0.0') {
  if (provider === 'granite' && keyed) return rubricVersion === '4.0.0'
    ? `${KEYED_GRANITE_ASSESSMENT_POLICY}-rubric-v4` : KEYED_GRANITE_ASSESSMENT_POLICY;
  return provider === 'granite' ? 'prepared-assessment-granite-v2' : PREPARED_ASSESSMENT_POLICY;
}

export function configuredAssessmentProvider(value) {
  if (value == null || value === '') return 'terra';
  return value === 'terra' || value === 'granite' ? value : null;
}
