/**
 * Copies Spartan's components and styles from the installed @spartan-ng/cli.
 *
 * Spartan's own generator writes one style's classes into every component. This keeps the
 * `spartan-*` class names instead and puts each style in its own stylesheet, so the app can
 * switch between them.
 *
 *     npm run spartan:sync                  every component in libs/ui, and all styles
 *     npm run spartan:sync -- button card   only these components, and all styles
 *
 * It overwrites those files. Commit first, then use the diff to put your own changes back.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import * as prettier from 'prettier';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const source = join(root, 'node_modules/@spartan-ng/cli/src/generators/ui');
const { componentsPath, importAlias } = JSON.parse(
  readFileSync(join(root, 'components.json'), 'utf8'),
);
const componentsDir = join(root, componentsPath);
/**
 * Parts that other parts are built on, such as the button inside an input group. Their rules go
 * first in the stylesheet, so the part built on top wins where the two disagree.
 */
const BASE_PARTS =
  /^\.spartan-(field|input|label|separator|textarea|(button|toggle)(-(variant|size)-[\w-]+)?)(?![\w-])/;
const isDirectory = (path) => existsSync(path) && statSync(path).isDirectory();

const requested = process.argv.slice(2);
const components = requested.length
  ? requested
  : readdirSync(componentsDir).filter((name) => isDirectory(join(source, 'libs', name)));

for (const name of components) {
  const templates = join(source, 'libs', name, 'files');
  if (!isDirectory(templates)) throw new Error(`Spartan has no component called "${name}".`);
  for (const template of readdirSync(templates, { recursive: true })) {
    if (!template.endsWith('.template')) continue;
    const code = readFileSync(join(templates, template), 'utf8').replace(
      /<%-\s*importAlias\s*%>/g,
      importAlias,
    );
    await save(join(componentsDir, name, 'src', template.replace(/\.template$/, '')), code);
  }
}

const styleFiles = readdirSync(source).filter((file) => /^style-\w+\.css$/.test(file));
for (const file of styleFiles) {
  const name = file.slice('style-'.length, -'.css'.length);
  // The file is one block, `.style-maia { … }`. Nova's is an `@scope` made for Spartan's website.
  const block = postcss
    .parse(readFileSync(join(source, file), 'utf8'))
    .nodes.find((node) => node.type !== 'comment');
  const parts = block.nodes.filter((node) => node.type === 'rule' || node.type === 'atrule');
  const isBase = (node) => node.type === 'rule' && BASE_PARTS.test(node.selector);
  const rules = [
    ...parts.filter((node) => isBase(node)),
    ...parts.filter((node) => !isBase(node)),
  ].join('\n\n');
  const variables = block.nodes.filter((node) => node.type === 'decl').map((node) => `${node};`);

  await save(
    join(root, 'libs/theme/styles', `${name}.css`),
    `/* Spartan's ${name} style. Written by sync-spartan.mjs. */
@layer theme, base, legacy, ng-icon, cdk-overlay, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' source(none);
@import '@spartan-ng/brain/hlm-tailwind-preset.css';

${variables.length ? `:root.style-${name} { ${variables.join(' ')} }\n` : ''}
/* In this layer, classes in a template win over the style. */
@layer components { .style-${name} { ${rules} } }
`,
  );
}

console.log(`Copied ${components.length} components and ${styleFiles.length} styles.`);

async function save(path, content) {
  const options = await prettier.resolveConfig(path);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, await prettier.format(content, { ...options, filepath: path }));
  if (process.env.VERBOSE) console.log(relative(root, path));
}
