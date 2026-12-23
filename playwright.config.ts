import { defineConfig } from '@playwright/test';

export default defineConfig({ testDir: './tests', fullyParallel: true, outputDir: 'tests/.results', use: { browserName: 'chromium' } });
