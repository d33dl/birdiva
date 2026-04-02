import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';

const dirname =
  typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  resolve: {
    alias: { '@': path.join(dirname, 'src') },
  },
  test: {
    projects: [
      // ── Storybook (browser / Playwright) ─────────────────────────────────────
      // Runs every story as a smoke test + executes play() interaction tests.
      // See: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },

      // ── Unit (Node, no DOM) ───────────────────────────────────────────────────
      // Pure-function tests — utilities, formatters, pure logic.
      // Files: src/__tests__/**/*.test.ts
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/__tests__/**/*.test.ts'],
        },
      },
    ],
  },
});
