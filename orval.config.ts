import { defineConfig } from 'orval';

export default defineConfig({
  webApi: {
    output: {
      mode: 'tags-split',
      target: './apps/web/lib/api/endpoints',
      schemas: './apps/web/lib/api/models',
      client: 'react-query',
      override: {
        query: {
          useQuery: true,
          useMutation: true,
        },
      },
    },
    input: {
      target: 'http://localhost:4000/api-json',
    },
  },

  webZod: {
    output: {
      mode: 'tags-split',
      target: './apps/web/lib/api/endpoints',
      client: 'zod',
      fileExtension: '.zod.ts',
    },
    input: {
      target: 'http://localhost:4000/api-json',
    },
  },

  mobileApi: {
    output: {
      mode: 'tags-split',
      target: './apps/mobile/src/api/endpoints',
      schemas: './apps/mobile/src/api/models',
      client: 'react-query',
      override: {
        query: {
          useQuery: true,
          useMutation: true,
        },
      },
    },
    input: {
      target: 'http://localhost:4000/api-json',
      filters: {
        tags: ['auth'],
      },
    },
  },

  mobileZod: {
    output: {
      mode: 'tags-split',
      target: './apps/mobile/src/api/endpoints',
      client: 'zod',
      fileExtension: '.zod.ts',
    },
    input: {
      target: 'http://localhost:4000/api-json',
      filters: {
        tags: ['auth'],
      },
    },
  },
});
