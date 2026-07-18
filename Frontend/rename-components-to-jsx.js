const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, 'src');
const componentsDir = path.join(root, 'components');

function walk(dir, callback) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, callback);
    } else {
      callback(fullPath);
    }
  }
}

const renamed = [];
walk(componentsDir, (file) => {
  if (file.endsWith('.js')) {
    const newFile = file.slice(0, -3) + '.jsx';
    if (!fs.existsSync(newFile)) {
      fs.renameSync(file, newFile);
      renamed.push({ from: file, to: newFile });
    }
  }
});

const allFiles = [];
walk(root, (file) => {
  if (file.endsWith('.js') || file.endsWith('.jsx')) {
    allFiles.push(file);
  }
});

const importRegex = /(from\s+['"])([^'"\n]+?)\.js(['"])/g;
let updatedFiles = 0;
for (const file of allFiles) {
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;

  text = text.replace(importRegex, (match, prefix, spec, suffix) => {
    const resolvedJs = path.resolve(path.dirname(file), spec + '.js');
    const resolvedJsx = path.resolve(path.dirname(file), spec + '.jsx');
    if (!fs.existsSync(resolvedJs) && fs.existsSync(resolvedJsx)) {
      changed = true;
      return `${prefix}${spec}.jsx${suffix}`;
    }
    return match;
  });

  if (changed) {
    fs.writeFileSync(file, text, 'utf8');
    updatedFiles++;
  }
}

console.log(`Renamed ${renamed.length} component files.`);
console.log(`Updated imports in ${updatedFiles} files.`);
if (renamed.length > 0) {
  renamed.slice(0, 50).forEach((item) => {
    console.log(`RENAMED: ${path.relative(root, item.from)} -> ${path.relative(root, item.to)}`);
  });
}
