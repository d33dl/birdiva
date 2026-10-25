// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  ...storybook.configs["flat/recommended"],

  // ── UI kit guardrail ───────────────────────────────────────────────────────
  // Feature code composes the Storybook kit; it does not hand-roll controls.
  // The kit itself (src/components/ui/**) is where raw elements belong.
  // Full rules: AGENTS.md › UI kit rules. Structural check: npm run check:ui-kit
  {
    files: ["src/app/**/*.tsx", "src/components/**/*.tsx"],
    ignores: ["src/components/ui/**", "src/stories/**"],
    rules: {
      "no-restricted-syntax": [
        "warn",
        {
          selector: "JSXOpeningElement[name.name='button']",
          message: "Use <Button> or <GoogleButton> from src/components/ui/ instead of a raw <button>.",
        },
        {
          selector: "JSXOpeningElement[name.name='input']",
          message: "Use <Input>, <Checkbox>, <Radio> or <Dropzone> from src/components/ui/ instead of a raw <input>.",
        },
        {
          selector: "JSXOpeningElement[name.name='textarea']",
          message: "Use <Textarea> from src/components/ui/ instead of a raw <textarea>.",
        },
        {
          selector: "JSXOpeningElement[name.name='select']",
          message: "Use <Select> from src/components/ui/ instead of a raw <select>.",
        },
      ],
    },
  },
]);

export default eslintConfig;
