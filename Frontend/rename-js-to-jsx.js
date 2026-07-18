const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, 'src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else {
      results.push(full);
    }
  });
  return results;
}

function replaceImports(filePath, oldRel, newRel) {
  const content = fs.readFileSync(filePath, 'utf8');
  const updated = content.split(oldRel).join(newRel);
  if (updated !== content) fs.writeFileSync(filePath, updated, 'utf8');
}

(function main() {
  const allFiles = walk(root);
  const jsComponents = allFiles.filter(f => f.endsWith('.js') && f.includes(path.join('src', 'components')));
  console.log('Found', jsComponents.length, '.js component files');

  // Build map of old -> new
  const renameMap = jsComponents.map(f => ({
    old: f,
    new: f.replace(/\.js$/, '.jsx')
  }));

  // Rename files
  renameMap.forEach(({old, new: n}) => {
    try {
      fs.renameSync(old, n);
      console.log('Renamed', old, '->', n);
    } catch (e) {
      console.error('Failed to rename', old, e.message);
    }
  });

  // Update imports across src
  const srcFiles = allFiles.filter(f => f.endsWith('.js') || f.endsWith('.jsx') || f.endsWith('.ts') || f.endsWith('.tsx'));
  srcFiles.forEach((file) => {
    renameMap.forEach(({old, new: n}) => {
      const oldRel = path.relative(path.dirname(file), old).split(path.sep).join('/');
      const newRel = path.relative(path.dirname(file), n).split(path.sep).join('/');
      // If relative path doesn't start with '.', add './'
      const oldRelNormalized = oldRel.startsWith('.') ? oldRel : './' + oldRel;
      const newRelNormalized = newRel.startsWith('.') ? newRel : './' + newRel;
      replaceImports(file, oldRelNormalized, newRelNormalized);
      replaceImports(file, oldRelNormalized.replace(/\.js$/, ''), newRelNormalized.replace(/\.jsx$/, ''));
    });
  });

  console.log('Import updates complete');
})();
