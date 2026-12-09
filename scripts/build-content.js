const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src', 'content');
const OUT = path.join(SRC, 'generated');

function parseFrontMatter(text) {
  if (!text.startsWith('---')) return {};
  const end = text.indexOf('\n---', 3);
  if (end === -1) return {};
  const block = text.slice(3, end).trim();
  const data = {};
  let i = 0;
  const lines = block.split('\n');
  while (i < lines.length) {
    const line = lines[i];
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) { i++; continue; }
    const key = m[1];
    let val = m[2].trim();
    if (val === '') {
      const list = [];
      i++;
      while (i < lines.length && /^\s+- /.test(lines[i])) {
        list.push(unquote(lines[i].replace(/^\s+- /, '').trim()));
        i++;
      }
      data[key] = list;
      continue;
    }
    if (val.startsWith('[')) {
      data[key] = val.slice(1, val.lastIndexOf(']'))
        .split(',')
        .map(s => unquote(s.trim()))
        .filter(Boolean);
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else if (/^-?\d+$/.test(val)) {
      data[key] = parseInt(val, 10);
    } else {
      data[key] = unquote(val);
    }
    i++;
  }
  return data;
}

function unquote(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function readCollection(name) {
  const dir = path.join(SRC, name);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf8');
      const data = parseFrontMatter(raw);
      data.slug = f.replace(/\.md$/, '');
      return data;
    })
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

fs.mkdirSync(OUT, { recursive: true });
for (const name of ['projects', 'data-mining']) {
  const items = readCollection(name);
  fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(name + ': ' + items.length + ' entries');
}
