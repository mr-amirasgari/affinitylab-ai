const fs = require('fs');
const path = require('path');
const ts = require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript');

const roots = ['app', 'components', 'features'];
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
  }
}
for (const root of roots) if (fs.existsSync(root)) walk(root);
files.push('next.config.ts', 'vitest.config.ts');

let failed = false;
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind);
  if (sf.parseDiagnostics.length) {
    failed = true;
    for (const d of sf.parseDiagnostics) {
      const pos = d.start == null ? { line: 0, character: 0 } : sf.getLineAndCharacterOfPosition(d.start);
      console.error(`${file}:${pos.line + 1}:${pos.character + 1} ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`);
    }
  }
}
if (failed) process.exit(1);
console.log(`TS/TSX syntax passed (${files.length} files)`);
