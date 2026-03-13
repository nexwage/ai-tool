import type {
  SearchResourcesToolContract,
  SearchResourcesToolDefinitionParameters,
} from './types';
import {
  SearchResourcesToolDefinitionParametersSchema,
  SearchResourcesToolSchema,
} from './validation';

export type BuildSearchResourcesToolInput = {
  description?: string;
  parameters?: SearchResourcesToolDefinitionParameters;
};

export const buildSearchResourcesTool = (
  input: BuildSearchResourcesToolInput = {},
): SearchResourcesToolContract => {
  const parameters = input.parameters
    ? SearchResourcesToolDefinitionParametersSchema.parse(input.parameters)
    : SearchResourcesToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be searched.' },
          query: { type: 'string', description: 'Search query text.' },
          filters: { type: 'string', description: 'Optional plain-text filter expression.' },
          fieldsCsv: {
            type: 'string',
            description: 'Optional comma-separated fields. Example: id,code,name,price.',
          },
          page: { type: 'number', description: 'Page number (starts from 1).' },
          limit: { type: 'number', description: 'Item limit per page (max 100).' },
          sortBy: { type: 'string', description: 'Field used for sorting.' },
          sortOrder: { type: 'string', description: 'Sort order.', enum: ['asc', 'desc'] },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'query'],
      });
  return SearchResourcesToolSchema.parse({
    name: 'search_resources',
    description: input.description ?? 'Search resources using text query and filters.',
    parameters,
  });
};
