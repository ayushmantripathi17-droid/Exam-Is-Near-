// ESLint flat config. Deliberately small: it catches broken references and real bugs without
// drowning the legacy browser code in style warnings. Tighten rules over time.
const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  { ignores: ["dist/**", "node_modules/**", "functions/**", "docs/**", "public/assets/**", "public/sw.js", "public/ocr/**", "dist-nfsu/**"] },
  js.configs.recommended,
  {
    // Vercel API + scripts + tests: CommonJS on Node
    files: ["api/**/*.js", "scripts/**/*.js", "test/**/*.js", "eslint.config.js"],
    languageOptions: { sourceType: "commonjs", ecmaVersion: 2023, globals: { ...globals.node } },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrors: "none" }],
      "no-empty": ["error", { allowEmptyCatch: true }], // best-effort side effects use empty catches on purpose
    },
  },
  {
    // The public website's small classic scripts
    files: ["website/**/*.js"],
    languageOptions: { sourceType: "script", ecmaVersion: 2023, globals: { ...globals.browser } },
    rules: { "no-unused-vars": ["warn", { caughtErrors: "none" }], "no-empty": ["error", { allowEmptyCatch: true }] },
  },
  {
    // Vite config is ESM, and Vite provides __dirname when it loads it
    files: ["vite.config.js"],
    languageOptions: { sourceType: "module", ecmaVersion: 2023, globals: { ...globals.node, __dirname: "readonly" } },
  },
  {
    // Browser app: ES modules, lots of legacy code that talks through window globals
    files: ["public/**/*.{js,mjs}"],
    languageOptions: {
      sourceType: "module",
      ecmaVersion: 2023,
      globals: { ...globals.browser, ...globals.serviceworker, Razorpay: "readonly", google: "readonly", gtag: "readonly", adsbygoogle: "writable" },
    },
    rules: {
      "no-undef": "error", // the one that finds broken references
      "no-unused-vars": "off", // legacy code: too noisy to be useful yet
      "no-empty": ["warn", { allowEmptyCatch: true }],
      "no-useless-escape": "off",
      "no-prototype-builtins": "off",
      "no-cond-assign": ["warn", "except-parens"],
      "no-inner-declarations": "off",
      "no-control-regex": "off",
    },
  },
];
