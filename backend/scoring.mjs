import {isPreparedObservations} from './prepared-derived.mjs';
// Deterministic observations only. An unobserved field is not proof of absence.
import rubricV1 from '../config/rubric.v1.json' with { type: 'json' };
import rubricV2 from '../config/rubric.v2.json' with { type: 'json' };
import rubricV3 from '../config/rubric.v3.mjs';
import rubricV4 from '../config/rubric.v4.mjs';
import { presentRubricV3, presentRubricV4 } from './rubric-presentation.mjs';
import { assessBinaryPolicy, enforceBinaryContent } from './rubric-policy.mjs';
import { assessSourceAccessibility } from './structure-accessibility.mjs';
import { inspectProductJsonLdPresence, inspectRevisedProductSchema } from './structure-schema.mjs';
import categories from '../config/categories.v1.2.json' with { type: 'json' };
import crawlerRegistry from '../config/crawlers.v1.json' with { type: 'json' };
import { scoreProductFields } from './product-fields.mjs';
import { selectProductVariant } from './product-variants.mjs';
import { assessWebsiteGuides } from './website-guides.mjs';
import { scoreProductLabels } from './product-labels.mjs';
import { assessContentFacts } from './fact-grading.mjs';
import { assessContent } from './content-assessment.mjs';
import { assessSupport } from './support-assessment.mjs';
import { inspectProductSchema, assessStructure } from './structure-assessment.mjs';
import { scoreReference } from '../scripts/scoring-foundations.mjs';
import { isValidatedCategoryProfile } from './category-profile.mjs';
import { isValidatedRubricAssessment } from './ai-rubric-assessment.mjs';
import { applyRubricAssessment } from './ai-rubric-scoring.mjs';

export const RUBRIC_VERSION = rubricV3.version;
export const ENGINE_VERSION = '2.2.1';
const CRAWLER_GROUPS = [
  ['S5.search', crawlerRegistry.scoring.search.botIds],
  ['S5.ai-retrieval', crawlerRegistry.scoring.aiRetrieval.botIds],
].map(([id, botIds]) => ({ id, bots: crawlerRegistry.bots.filter(bot => botIds.includes(bot.id)) }));

const PRODUCT_FIXES = {
  'S2.offer': {
    id: 'complete-structured-offer',
    title: 'Complete the structured offer',
    condition: 'If the associated offer supplies a valid price and currency and a recognized availability value.',
  },
  'S2.identifiers': {
    id: 'complete-structured-identifiers',
    title: 'Complete the structured brand and identifiers',
    condition: 'If the product has an applicable identifier and the associated record publishes it and the brand.',
  },
};

const schemaType = (types, type) => types.includes(type) || types.includes('https://schema.org/' + type) || types.includes('http://schema.org/' + type);
const SCHEMA_CONTEXTS = new Set(['https://schema.org', 'https://schema.org/', 'http://schema.org', 'http://schema.org/']);

/** Score supported observations from a bounded retrieved document. */
// Explicit historical replay keeps earlier rubric assertions stable.
export function scoreAuditV1(snapshot, extracted, options = {}) { return scoreAuditVersion(snapshot, extracted, options, rubricV1); }
export function scoreAuditV2(snapshot, extracted, options = {}) { return scoreAuditVersion(snapshot, extracted, options, rubricV2); }
export function scoreAudit(snapshot, extracted, options = {}) {
  const version = options.rubricVersion ?? rubricV3.version;
  if (version === rubricV4.version) return presentRubricV4(scoreAuditVersion(snapshot, extracted, options, rubricV4));
  if (version !== rubricV3.version) throw new TypeError('Unsupported rubric version');
  return presentRubricV3(scoreAuditVersion(snapshot, extracted, options, rubricV3));
}
function scoreAuditVersion(snapshot, extracted, { category = null, semantic = null, validatedFacts = null, categoryProfile = null, initialExtracted = null, aiAssessment = null, graniteAssessment = null, requireAiAssessment = false, deterministicExtracted = null, programmaticStructure = null } = {}, rubric) {
  const legacy = rubric.version === '1.0.0';
  const current = rubric === rubricV3 || rubric === rubricV4;
  // Browser retrieval supplies two observations from one navigation. Source
  // checks retain their original input; content checks use the rendered input.
  const sourceExtracted = legacy ? extracted : (initialExtracted ??
    (current && ['browser', 'browser_api_content'].includes(snapshot?.retrievalMethod) ? null : extracted));
  const profile = !legacy && isValidatedCategoryProfile(categoryProfile) ? categoryProfile : null;
  const canonicalExtracted = extracted;
  const aiValidated = !legacy && isValidatedRubricAssessment(aiAssessment, snapshot, canonicalExtracted);
  // AI validation is bound to the untouched canonical input; local observations may
  // use a separately derived view of the same verified prepared page.
  const preparedDerived = isPreparedObservations(deterministicExtracted, snapshot);
  const preparedStructureInput = current && Boolean(programmaticStructure?.product || programmaticStructure?.support || programmaticStructure?.policies) && snapshot?.preprocessing?.representation === 'cleaned_rendered_html' && snapshot.preprocessing.version === 'simplified-html-v1';
  extracted = preparedDerived ? deterministicExtracted : extracted;
  let categoryRegistry = profile ? { ...categories, categories: [...categories.categories.filter(c => c.id !== profile.id), profile] } : categories;
  const SUBCHECKS = rubric.criteria.flatMap(criterion => criterion.subchecks);
  const maxPoints = Object.fromEntries(SUBCHECKS.map(check => [check.id, check.maxPoints]));
  const checks = Object.fromEntries(SUBCHECKS.map(check => [check.id, { status: 'not_measured' }]));
  const evidence = [];
  let productName = null;
  let variant = null;
  const fixes = [];
  let currency = null;
  const sourceUrl = snapshot?.url;
  const observedAt = snapshot?.observedAt;
  const addEvidence = (url, location, excerpt, method = 'raw') => {
    const item = { id: `e${evidence.length + 1}`, url, method, kind: 'derived_observation',
      observedAt, location, excerpt };
    evidence.push(item);
    return item.id;
  };
  const scoreFields = (record, addFieldEvidence) => {
    for (const [checkId, field] of Object.entries(scoreProductFields(record, sourceUrl))) {
      const evidenceId = addFieldEvidence(field.excerpt);
      checks[checkId] = { status: 'measured', fraction: field.fraction, evidence: evidenceId };
      if (field.currency) currency = field.currency;
      if (field.fraction < 1) fixes.push({
        ...PRODUCT_FIXES[checkId], owner: 'Web developer', checkIds: [checkId],
        evidenceIds: [evidenceId], recoverablePoints: maxPoints[checkId] * (1 - field.fraction),
      });
    }
  };
  // A Product JSON-LD record proves a parseable entity, but its association with
  // the selected product is ambiguous without additional page context.
  const scripts = Array.isArray(extracted?.jsonLd) ? extracted.jsonLd : [];
  const products = [];
  const groups = [];
  let scriptsComplete = !snapshot?.htmlLimited && Array.isArray(extracted?.jsonLd) && scripts.length < 100 && extracted?.coverage?.jsonLdTruncated === false;
  for (const [index, script] of (legacy ? scripts.entries() : [])) {
    if (typeof script !== 'string' || script.length >= 8192) { scriptsComplete = false; continue; }
    let records, context, graphContainer;
    try {
      const parsed = JSON.parse(script);
      context = parsed?.['@context'];
      graphContainer = Array.isArray(parsed?.['@graph']) ? parsed : null;
      if (parsed && Object.hasOwn(parsed, '@context') && !SCHEMA_CONTEXTS.has(context)) scriptsComplete = false;
      records = Array.isArray(parsed) ? parsed : [parsed, ...(Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : [])];
    } catch { scriptsComplete = false; continue; }
    for (const record of records) {
      if (!record || typeof record !== 'object') continue;
      if (['@included', '@nest', '@reverse'].some(key => Object.hasOwn(record, key)) ||
          (record !== graphContainer && Object.hasOwn(record, '@graph'))) scriptsComplete = false;
      const types = [record['@type']].flat();
      const ownsContext = Object.hasOwn(record, '@context');
      const effectiveContext = ownsContext ? record['@context'] : context;
      if (ownsContext && !SCHEMA_CONTEXTS.has(effectiveContext)) scriptsComplete = false;
      const isGroup = schemaType(types, 'ProductGroup');
      if (!isGroup && !schemaType(types, 'Product')) continue;
      if (!SCHEMA_CONTEXTS.has(effectiveContext)) { scriptsComplete = false; continue; }
      if (isGroup) groups.push({ record, index });
      else products.push({ record, index });
    }
  }
  if (legacy && products.length && typeof sourceUrl === 'string' && typeof snapshot?.observedAt === 'string') {
    const addProductEvidence = (index, excerpt) =>
      addEvidence(sourceUrl, `script[type="application/ld+json"] at extracted index ${index}`, excerpt);
    const id = addProductEvidence(products[0].index, scriptsComplete ? 'Product' : 'Observed a schema.org Product candidate in retained JSON-LD.');
    checks['S2.entity'] = { status: 'measured', fraction: 0.5, evidence: id };
    // Score properties only for an explicitly associated schema.org Product.
    // Non-string and short values are ambiguous rather than confirmed omissions.
    if (scriptsComplete && products.length === 1 && groups.length === 0) {
      const { record, index } = products[0];
      let associated = false;
      try {
        associated = typeof record.url === 'string' && new URL(record.url, sourceUrl).href === new URL(sourceUrl).href &&
          !['@id', 'hasVariant', 'isVariantOf', 'variesBy'].some(key => Object.hasOwn(record, key));
      } catch { /* Unknown context or URL does not establish association. */ }
      const meaningful = (value, minimum) => typeof value === 'string' && value.trim().length >= minimum && /[\p{L}\p{N}]/u.test(value);
      const validImage = value => {
        if (typeof value !== 'string' || !value.trim()) return false;
        try { return ['http:', 'https:'].includes(new URL(value, sourceUrl).protocol); } catch { return false; }
      };
      const values = { name: meaningful(record.name, 3), description: meaningful(record.description, 20),
        image: validImage(record.image) || (Array.isArray(record.image) && record.image.length > 0 && record.image.every(validImage)) };
      if (associated && values.name) {
        productName = record.name.trim().slice(0, 160);
        evidence[0].excerpt = 'One schema.org Product explicitly identifies the audited URL.';
        checks['S2.entity'] = { status: 'measured', fraction: 1, evidence: id };
      }
      const present = Object.keys(values).filter(key => values[key]);
      const missing = Object.keys(values).filter(key => !Object.hasOwn(record, key));
      if (associated && present.length + missing.length === 3) {
        const excerpt = `Product properties present: ${present.join(', ') || 'none'}${missing.length ? `; absent from record: ${missing.join(', ')}` : ''}.`;
        const coreId = addProductEvidence(index, excerpt);
        const fraction = present.length / 3;
        checks['S2.core-properties'] = { status: 'measured', fraction, evidence: coreId };
        if (missing.length && productName) fixes.push({
          id: 'publish-structured-product-properties',
          title: 'Complete the structured product properties',
          owner: 'Web developer', checkIds: ['S2.core-properties'], evidenceIds: [coreId],
          recoverablePoints: 2 - 2 * fraction,
          condition: `If the same audited Product record supplies meaningful ${missing.join(', ')} values and its association remains clear.`,
        });
      }
      if (associated && values.name) {
        for (const [checkId, label] of Object.entries(scoreProductLabels(record, extracted.labelEvidence))) {
          const evidenceId = addEvidence(sourceUrl, label.location, label.excerpt);
          checks[checkId] = { status: 'measured', fraction: label.fraction, evidence: evidenceId };
        }
        scoreFields(record, excerpt => addProductEvidence(index, excerpt));
      }
    }
  }
  if (legacy && scriptsComplete && groups.length === 1 && products.length === 0 &&
      typeof sourceUrl === 'string' && typeof observedAt === 'string') {
    const { record, index } = groups[0];
    const selected = selectProductVariant(record, sourceUrl);
    if (selected) {
      const location = `script[type="application/ld+json"] at extracted index ${index}; ProductGroup hasVariant[${selected.selectedIndex}]`;
      const variantEvidence = addEvidence(sourceUrl, location, selected.evidence.excerpt);
      checks['S2.variants'] = { status: 'measured', fraction: selected.evidence.fraction, evidence: variantEvidence };
      variant = selected.variant;
      scoreFields(selected.record, excerpt => addEvidence(sourceUrl, location, excerpt));
    }
  }
  if (legacy && !scriptsComplete && groups.length && typeof sourceUrl === 'string' && typeof observedAt === 'string') {
    addEvidence(sourceUrl, `script[type="application/ld+json"] at extracted index ${groups[0].index}`,
      'Observed a schema.org ProductGroup candidate in retained JSON-LD.');
  }
  if (legacy && scriptsComplete && checks['S2.entity'].fraction === 0.5) fixes.push({
    id: 'verify-product-association', title: 'Verify the structured product matches the audited page',
    owner: 'Web developer', checkIds: ['S2.entity'], evidenceIds: ['e1'], recoverablePoints: null,
    condition: 'Recovery cannot be calculated until the association is assessed.',
  });

  const crawlerPolicy = snapshot?.crawlerPolicy;
  if (crawlerPolicy?.version === crawlerRegistry.version && crawlerPolicy.httpStatus === 200 && Array.isArray(crawlerPolicy.observations) &&
      typeof crawlerPolicy.url === 'string' && typeof observedAt === 'string') {
    const blocked = [];
    let recoverablePoints = 0;
    for (const { id, bots } of CRAWLER_GROUPS) {
      const statuses = bots.map(bot => {
        const observations = crawlerPolicy.observations.filter(observation => observation?.botId === bot.id);
        return observations.length === 1 ? observations[0].status : null;
      });
      if (!bots.length || !statuses.every(status => status === 'allowed' || status === 'disallowed')) continue;
      const fraction = statuses.filter(status => status === 'allowed').length / bots.length;
      const summary = bots.map((bot, index) => `${bot.name}: ${statuses[index]}`).join(', ');
      const evidenceId = addEvidence(crawlerPolicy.url, 'robots.txt policy for the final product URL', summary);
      checks[id] = { status: 'measured', fraction, evidence: evidenceId };
      if (fraction < 1) {
        blocked.push({ id, evidenceId });
        recoverablePoints += maxPoints[id] * (1 - fraction);
      }
    }
    if (blocked.length) fixes.push({
      id: 'review-product-crawler-access', title: 'Review crawler access to the product page',
      owner: 'Web developer', checkIds: blocked.map(check => check.id),
      evidenceIds: blocked.map(check => check.evidenceId), recoverablePoints,
      condition: 'If the site intends to permit these crawlers and its effective robots policy allows them on the audited URL.',
    });
  }
  const sitemap = snapshot?.sitemap;
  if (sitemap && typeof observedAt === 'string') {
    for (const [id, url, location, excerpt] of [
      ['S6.usable', sitemap.complete === true ? sitemap.usableSource : null, 'sitemap XML document',
        'A bounded same-origin sitemap inspection verified a parseable URL listing.'],
      ['S6.inclusion', sitemap.inclusionSource, 'sitemap XML url/loc',
        'A sitemap URL entry exactly matches the final audited product URL.'],
    ]) {
      if (typeof url !== 'string' || !url) continue;
      checks[id] = { status: 'measured', fraction: 1, evidence: addEvidence(url, location, excerpt) };
    }
  }
  if (snapshot?.guides && typeof sourceUrl === 'string' && typeof observedAt === 'string') {
    for (const [id, finding] of Object.entries(assessWebsiteGuides(snapshot.guides, sourceUrl))) {
      if (!Object.hasOwn(checks, id)) continue;
      checks[id] = { status: 'measured', fraction: finding.fraction,
        evidence: addEvidence(finding.url, finding.location, finding.excerpt) };
    }
  }
  if (extracted?.productHtml || !legacy) {
    const hasHtml = Boolean(extracted?.productHtml);
    const schema = hasHtml && !(preparedStructureInput && programmaticStructure.product) ? inspectProductSchema(snapshot, sourceExtracted) : {findings:{},product:null};
    const content = !hasHtml ? {findings:{},facts:{},category,productName:null} : validatedFacts ? assessContentFacts(snapshot, extracted, validatedFacts) : assessContent(snapshot, extracted, { category, categoryProfile: profile, product: schema.product });
    if (!validatedFacts && semantic?.status === 'assessed' && semantic?.version === '1.0.0') content.findings = {...content.findings,...Object.fromEntries(Object.entries(semantic.findings).filter(([id,f])=>!f.validationFailed || content.findings[id]?.status !== 'measured'))};
    category = content.category;
    productName = content.productName || productName;
    variant = content.variant || schema.variant || variant;
    currency = content.currency || currency;
    const semanticFindings = !validatedFacts && semantic?.version === '1.0.0' && semantic?.status === 'assessed' ? Object.fromEntries(Object.entries(semantic.findings).filter(([id,f])=>!f.validationFailed || content.findings[id]?.status !== 'measured')) : {};
    const revisedSchema = legacy ? null : preparedStructureInput && programmaticStructure.product ? {findings:{}, product:null} : inspectRevisedProductSchema(snapshot, sourceExtracted);
    const structure = assessStructure(snapshot, extracted, { schema, content });
    if (!legacy && !productName && typeof revisedSchema.product?.name === 'string') productName = revisedSchema.product.name.trim().slice(0,160);
    if (!legacy && !hasHtml && revisedSchema.product) {
      for (const [id, finding] of Object.entries(scoreProductLabels(revisedSchema.product, extracted?.labelEvidence))) {
        const evidenceId = addEvidence(sourceUrl, finding.location, finding.excerpt);
        checks[id] = {status:'measured',fraction:finding.fraction,evidence:evidenceId};
      }
    }
    const observations = { ...(legacy ? schema.findings : revisedSchema.findings),
      ...(legacy ? structure : Object.fromEntries(Object.entries(structure).filter(([id]) => !id.startsWith('S1.')))),
      ...(!legacy ? assessSourceAccessibility(snapshot, sourceExtracted) : {}),
      ...content.findings, ...semanticFindings, ...(hasHtml ? assessSupport(snapshot, extracted) : {}) };
    if (current) {
      observations['C5.consistency'] = { status: 'not_measured', reason: 'A complete shopper-visible comparison inventory was not verified.' };
      observations['C5.claim-support'] = { status: 'not_measured', reason: 'A complete material claim inventory was not verified.' };
    }
    if (current) for (const kind of ['shipping', 'returns']) {
      const id = `C3.${kind}`;
      observations[id] = assessBinaryPolicy(kind, content.findings[id], { snapshot, extracted });
    }
    if (!(preparedStructureInput && programmaticStructure.product) && Object.hasOwn(checks, 'S2.json-ld')) {
      const presence = inspectProductJsonLdPresence(snapshot, extracted);
      if (presence) observations['S2.json-ld'] = presence;
    }
    const localProduct = preparedStructureInput ? programmaticStructure.product : null;
    const localSupport = preparedStructureInput ? programmaticStructure.support : null;
    const localPolicies = preparedStructureInput ? programmaticStructure.policies : null;
    const policyIds = ['C3.shipping', 'C3.returns'];
    const productIds = ['S2.json-ld','S2.syntax','S2.entity','S2.variants','S2.offer','S2.identifiers','S3.identity','S3.price','S3.availability','S3.optional-claims'];
    const supportIds = ['S5.search','S5.ai-retrieval','S6.usable','S6.inclusion','S7.identity','S7.links'];
    if (localProduct) for (const id of productIds) if (localProduct[id]) observations[id] = localProduct[id];
    if (localSupport) for (const id of supportIds) if (localSupport[id]) observations[id] = localSupport[id];
    if (localPolicies) for (const id of policyIds) if (localPolicies[id]) observations[id] = localPolicies[id];
    const renderedProduct = extracted?.productHtml;
    if (current && snapshot?.retrievalMethod === 'browser' && !snapshot.htmlLimited && !snapshot.browser?.coverage?.renderedLimited &&
        renderedProduct?.complete === true && renderedProduct.visibility === 'computed' && renderedProduct.images?.length === 0) {
      observations['S4.image-alternatives'] = {
        status: 'not_applicable', rule: 'no_informative_images', url: sourceUrl, location: 'rendered main product region',
        justification: 'A complete inspection found no visible product images.',
        excerpt: 'No visible image elements were present in the inspected main product region.',
      };
    }
    if (preparedDerived) {
      // Serialized rendered HTML cannot establish computed image visibility or
      // prove that a missing title/heading was absent from the original page.
      if (current) observations['S4.image-alternatives'] = { status: 'not_measured', reason: 'Serialized rendered HTML does not establish which images are informative or visible.' };
      else delete observations['S4.image-alternatives'];
      const html = extracted.productHtml;
      const heading = typeof html?.identity === 'string' ? html.identity : html?.identity?.mainH1 || html?.headings?.find(h => h.level === 1)?.text;
      if (!extracted.title || !heading) delete observations['S4.title'];
    }
    // Replace legacy observations so unresolved new extraction cannot inherit old credit.
    for (const id of Object.keys(checks)) if ((hasHtml && !id.startsWith('S5.') && !id.startsWith('S6.')) || id.startsWith('S2.')) checks[id] = { status: 'not_measured' };
    for (const [id, finding] of Object.entries(observations)) {
      if (!Object.hasOwn(checks, id)) continue;
      const evidenceIds = [];
      const methodFor = ref => localProduct && productIds.includes(id) ? 'rendered' : localSupport && supportIds.includes(id) ? 'raw' : ['browser','browser_api_content'].includes(snapshot?.retrievalMethod) &&
        !id.startsWith('S1.') && (!id.startsWith('S2.') || id === 'S2.json-ld') &&
        (!ref.url || ref.url === sourceUrl) &&
        (id === 'S2.json-ld' || !/json.?ld|application\/ld\+json|initial:/i.test(ref.location || '')) ? 'rendered' : 'raw';
      if (finding.excerpt) evidenceIds.push(addEvidence(finding.url || sourceUrl, finding.location || 'product region', finding.excerpt,
        methodFor(finding)));
      const addRefs = (refs, prefix = '') => {
        for (const ref of refs || []) if (ref.excerpt) evidenceIds.push(addEvidence(ref.url || sourceUrl, prefix + (ref.location || 'product region'), ref.excerpt, methodFor(ref)));
      };
      addRefs(finding.evidence);
      for (const key of ['attributes','questions','comparisons','claims','policyTerms']) for (const item of finding[key] || []) {
        const label = `${item.id || item.questionId || item.field || key}: `;
        if (item.excerpt) evidenceIds.push(addEvidence(item.url || sourceUrl, label + (item.location || 'product region'), `${item.status || 'measured'}${item.fraction == null ? '' : ' fraction ' + item.fraction}. ${item.excerpt}`, methodFor(item)));
        addRefs(item.evidence, label); addRefs(item.observations, label);
      }
      checks[id] = { ...finding, evidence: evidenceIds[0], evidenceIds: [...new Set(evidenceIds)] };
    }
    const preparedStructureIds = preparedStructureInput ? [...productIds.filter(id => localProduct?.[id]), ...supportIds.filter(id => localSupport?.[id]), ...policyIds.filter(id => localPolicies?.[id])] : [];
    const preparedStructure = Object.fromEntries(preparedStructureIds.filter(id => Object.hasOwn(checks, id)).map(id => [id, checks[id]]));
    if (!legacy && requireAiAssessment && !aiValidated) {
      const technicalFailures = new Set(['S1.delivery','S1.readability','S1.configuration','S1.supporting-access','S2.entity','S2.offer','S2.identifiers','S2.variants','S3.price','S3.availability','S4.title','S7.links','S8.guidance']);
      for (const id of Object.keys(checks)) {
        const needsJudgment = /^C[1-5]\./.test(id) || id.startsWith('S4.') ||
          ['S1.delivery','S1.readability','S1.scope','S1.configuration','S1.supporting-access','S2.entity','S2.offer','S2.identifiers','S2.variants','S3.identity','S3.price','S3.availability','S3.optional-claims','S7.identity','S7.links','S8.context','S8.guidance'].includes(id);
        const establishedTechnical = !id.startsWith('C') && (checks[id].status === 'not_applicable' ||
          technicalFailures.has(id) && checks[id].status === 'measured');
        const establishedLocal = current && ['C3.shipping', 'C3.returns'].includes(id);
        if (needsJudgment && !establishedTechnical && !establishedLocal) checks[id] = { status: 'not_measured', reason: 'The required AI assessment was not available.' };
      }
      category = null;
    }
    if (aiValidated) {
      category = 'open-rubric';
      categoryRegistry = { ...categories, categories: [...categories.categories.filter(c => c.id !== category), { id: category, label: aiAssessment.profile?.category ?? 'Unclassified', decisionSupport: (aiAssessment.profile?.slots ?? []).filter(slot => slot.group.startsWith('C4.')).map(slot => ({ id: slot.id, subcheckId: slot.group, applicability: slot.applicability, condition: slot.condition })) }] };
      const policyChecks = current ? { 'C3.shipping': checks['C3.shipping'], 'C3.returns': checks['C3.returns'] } : null;
      applyRubricAssessment(checks, aiAssessment, { snapshot, extracted: canonicalExtracted, addEvidence });
      for (const [id, local] of Object.entries(policyChecks ?? {})) {
        const judged = checks[id];
        const binary = judged.status === 'measured' && [0, 1].includes(judged.fraction) && judged.evidenceIds?.length;
        if (!binary || local.status === 'not_applicable') checks[id] = local;
        else if (local.status === 'measured' && local.fraction !== judged.fraction)
          checks[id] = { status: 'not_measured', reason: 'Verified policy observations conflict.',
            evidenceIds: [...new Set([...local.evidenceIds, ...judged.evidenceIds])] };
      }
      if (current && preparedDerived) checks['S4.image-alternatives'] = { status: 'not_measured', reason: 'Serialized rendered HTML does not establish which images are informative or visible.' };
    }
    if (current) enforceBinaryContent(checks);
    if (current && graniteAssessment) {
      category = 'open-rubric';
      categoryRegistry = { ...categories, categories: [...categories.categories, {
        id: category, label: graniteAssessment.category ?? 'Unclassified', decisionSupport: []
      }] };
      for (const finding of graniteAssessment.findings) {
        const {id, answer, reason} = finding;
        if (!Object.hasOwn(checks,id)) continue;
        const evidenceIds = [...new Set(finding.evidence.map(ref =>
          addEvidence(ref.url,ref.location,ref.quote,ref.method || 'rendered')))];
        if (!answer) {
          if (checks[id].status !== 'measured') {
            const suggestion = rubric === rubricV4 && id === 'C5.useful-detail' && evidenceIds.length ? reason : null;
            checks[id] = {status:'not_measured', reason:suggestion
              ? 'The audit could not verify whether the product page answers this buying question.'
              : reason || 'Granite returned no answer for this check.',
              ...(rubric === rubricV4 ? {evidenceIds, suggestion} : {})};
          }
          continue;
        }
        checks[id] = {status:'measured',fraction:answer === 'pass' ? 1 : 0,modelJudgment:true,
          reason,evidence:evidenceIds[0],evidenceIds};
      }
    }
    // These checks are determined by the verified prepared extraction, including
    // uncertainty; model judgments cannot fill gaps or replace observations.
    Object.assign(checks, preparedStructure);
    const used = new Set(Object.values(checks).flatMap(c => c.evidenceIds || [c.evidence]).filter(Boolean));
    for (let i = evidence.length - 1; i >= 0; i--) if (!used.has(evidence[i].id)) evidence.splice(i, 1);
    fixes.length = 0;
    const actions = {
      S1: [legacy ? 'Publish readable product facts' : 'Make product information accessible in source HTML', 'Web developer'],
      S2: ['Repair product structured data', 'Web developer'],
      'S2-json-ld': ['Publish product JSON-LD on this page', 'Web developer'],
      S3: ['Align structured data with product content', 'Web developer'],
      S4: ['Improve product labels and organization', 'Content editor'],
      S5: ['Review crawler access declarations', 'Web developer'],
      S6: ['Repair product sitemap coverage', 'Web developer'],
      S7: ['Improve the site llms.txt guide', 'Web developer'],
      S8: ['Improve the site agent guide', 'Web developer'],
      C1: ['Clarify product identity and explanation', 'Content editor'],
      C2: [rubric === rubricV4 ? 'Clarify product specifications and supporting details' : 'Complete category-specific product attributes', 'Product specialist'],
      C3: ['Clarify purchase and policy information', 'Commerce team'],
      C4: ['Answer product selection questions', 'Product specialist'],
      C5: [rubric === rubricV4 ? 'Clarify product information and useful details' : 'Resolve contradictions and support material claims', 'Product specialist'],
    };
    for (const criterion of rubric.criteria) {
      const deducted = criterion.subchecks.filter(s => checks[s.id].status === 'measured' && checks[s.id].fraction < 1);
      const unknown = criterion.subchecks.some(s => checks[s.id].status === 'not_measured');
      if (!deducted.length && !unknown) continue;
      if (rubric === rubricV4) {
        for (const subcheck of criterion.subchecks.filter(s => checks[s.id].status === 'not_measured' || deducted.includes(s))) {
          const check = checks[subcheck.id];
          fixes.push({ id: 'improve-' + subcheck.id.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            title: actions[criterion.id][0], owner: actions[criterion.id][1], checkIds:[subcheck.id],
            evidenceIds:check.evidenceIds || (check.evidence ? [check.evidence] : []),
            recoverablePoints:check.status === 'not_measured' ? null : subcheck.maxPoints * (1-check.fraction),
            condition:check.suggestion || check.reason || (check.status === 'not_measured' ? 'Complete the evidence inspection to decide this check.' : 'Update the product information and audit again.') });
        }
        continue;
      }
      const denominator = criterion.subchecks.filter(s => checks[s.id].status !== 'not_applicable').reduce((sum,s) => sum+s.maxPoints,0);
      const recoverablePoints = unknown ? null : deducted.reduce((sum,s) => sum+s.maxPoints*(1-checks[s.id].fraction),0)*criterion.maxPoints/denominator;
      const affected = criterion.subchecks.filter(s => checks[s.id].status === 'not_measured' || deducted.includes(s));
      const jsonLdAction = current && affected.some(s => s.id === 'S2.json-ld')
        ? 'Inspect the rendered product page for a parseable Schema.org Product or ProductGroup JSON-LD block; publish or repair it if missing or invalid, then audit again. ' : '';
      fixes.push({ id: 'improve-' + criterion.id.toLowerCase(), title: unknown && !deducted.length ? (jsonLdAction ? 'Verify product JSON-LD on this page' : `Complete the ${criterion.id} assessment`) : actions[criterion.id][0], owner: unknown && !deducted.length ? 'Audit reviewer' : actions[criterion.id][1],
        checkIds: affected.map(s=>s.id), evidenceIds: [...new Set(affected.flatMap(s=>checks[s.id].evidenceIds || [checks[s.id].evidence]).filter(Boolean))], recoverablePoints,
        condition: jsonLdAction + (unknown ? 'Complete the affected evidence inspections before recovery can be calculated.' :
          'If every affected subcheck meets its full-credit rule in the same product context and a new audit verifies the changes. Points are conditional and may overlap in implementation effort with other actions.') });
    }
  }
  fixes.sort((a, b) => (b.recoverablePoints ?? -1) - (a.recoverablePoints ?? -1));

  const reference = scoreReference(rubric, categoryRegistry, { category, checks });
  const criteria = rubric.criteria.map(c => ({
    id: c.id, pillar: c.pillar, maxPoints: c.maxPoints,
    points: reference.criteria[c.id].points,
    complete: reference.criteria[c.id].complete,
    subchecks: c.subchecks.map(s => {
      const check = checks[s.id];
      const availablePoints = check.status === 'not_applicable' ? 0 : reference.criteria[c.id].complete ? s.maxPoints * c.maxPoints / reference.criteria[c.id].denominator : s.maxPoints;
      return { id: s.id, maxPoints: s.maxPoints, ...(extracted?.productHtml ? {availablePoints} : {}), status: check.status,
        fraction: check.fraction ?? null, points: check.status === 'measured' ? availablePoints * check.fraction : null,
        evidenceIds: check.evidenceIds || (check.evidence ? [check.evidence] : []),
        reason: check.status === 'not_measured' ? (check.reason || 'Available evidence does not establish this check.') : check.status === 'not_applicable' ? check.justification : check.modelJudgment ? check.reason : null };
    })
  }));
  const allChecks = criteria.flatMap(c => c.subchecks);
  return {
    status: snapshot?.htmlLimited ? 'incomplete' : reference.status,
    score: !snapshot?.htmlLimited && reference.status === 'complete' ? {
      total: reference.finalScore,
      structure: criteria.filter(c => c.pillar === 'structure').reduce((sum, c) => sum + c.points, 0),
      content: criteria.filter(c => c.pillar === 'content').reduce((sum, c) => sum + c.points, 0)
    } : null,
    earnedPoints: reference.earnedPoints, rubricVersion: rubric.version,
    ...(!legacy || extracted?.productHtml ? {engineVersion:legacy ? '1.1.0' : ENGINE_VERSION,categoryVersion:categories.version} : {}),
    category: categoryRegistry.categories.some(c => c.id === category) ? category : null,
    productName, variant, market: null, currency,
    criteria, evidence, fixes,
    coverage: { ...(extracted?.productHtml ? {notApplicable:allChecks.filter(c=>c.status==='not_applicable').length} : {}), ...(current && graniteAssessment ? {assessment:{mode:'ai_rubric',version:'1',category:graniteAssessment.category}} : aiValidated ? {assessment:{mode:'ai_rubric',version:aiAssessment.version,category:aiAssessment.profile?.category ?? null}} : validatedFacts ? {assessment:{mode:'validated_facts',version:validatedFacts.version}} : {}), ...(semantic?.status === 'assessed' ? {semantic:{model:semantic.model,version:semantic.version}} : {}), measured: allChecks.filter(c => c.status === 'measured').length,
      notMeasured: allChecks.filter(c => c.status === 'not_measured').length,
      total: allChecks.length, category: categoryRegistry.categories.some(c => c.id === category) ? category : null,
      ...(profile ? {categoryAssessment:{version:'1',label:profile.label,profileId:profile.id,evidence:profile.evidence}} : {}),
      extraction: extracted?.coverage ?? null,
      limitations: [...(extracted?.limitations ?? []),
        ...(current && graniteAssessment ? ['This report includes Granite judgments and any citations supplied with them.'] : (aiValidated || semantic?.status === 'assessed') ? ['Content includes model-assisted rubric judgments grounded in retrieved excerpts; claims are not independently verified.'] : []),
        ...(Object.hasOwn(checks, 'S2.json-ld') && ['browser', 'browser_api_content'].includes(snapshot?.retrievalMethod) ? [preparedStructureInput && programmaticStructure.product ? 'Structured-data checks use the verified prepared rendered page.' : 'The JSON-LD presence check uses the captured rendered page. Other structured-data checks use the initial response.'] : []),
        ...(snapshot?.htmlLimited ? [`HTML inspection stopped at the ${snapshot.htmlLimited === 'bytes' ? 'size' : 'time'} limit; later page evidence was not inspected.`] : []),
        ...(extracted?.productHtml ? [snapshot?.retrievalMethod === 'browser' && !current
          ? 'Source delivery and structured-data checks use the initial document response; content checks use the rendered product observation from the same browser visit.'
          : current && ['browser', 'browser_api_content'].includes(snapshot?.retrievalMethod)
            ? 'Content checks use captured rendered product evidence. Uncaptured policy resources and interactions remain unmeasured.'
            : profile ? 'Rules assess English source HTML using a model-generated product category and a validated assessment profile. Browser rendering is outside this inspection.'
              : 'Rules assess English source HTML and supported categories. Browser rendering is outside this inspection.']
          : ['Semantic assessment, rendering, and unobserved evidence are not scored.'])] }
  };
}
