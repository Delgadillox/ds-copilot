import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  external: ['@delgadillox/agent', 'semantic-kernel', '@semantic-kernel/openai', 'openai'],
});
