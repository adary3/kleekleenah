const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const VALID_STATUSES = ['Live', 'Building', 'In Review', 'Coming Soon'];

const SRC = path.join(__dirname, '..', 'src', 'content');
const OUT = path.join(SRC, 'generated');

function readCollection(name) {
  const dir = path.join(SRC, name);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf8');
      const data = matter(raw).data;
      data.slug = f.replace(/\.md$/, '');
      return data;
    })
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

function validate(items, name) {
  for (const item of items) {
    const problems = [];
    if (!item.title) problems.push('missing title');
    if (!item.description) problems.push('missing description');
    if (!VALID_STATUSES.includes(item.status)) {
      problems.push('missing or invalid status: ' + JSON.stringify(item.status));
    }
    if (problems.length) {
      console.error('Error: ' + name + '/' + item.slug + ' — ' + problems.join('; ') +
        '. Expected status one of: ' + VALID_STATUSES.join(', '));
      process.exit(1);
    }
  }
}

fs.mkdirSync(OUT, { recursive: true });
for (const name of ['projects', 'data-mining']) {
  const items = readCollection(name);
  validate(items, name);
  fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(name + ': ' + items.length + ' entries');
}
