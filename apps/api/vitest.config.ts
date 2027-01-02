import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.spec.ts', 'test/**/*.spec.ts'],
    // AppModule refuses to load without a valid environment. Nothing listens on port 1,
    // so a test that forgets to replace the database fails instead of touching a real one.
    env: {
      DATABASE_URL: 'postgresql://test:test@127.0.0.1:1/test',
    },
  },
});
