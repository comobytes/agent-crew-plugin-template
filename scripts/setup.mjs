/** `npm run setup -- <id> [name]`: renames the template to your plugin. Run it once, in a new copy. */
import fs from 'node:fs';

const [id, givenName] = process.argv.slice(2);
if (!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(id ?? '')) {
  console.error('Usage: npm run setup -- <id> [name]\nid: lowercase letters, digits, - or _ (max 40), starting with a letter or digit');
  process.exit(1);
}
const name = givenName ?? id.split(/[-_]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

const editJson = (file, edit) => {
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  edit(json);
  fs.writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);
};

const manifest = JSON.parse(fs.readFileSync('plugin.json', 'utf8'));
if (manifest.id !== 'example') {
  console.error(`Already set up as "${manifest.id}".`);
  process.exit(1);
}

editJson('plugin.json', (m) => Object.assign(m, { id, name, description: `${name} plugin`, tab: { ...m.tab, title: name } }));
editJson('package.json', (p) => {
  p.name = `agent-crew-plugin-${id}`;
  p.description = `Agent Crew plugin: ${name}`;
});
editJson('package-lock.json', (l) => {
  l.name = `agent-crew-plugin-${id}`;
  l.packages[''].name = l.name;
});
fs.writeFileSync('README.md', fs.readFileSync('README.md', 'utf8').replace(/^# .*/, () => `# ${name} plugin`));

console.log(`Set up "${name}" (${id}). Next: npm run build`);
