/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

export default getViteConfig({
  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'v8' // or 'istanbul'
    },
  },
});