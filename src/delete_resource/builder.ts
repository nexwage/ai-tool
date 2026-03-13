import type {
  DeleteResourceToolContract,
  DeleteResourceToolDefinitionParameters,
} from './types';
import {
  DeleteResourceToolDefinitionParametersSchema,
  DeleteResourceToolSchema,
} from './validation';

export type BuildDeleteResourceToolInput = {
  description?: string;
  parameters?: DeleteResourceToolDefinitionParameters;
};

export const buildDeleteResourceTool = (
  input: BuildDeleteResourceToolInput = {},
): DeleteResourceToolContract => {
  const parameters = input.parameters
    ? DeleteResourceToolDefinitionParametersSchema.parse(input.parameters)
    : DeleteResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be deleted.' },
          value: { type: 'string', description: 'Unique selector value for target record.' },
          hardDelete: { type: 'boolean', description: 'True for permanent delete.' },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'value'],
      });
  return DeleteResourceToolSchema.parse({
    name: 'delete_resource',
    description: input.description ?? 'Delete a single resource record.',
    parameters,
  });
};

