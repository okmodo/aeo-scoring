import policy from '../../config/production-release.json' with { type: 'json' };
import { isCommit } from './github.mjs';

const manifests = new Set(['package.json', 'package-lock.json', 'tsconfig.json']);

function affects(target, path) {
  if (/\.test\.[mc]?[jt]sx?$/.test(path)) return false;
  if (path.startsWith('contracts/') && (path.endsWith('.md') || path.includes('/examples/'))) return false;
  if (path.startsWith('config/')) {
    return /^(?:config\/(?:ai-model|categories\.|crawlers\.|granite-model|rubric\.|workers-ai-allowance))/.test(path);
  }
  if (target === 'pages') {
    return manifests.has(path) || path === 'index.html' || /^(?:src\/|public\/|vite\.config\.)/.test(path) || path.startsWith('contracts/');
  }
  return path.startsWith('contracts/') ||
    (/^backend\//.test(path) && !/\/(?:fixtures|content-runtime-probe)\/|\.md$/.test(path)) ||
    /^scripts\/(?:granite-binary-harness|granite-response-store|scoring-foundations)\.mjs$/.test(path);
}

export function deploymentNeeded({ target, sourceCommit, candidate, isAncestor, changedFiles }) {
  if (!Object.hasOwn(policy.bootstrap, target) || !isCommit(sourceCommit) || !isCommit(candidate)) {
    throw new Error('Invalid production source provenance');
  }
  if (sourceCommit === candidate) return false;
  const bootstrap = sourceCommit === policy.bootstrap[target];
  if (!bootstrap && !isAncestor(sourceCommit, candidate)) {
    throw new Error('The deployed ' + target + ' source is not an ancestor of the verified main commit');
  }
  const changes = changedFiles(sourceCommit, candidate);
  if (target === 'worker' && changes.some(path =>
    path === 'backend/schema.sql' || path.startsWith('backend/migrations/') ||
    path === 'backend/public-deploy/cloudflare.config.ts'
  )) {
    throw new Error('Worker deployment needs a reviewed migration or configuration rollout');
  }
  return bootstrap || changes.some(path => affects(target, path));
}
