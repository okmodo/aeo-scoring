import test from 'node:test';
import assert from 'node:assert/strict';
import rubric from '../config/rubric.v4.mjs';
import { recordAnswers } from './granite-keyed-prepared.mjs';

test('v4 retains pillar totals and revised component weights', () => {
  const all = rubric.criteria.flatMap(c => c.subchecks);
  assert.equal(rubric.criteria.filter(c => c.pillar === 'structure').reduce((n,c) => n+c.maxPoints,0),40);
  assert.equal(rubric.criteria.filter(c => c.pillar === 'content').reduce((n,c) => n+c.maxPoints,0),60);
  assert.equal(all.find(c => c.id === 'S2.syntax').maxPoints,3);
  assert.equal(all.find(c => c.id === 'S2.entity').maxPoints,3);
  assert.equal(all.find(c => c.id === 'C5.clarity').maxPoints,5);
  assert.equal(all.find(c => c.id === 'C5.useful-detail').maxPoints,5);
  assert.ok(!all.some(c => ['S2.json-ld','S2.variants'].includes(c.id)));
});

test('v4 requires eligible citation and coverage for missing details and deduplicates gaps', () => {
  const ids = ['C2.essential','C5.clarity','C5.useful-detail'];
  const benchmark = { responseSchemaVersion:4, questions: ids.map(id => ({id,maxPoints:5,eligibleEvidenceIds:['e1'],verifiedAbsenceSourceIds:['s1']})), evidenceById:new Map([['e1',{quote:'Fits a laptop'}]]) };
  const result = (issueKind, issueKey, evidenceIds=['e1']) => ({answer:'fail',reason:'Clarify the laptop size.',evidenceIds,issueKind,issueKey,buyingQuestion:'What size fits?'});
  let report = recordAnswers(benchmark,{results:{[ids[0]]:result('missing','laptop'),[ids[1]]:result('ambiguity','laptop'),[ids[2]]:result('missing','size',[])}});
  assert.deepEqual(report.findings.map(f => f.answer),['fail',null,null]);
  benchmark.questions[0].verifiedAbsenceSourceIds = [];
  report = recordAnswers(benchmark,{results:{[ids[0]]:result('missing','laptop')}});
  assert.equal(report.findings[0].answer,null);
  report = recordAnswers(benchmark,{results:{[ids[1]]:{answer:'pass',reason:'Clear.',evidenceIds:['e1'],issueKind:'none',issueKey:'',buyingQuestion:''}}});
  assert.equal(report.findings[1].answer,'pass');
});

import { prepareKeyedAudit } from './granite-keyed-prepared.mjs';
import { extract } from './retrieval.mjs';
import { HtmlTestRewriter } from './html-product-test-helper.mjs';

async function preparedPage(page) {
  const bytes = new TextEncoder().encode(page);
  const outputSha256 = [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const preprocessing = {version:'simplified-html-v1',representation:'cleaned_rendered_html',originalCapturePreserved:true,
    sourceSha256:'a'.repeat(64),sourceObjectKey:'retained/'+'a'.repeat(36)+'/'+'b'.repeat(36)+'/html',sourceBytes:bytes.length,outputBytes:bytes.length,outputSha256};
  const snapshot={url:'https://shop.example/product',rawHtml:bytes,retrievalMethod:'browser_api_content',preprocessing,
    browser:{initialExtracted:{},renderedHtml:page,coverage:{initialAvailable:false,renderedLimited:false}}};
  const derived=await extract({body:page,htmlLimited:null},{HTMLRewriter:HtmlTestRewriter,keyed:true});
  return prepareKeyedAudit('fixture',{snapshot,extracted:{},source:{preparedHash:'c'.repeat(64)}},derived,{rubricVersion:'4.0.0'});
}

test('absence coverage requires a complete represented primary detail section', async () => {
  const page='<main><article class="product-detail"><h1>Canvas bag</h1><h2>Details</h2><p>This canvas bag fits a laptop.</p></article></main>';
  const complete=await preparedPage(page);
  const question=complete.benchmark.questions.find(q=>q.id==='C5.useful-detail');
  assert.ok(question.verifiedAbsenceSourceIds.length);
  assert.ok(question.eligibleEvidenceIds.every(id => complete.benchmark.evidenceById.get(id).kind === 'product_fact'));
  assert.ok(!question.eligibleEvidenceIds.some(id => complete.benchmark.evidenceById.get(id).quote === 'Canvas bag'));
  const limited=await preparedPage(page.replace('</article>','<img alt="Size chart"></article>'));
  assert.equal(limited.benchmark.questions.find(q=>q.id==='C5.useful-detail').verifiedAbsenceSourceIds.length,0);
});

test('dedup normalizes keys and withholds ambiguous overlaps for the same PDP evidence', () => {
  const ids=['C2.essential','C5.clarity','C5.useful-detail'];
  const benchmark={responseSchemaVersion:4,questions:ids.map(id=>({id,maxPoints:5,eligibleEvidenceIds:['e1'],verifiedAbsenceSourceIds:['s1']})),evidenceById:new Map([['e1',{quote:'Fits laptops and tablets.'}]])};
  const answer=(issueKey,buyingQuestion)=>({answer:'fail',reason:'Specify supported sizes.',evidenceIds:['e1'],issueKind:'missing',issueKey,buyingQuestion});
  let findings=recordAnswers(benchmark,{results:{[ids[0]]:answer('Laptop-size','What size laptop?'),[ids[1]]:answer('laptop size','Which laptop size?'),[ids[2]]:answer('tablet size','What size tablet?')}}).findings;
  assert.deepEqual(findings.map(f=>f.answer),['fail',null,null]);
  findings=recordAnswers(benchmark,{results:{[ids[0]]:answer('laptop','What size laptop?'),[ids[1]]:answer('fit','WHAT size laptop!')}}).findings;
  assert.deepEqual(findings.map(f=>f.answer),['fail',null,null]);
  const ambiguity = (issueKey, evidenceIds) => ({...answer(issueKey,''), issueKind:'ambiguity', evidenceIds});
  findings=recordAnswers(benchmark,{results:{[ids[0]]:ambiguity('weight unit',['e1']),[ids[1]]:ambiguity('unclear measurement',['e1'])}}).findings;
  assert.deepEqual(findings.map(f=>f.answer),['fail',null,null]);
});

test('frozen v4 finding cases enforce scope and check-specific decisions', async () => {
  const cases = JSON.parse(await (await import('node:fs/promises')).readFile(new URL('./fixtures/pdp-rubric-v4/model-findings.json', import.meta.url),'utf8'));
  const benchmark={responseSchemaVersion:4,questions:[{id:'C5.clarity',maxPoints:5,eligibleEvidenceIds:['fact'],verifiedAbsenceSourceIds:['s1']},{id:'C5.useful-detail',maxPoints:5,eligibleEvidenceIds:['fact'],verifiedAbsenceSourceIds:['s1']},{id:'C1.identity',maxPoints:3,eligibleEvidenceIds:['heading','foreign'],verifiedAbsenceSourceIds:[]}],evidenceById:new Map(['fact','heading','foreign'].map(id=>[id,{id,quote:id}]))};
  for (const row of cases) {
    const result={...row,reason:'Explain the size.',issueKey:'size',buyingQuestion:'What size fits?'};
    const finding=recordAnswers(benchmark,{results:{[row.id]:result}}).findings.find(f=>f.id===row.id);
    assert.equal(finding.answer,row.expected,row.name);
    if (row.evidenceIds.includes('foreign') || row.evidenceIds.includes('heading')) assert.deepEqual(finding.evidenceIds,[],row.name);
  }
});
