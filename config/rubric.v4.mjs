import rubricV3 from './rubric.v3.mjs';

// Keep the 40/60 pillar totals while removing presence and variant-only points.
export const rubricV4 = {
  ...rubricV3,
  version: '4.0.0',
  criteria: rubricV3.criteria.filter(c => c.id !== 'S2-json-ld').map(c => {
    if (c.id === 'S2') return { ...c, maxPoints: 10, subchecks: c.subchecks
      .filter(s => s.id !== 'S2.variants')
      .map(s => s.id === 'S2.syntax' || s.id === 'S2.entity' ? { ...s, maxPoints: 3 } : s) };
    if (c.id === 'C5') return { ...c, subchecks: [
      { ...c.subchecks[0], id: 'C5.clarity', full: 'Product wording and values are understandable in context.', zero: 'A cited material ambiguity prevents understanding.' },
      { ...c.subchecks[1], id: 'C5.useful-detail', full: 'The page answers important buying questions raised by its product information.', zero: 'A cited buying question is unanswered after complete relevant inspection.' },
    ] };
    return c;
  }),
};
export default rubricV4;
