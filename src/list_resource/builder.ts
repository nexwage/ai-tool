import type {
  ListResourceToolContract,
  ListResourceToolDefinitionParameters,
} from './types';
import {
  ListResourceToolDefinitionParametersSchema,
  ListResourceToolSchema,
} from './validation';

export type BuildListResourceToolInput = {
  description?: string;
  parameters?: ListResourceToolDefinitionParameters;
};

export const buildListResourceTool = (
  input: BuildListResourceToolInput = {},
): ListResourceToolContract => {
  const parameters = input.parameters
    ? ListResourceToolDefinitionParametersSchema.parse(input.parameters)
    : ListResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: {
            type: 'string',
            description:
              'The resource name to be listed. Example: product, service, user, order.',
          },
          filters: {
            type: 'string',
            description: 'Optional plain-text filter expression.',
          },
          fieldsCsv: {
            type: 'string',
            description: 'Optional comma-separated fields. Example: id,code,name,price.',
          },
          page: {
            type: 'number',
            description: 'Optional page number (starts from 1).',
          },
          limit: {
            type: 'number',
            description: 'Optional item limit per page (max 100).',
          },
          sortBy: {
            type: 'string',
            description: 'Optional field name used for sorting.',
          },
          sortOrder: {
            type: 'string',
            description: 'Optional sort order.',
            enum: ['asc', 'desc'],
          },
          issuer: {
            type: 'string',
            description:
              'The SaaS or system requesting the data. Used for identification and logging only.',
          },
        },
        required: ['resource'],
      });

  return ListResourceToolSchema.parse({
    name: 'list_resource',
    description:
      input.description ??
      'List resource records with optional filters, pagination, and sorting.',
    parameters,
  });
};
