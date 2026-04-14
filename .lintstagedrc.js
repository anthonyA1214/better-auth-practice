const path = require('path');

const buildEslintCommand = (filenames) =>
  `eslint --fix ${filenames
    .map((f) => `"${path.relative(process.cwd(), f)}"`)
    .join(' ')}`;

module.exports = {
  'apps/web/**/*.{ts,tsx}': [buildEslintCommand],
  'apps/api/**/*.{ts,tsx}': [buildEslintCommand],
  'apps/mobile/**/*.ts': [buildEslintCommand],
};
