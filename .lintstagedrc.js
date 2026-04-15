const path = require('path');

const buildEslintCommand = (appName) => (filenames) =>
  `pnpm --filter ${appName} exec eslint --fix ${filenames
    .map(
      (f) =>
        `"${path.relative(path.resolve(process.cwd(), `apps/${appName}`), f)}"`,
    )
    .join(' ')}`;

module.exports = {
  'apps/web/**/*.{ts,tsx}': buildEslintCommand('web'),
  'apps/api/**/*.{ts,tsx}': buildEslintCommand('api'),
  'apps/mobile/**/*.ts': buildEslintCommand('mobile'),
};
