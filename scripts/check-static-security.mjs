import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const headers = config.headers?.flatMap((entry) => entry.headers || []) || [];
const csp = headers.find((entry) => entry.key?.toLowerCase() === 'content-security-policy')?.value || '';
for (const required of ["default-src 'self'", "script-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"]) {
  if (!csp.includes(required)) throw new Error(`CSP missing directive: ${required}`);
}

const html = fs.readFileSync('index.html', 'utf8');
if (/<script(?![^>]*\\bsrc=)[^>]*>/i.test(html)) throw new Error('Inline script detected in index.html');
if (/\\son[a-z]+\\s*=/i.test(html)) throw new Error('Inline event handler detected in index.html');
if (/<iframe\\b/i.test(html)) throw new Error('Unexpected iframe in static research site');

const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split(/\\r?\\n/).filter(Boolean);
const forbidden = tracked.filter((file) => /(^|\\/)(\\.env(\\..*)?|research\\/raw|interviews\\/raw|questionnaires\\/raw|exports)(\\/|$)/i.test(file));
if (forbidden.length) throw new Error(`Private artifacts are tracked: ${forbidden.join(', ')}`);

console.log('MUSA Site static security checks passed.');
