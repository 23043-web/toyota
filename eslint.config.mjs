import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Poka-yoke: SonarCloud S6825 flags aria-hidden on focusable elements.
    // Catch it in the CI before it reaches the Quality Gate.
    rules: {
      "jsx-a11y/no-aria-hidden-on-focusable": "error",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "coverage-artifacts/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
