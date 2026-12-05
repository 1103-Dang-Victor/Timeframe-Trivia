// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://1103-dang-victor.github.io',
  base: '/Timeframe-Trivia',
  trailingSlash: 'always',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});