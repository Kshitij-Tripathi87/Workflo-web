/** Operator-only cleanup. Never import into the public Pages Function. */
import { pathToFileURL } from 'node:url';

export async function closeWaitlist({ accountId, databaseId, project, token, confirm, fetchImpl = fetch }) {
  if (!/^[0-9a-f]{32}$/i.test(accountId || '') || !/^[0-9a-f-]{36}$/i.test(databaseId || '') || project !== 'workflolabs' || !token || confirm !== 'DELETE-WAITLIST') {
    throw new Error('Missing or invalid account, database, project, token or confirmation.');
  }
  const root = `https://api.cloudflare.com/client/v4/accounts/${accountId}`;
  const call = async (path, init = {}) => {
    const res = await fetchImpl(root + path, { ...init, headers: { Authorization:`Bearer ${token}`, 'Content-Type':'application/json' }, signal:AbortSignal.timeout(10000) });
    const body = await res.json();
    if (!res.ok || !body.success) throw new Error('Cloudflare operation failed; no completion assumed.');
    return body.result;
  };
  // A config edit alone does not close an already-deployed version. Require the
  // canonical active deployment and current config to be closed and bound to
  // the same explicitly named database. Operators must prevent concurrent deploys.
  const projectInfo = await call(`/pages/projects/${project}`);
  const canonical = projectInfo.canonical_deployment;
  const cfg = projectInfo.deployment_configs?.production;
  const closed = v => v?.env_vars?.WAITLIST_MODE?.value === 'closed' && v?.env_vars?.WAITLIST_ENABLED?.value === 'false';
  if (!canonical?.id || canonical.latest_stage?.status !== 'success' || !closed(cfg) || cfg?.d1_databases?.DB?.id !== databaseId) throw new Error('Production is not confirmed closed or D1 binding differs.');
  const deployment = await call(`/pages/projects/${project}/deployments/${canonical.id}`);
  if (deployment.environment !== 'production' || deployment.latest_stage?.status !== 'success' || !closed(deployment) || deployment.d1_databases?.DB?.id !== databaseId) throw new Error('Active deployment is not confirmed closed or D1 binding differs.');
  const result = await call(`/d1/database/${databaseId}/query`, { method:'POST', body:JSON.stringify({sql:'DELETE FROM waitlist'}) });
  if (!Array.isArray(result) || result.length !== 1 || result[0].success !== true) throw new Error('Deletion outcome uncertain; inspect D1 before retrying.');
  const check = await call(`/d1/database/${databaseId}/query`, { method:'POST', body:JSON.stringify({sql:'SELECT COUNT(*) AS remaining FROM waitlist'}) });
  const after = await call(`/pages/projects/${project}`);
  if (check?.[0]?.success !== true || check[0]?.results?.[0]?.remaining !== 0 ||
      after?.canonical_deployment?.id !== canonical.id || !closed(after?.deployment_configs?.production) ||
      after?.deployment_configs?.production?.d1_databases?.DB?.id !== databaseId) {
    throw new Error('Deletion cannot be confirmed; inspect D1 and deployment before retrying.');
  }
  return { deleted:result[0].meta?.changes ?? null, remaining:0 };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  closeWaitlist({accountId:process.env.CLOUDFLARE_ACCOUNT_ID,databaseId:process.env.WAITLIST_DATABASE_ID,project:'workflolabs',token:process.env.CLOUDFLARE_API_TOKEN,confirm:process.argv[2]})
    .then(result => console.log(JSON.stringify(result)))
    .catch(err => { console.error(err.message); process.exitCode=1; });
}
