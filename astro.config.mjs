// @ts-check
import { defineConfig } from 'astro/config';

import sanity from '@sanity/astro';
import react from '@astrojs/react';

import { loadEnv } from "vite";

import netlify from '@astrojs/netlify';

const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } = loadEnv(
  process.env.NODE_ENV || "production",
  process.cwd(),
  ""
);

// https://astro.build/config
export default defineConfig({
  integrations: [sanity({
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
    useCdn: false,
    apiVersion: '2025-12-16',
    studioBasePath: '/studio',  
    stega: {
      studioUrl: "/studio",
    },
  }), react()],

  adapter: netlify()
});