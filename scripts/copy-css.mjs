import { cpSync, readdirSync, mkdirSync, statSync } from 'fs';
import { join } from 'path';

import { existsSync } from 'fs';

const roots = [
  { src: './src/components', dist: './dist/components' },
  { src: './src/organisms', dist: './dist/organisms' },
];

for (const { src: componentsDir, dist: distDir } of roots) {
if (!existsSync(componentsDir)) continue;
const dirs = readdirSync(componentsDir);

for (const dir of dirs) {
  const srcPath = join(componentsDir, dir); 

  if (!statSync(srcPath).isDirectory()) continue;

  const destPath = join(distDir, dir);
  const files = readdirSync(srcPath);

  for (const file of files) {
    if (file.endsWith('.css')) {
      cpSync(join(srcPath, file), join(destPath, file));
      console.log(`  ✅ ${dir}/${file}`);
    }
  }
}
}

// Copia variables.css para dist/ (consumidores importam de dist/variables.css)
mkdirSync('./dist', { recursive: true });
cpSync('./src/generated/variables.css', './dist/variables.css');
console.log('  ✅ variables.css');

// Os *.module.css fazem `@import '../../generated/variables.css'`; a partir de
// dist/components/X/ isso resolve para dist/generated/variables.css.
mkdirSync('./dist/generated', { recursive: true });
cpSync('./src/generated/variables.css', './dist/generated/variables.css');
console.log('  ✅ generated/variables.css');

console.log('\n✅ CSS copiados para dist/');
