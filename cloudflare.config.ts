import { defineConfig, defineWorker } from 'cf/config';

export default defineConfig({
  worker: defineWorker({
    name: 'purandhar',
    compatibilityDate: '2026-12-01',
    assets: {
      htmlHandling: 'auto-trailing-slash',
    },
  }),
});
