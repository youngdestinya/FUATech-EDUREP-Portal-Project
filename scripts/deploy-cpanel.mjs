import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const projectRoot = process.cwd();
const envPath = path.resolve(projectRoot, '.env.deploy.local');

if (!fs.existsSync(envPath)) {
  console.error('Missing .env.deploy.local. Create it with CPANEL_HOST, CPANEL_USER, CPANEL_TOKEN, CPANEL_MAIN_DIR, CPANEL_PORTAL_DIR.');
  process.exit(1);
}

const env = {};
for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const line = rawLine.trim();
  if (!line || line.startsWith('#')) continue;
  const idx = line.indexOf('=');
  if (idx === -1) continue;
  env[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
}

const { CPANEL_HOST, CPANEL_USER, CPANEL_TOKEN, CPANEL_MAIN_DIR, CPANEL_PORTAL_DIR } = env;
if (!CPANEL_HOST || !CPANEL_USER || !CPANEL_TOKEN) {
  console.error('Incomplete cPanel credentials in .env.deploy.local.');
  process.exit(1);
}

const authHeader = `cpanel ${CPANEL_USER}:${CPANEL_TOKEN}`;
const baseUrl = CPANEL_HOST.replace(/\/+$/, '');

const requested = process.argv.slice(2).map((s) => s.toLowerCase());
const allTargets = [
  { key: 'main', distDir: path.resolve(projectRoot, 'dist-main'), remoteDir: CPANEL_MAIN_DIR },
  { key: 'portal', distDir: path.resolve(projectRoot, 'dist-portal'), remoteDir: CPANEL_PORTAL_DIR },
];
const targets = requested.length > 0 ? allTargets.filter((t) => requested.includes(t.key)) : allTargets;

if (targets.length === 0) {
  console.error('No matching deploy targets. Use: node scripts/deploy-cpanel.mjs [main] [portal]');
  process.exit(1);
}

async function cpanelApi2Fileop(params) {
  const qs = new URLSearchParams({
    cpanel_jsonapi_apiversion: '2',
    cpanel_jsonapi_module: 'Fileman',
    cpanel_jsonapi_func: 'fileop',
    ...params,
  });
  const res = await fetch(`${baseUrl}/json-api/cpanel?${qs.toString()}`, {
    method: 'POST',
    headers: { Authorization: authHeader },
  });
  const data = await res.json();
  const result = data?.cpanelresult;
  if (!res.ok || result?.error) {
    throw new Error(`cPanel API2 fileop (${params.op}) failed: ${result?.error || res.statusText}`);
  }
  return result;
}

async function deployTarget({ key, distDir, remoteDir }) {
  if (!remoteDir) {
    throw new Error(`Missing remote directory for target "${key}" in .env.deploy.local`);
  }
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error(`Build directory "${distDir}" is missing index.html. Run npm run build:split first.`);
  }

  const zipName = `fuatech-${key}-deploy-${Date.now()}.zip`;
  const localZip = path.join(os.tmpdir(), zipName);

  console.log(`\n[${key}] Packaging ${path.basename(distDir)} -> ${zipName}...`);
  execFileSync('tar', ['-a', '-cf', localZip, '-C', distDir, '.'], { stdio: 'inherit' });

  const zipBuffer = fs.readFileSync(localZip);
  const sizeMb = (zipBuffer.length / (1024 * 1024)).toFixed(2);
  console.log(`[${key}] Uploading ${sizeMb} MB to ${remoteDir}...`);

  const form = new FormData();
  form.append('dir', remoteDir);
  form.append('overwrite', '1');
  form.append('file-1', new Blob([zipBuffer], { type: 'application/zip' }), zipName);

  const uploadRes = await fetch(`${baseUrl}/execute/Fileman/upload_files`, {
    method: 'POST',
    headers: { Authorization: authHeader },
    body: form,
  });
  const uploadJson = await uploadRes.json();
  if (!uploadRes.ok || uploadJson.status !== 1 || uploadJson.data?.failed > 0) {
    throw new Error(`Upload failed for ${key}: ${JSON.stringify(uploadJson)}`);
  }

  const remoteZip = `${remoteDir.replace(/\/+$/, '')}/${zipName}`;
  console.log(`[${key}] Extracting ${zipName} in ${remoteDir}...`);
  await cpanelApi2Fileop({
    op: 'extract',
    sourcefiles: remoteZip,
    destfiles: remoteDir,
  });

  console.log(`[${key}] Cleaning up temporary archive on server...`);
  await cpanelApi2Fileop({
    op: 'unlink',
    sourcefiles: remoteZip,
  });

  fs.rmSync(localZip, { force: true });
  console.log(`[${key}] Deployed successfully to ${remoteDir}`);
}

for (const target of targets) {
  await deployTarget(target);
}

console.log('\nAll requested targets deployed live to cPanel.');
