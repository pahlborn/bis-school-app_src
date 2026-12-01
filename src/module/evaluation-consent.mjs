// A14: names are replaced on this device before an editable, one-evaluation consent.
const evaluationNameEscape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function sanitizeEvaluationSource(source, profiles = []) {
  let text = String(source ?? '')
    .replace(/\b(?:Mr|Ms|Mrs|Miss)\.?\s+[\p{L}\p{M}][\p{L}\p{M}'’\-]*/giu, '[Name]')
    .replace(/\bTeacher\s*:[^\r\n]*/giu, 'Teacher: [Name]');
  const names = [...new Set(profiles.flatMap(profile => typeof profile === 'string' ? [profile] : [profile?.name, profile?.firstName, profile?.lastName])
    .filter(name => typeof name === 'string').flatMap(name => [name.trim(), ...name.trim().split(/\s+/)]).filter(Boolean))].sort((a, b) => b.length - a.length);
  for (const name of names) text = text.replace(new RegExp('(?<![\\p{L}\\p{N}])' + evaluationNameEscape(name) + '(?![\\p{L}\\p{N}])', 'giu'), '[Name]');
  return text;
}

export function createEvaluationConsent({ bridge, context, evaluation, profiles = [], catalog, isCurrent = () => true }) {
  let stage = 'empty', checked = '', generation = 0;
  const current = () => stage !== 'cancelled' && isCurrent();
  const cancel = () => {
    generation++; stage = 'cancelled'; checked = '';
    Promise.resolve(bridge?.postMessage({ action: 'cancel', context, evaluation })).catch(() => {});
  };
  return Object.freeze({
    review(raw) { if (!current() || stage === 'sending' || stage === 'used') throw new Error('Review a new evaluation.'); checked = sanitizeEvaluationSource(raw, profiles); stage = 'review'; return checked; },
    edit(text) { if (!current() || stage !== 'review') throw new Error('Review a new evaluation.'); checked = sanitizeEvaluationSource(text, profiles); return checked; },
    authorized(c, e, text) { return current() && stage === 'sending' && c === context && e === evaluation && text === checked; },
    async confirm() {
      if (!current() || stage !== 'review' || !checked.trim()) throw new Error('Review this evaluation and give permission again.');
      const run = generation, source = checked; stage = 'sending';
      try {
        const prepared = await bridge.postMessage({ action: 'prepare', context, evaluation, source, catalog });
        if (!current() || generation !== run) throw new Error('Evaluation cancelled.');
        if (typeof prepared?.ticket !== 'string') throw new Error('Evaluation permission could not be verified.');
        const result = await bridge.postMessage({ action: 'send', context, evaluation, ticket: prepared.ticket });
        if (!current() || generation !== run) throw new Error('Evaluation cancelled.');
        return result;
      } finally { if (generation === run) { stage = 'used'; checked = ''; } }
    },
    cancel
  });
}
