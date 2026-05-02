import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { readFileSync, writeFileSync } from 'fs';

const FREE = new Set(['gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','live.com','protonmail.com','msn.com','me.com','mail.com','gmx.com','yandex.com']);

function clean(s) {
  if (!s) return '';
  s = s.toString().trim().toLowerCase();
  s = s.replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0];
  if (FREE.has(s)) return '';
  const parts = s.split('.');
  const root = parts.length > 2 ? parts[parts.length-2] : parts[0];
  return root.charAt(0).toUpperCase() + root.slice(1);
}

const [input='input.csv', output='output.csv'] = process.argv.slice(2);
const rows = parse(readFileSync(input), { columns: true, skip_empty_lines: true });
for (const r of rows) {
  const src = (r.website || (r.email||'').split('@')[1] || '').trim();
  r.company_pulled = clean(src);
}
writeFileSync(output, stringify(rows, { header: true }));
console.log(`OK pulled company for ${rows.length} rows`);