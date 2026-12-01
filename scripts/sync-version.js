const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

const { version } = readJson(path.join(root, 'package.json'));

['server', 'client'].forEach((dir) => {
  const file = path.join(root, dir, 'package.json');
  const pkg = readJson(file);
  if (pkg.version === version) {
    console.log(`${dir}/package.json already at ${version}`);
    return;
  }
  const previous = pkg.version;
  pkg.version = version;
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
  console.log(`${dir}/package.json ${previous} -> ${version}`);
});
