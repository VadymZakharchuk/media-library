import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'apps/api/schema.gql',
  documents: 'apps/web/src/graphql/**/*.graphql',
  generates: {
    'apps/web/src/graphql/__generated__/types.ts': {
      plugins: ['typescript'],
      config: {
        enumsAsTypes: true,
        declarationKind: 'type',
        skipTypename: true,
      },
    },
    'apps/web/src/graphql/__generated__/operations.ts': {
      preset: 'import-types',
      presetConfig: {
        typesPath: './types',
      },
      plugins: ['typescript-operations', 'typescript-vue-apollo'],
      config: {
        withCompositionFunctions: true,
        skipTypename: true,
      },
    },
  },
};

export default config;
