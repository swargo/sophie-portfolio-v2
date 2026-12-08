import { createRequire } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next already registers the jsx-a11y plugin but only enables a
// handful of its rules. Resolve the same copy it uses (the standalone package
// doesn't yet declare ESLint 10 support) and turn on the full recommended set.
const require = createRequire(import.meta.url);
const jsxA11y = createRequire(require.resolve("eslint-config-next"))(
  "eslint-plugin-jsx-a11y",
);

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      // Safari/VoiceOver drops list semantics from unstyled lists, so an
      // explicit role="list" on <ul>/<ol> is intentional, not redundant.
      "jsx-a11y/no-redundant-roles": ["error", { ul: ["list"], ol: ["list"] }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
