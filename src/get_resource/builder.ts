import type {
  GetResourceToolContract,
  GetResourceToolDefinitionParameters,
} from './types';
import {
  GetResourceToolDefinitionParametersSchema,
  GetResourceToolSchema,
} from './validation';

export type BuildGetResourceToolInput = {
  description?: string;
  parameters?: GetResourceToolDefinitionParameters;
};

export const buildGetResourceTool = (
  input: BuildGetResourceToolInput = {},
): GetResourceToolContract => {
  const parameters = input.parameters
    ? GetResourceToolDefinitionParametersSchema.parse(input.parameters)
    : GetResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: {
            type: 'string',
            description:
              'The resource name. Example: product, service, user, order.',
          },
          value: {
            type: 'string',
            description:
              'The unique value used to find the record. It can be an id, code, or name.',
          },
          issuer: {
            type: 'string',
            description:
              'The SaaS or system requesting the data. Used for identification and logging only.',
          },
        },
        required: ['resource', 'value'],
      });

  return GetResourceToolSchema.parse({
    name: 'get_resource',
    description:
      input.description ??
      'Retrieve a single record using a resource name and a unique value.',
    parameters,
  });
};
