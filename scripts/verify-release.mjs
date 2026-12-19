import fs from 'node:fs';
import path from 'node:path';

const required = [
  { file: 'public/.htaccess', minBytes: 700 },
  { file: 'public/site.webmanifest', minBytes: 300 },
  { file: 'public/fuatech-logo.png', minBytes: 100000 },
  { file: 'public/fuatech-news-release-banner.jpg', minBytes: 50000 },
  { file: 'public/images/vc-essien.jpg', minBytes: 50000 },
  { file: 'public/images/vc-essien-welcome.jpg', minBytes: 50000 },
  { file: 'public/images/partner-tetfund.png', minBytes: 10000 },
  { file: 'public/images/nigeria-coat-of-arms.png', minBytes: 10000 },
  { file: 'public/images/visitor-tinubu.jpg', minBytes: 20000 },
  { file: 'src/pages/AlumniPage.tsx', minBytes: 2000 },
  { file: 'src/pages/AiSafetyPolicyPage.tsx', minBytes: 2000 },
];

let failed = false;
for (const item of required) {
  const full = path.resolve(process.cwd(), item.file);
  if (!fs.existsSync(full)) {
    console.error(`MISSING: ${item.file}`);
    failed = true;
    continue;
  }
  const size = fs.statSync(full).size;
  if (size < item.minBytes) {
    console.error(`TOO SMALL (possible reverted asset): ${item.file} (${size}B < ${item.minBytes}B)`);
    failed = true;
  }
}

const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
if (!indexHtml.includes('Newsreader') || !indexHtml.includes('DM+Sans')) {
  console.error('MISSING FONT: Newsreader & DM Sans must be loaded in index.html');
  failed = true;
}

if (failed) {
  console.error('\nRelease verification FAILED. Aborting build.');
  process.exit(1);
}
console.log(`Release verification PASSED (${required.length} critical assets & pages verified).`);
