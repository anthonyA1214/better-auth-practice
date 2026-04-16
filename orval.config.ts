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
      target: './apps/api/swagger.json',
      filters: {
        tags: [''],
      },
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
      target: './apps/api/swagger.json',
      filters: {
        tags: ['auth'],
      },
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
      target: './apps/api/swagger.json',
      filters: {
        tags: [''],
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
      target: './apps/api/swagger.json',
      filters: {
        tags: ['auth'],
      },
    },
  },
});
