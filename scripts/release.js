// Version only isolated test assets; never alter the production catalog.
const fs = require('node:fs');
const path = 'playback-test/version.json';
const previous = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)).version : '0.0.0';
const parts = previous.split('.').map(Number); parts[2]++;
const version = parts.join('.');
fs.writeFileSync(path, JSON.stringify({version}, null, 2)+'\n');
fs.appendFileSync('playback-test/CHANGELOG.md', `\n## ${version}\n\n- Add one unchanged, attributed MP3 for GitHub Pages playback/cache testing; production catalog unchanged.\n`);
console.log(`${previous} -> ${version}`);
