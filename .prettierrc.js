// .prettierrc.js

module.exports = {
  // Line Width
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  jsxSingleQuote: false,
  trailingComma: 'es5',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  requirePragma: false,
  insertPragma: false,
  proseWrap: 'preserve',
  htmlWhitespaceSensitivity: 'css',
  embeddedLanguageFormatting: 'auto',
  endOfLine: 'lf',

  // Plugins
  plugins: [
    'prettier-plugin-tailwindcss',
  ],

  // Tailwind CSS plugin options
  tailwindConfig: './tailwind.config.js',
  tailwindcssClassRegex: '^class(Name)?$',
}
