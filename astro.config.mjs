// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Required for canonical URLs and absolute OG image paths.
  site: "https://threeaxisgraphics.ca",

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()]
});