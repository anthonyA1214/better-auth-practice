const path = require('path');

const buildEslintCommand = (filter, appPath) => (filenames) =>
  `pnpm --filter ${filter} exec eslint --fix ${filenames
    .map((f) => `"${path.relative(path.resolve(process.cwd(), appPath), f)}"`)
    .join(' ')}`;

module.exports = {
  'apps/web/**/*.{ts,tsx}': buildEslintCommand('web', 'apps/web'),
  'apps/api/**/*.{ts,tsx}': buildEslintCommand('api', 'apps/api'),
  'apps/mobile/**/*.ts': buildEslintCommand('mobile', 'apps/mobile'),
};
