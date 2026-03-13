import type {
  UpdateResourceStatusToolContract,
  UpdateResourceStatusToolDefinitionParameters,
} from './types';
import {
  UpdateResourceStatusToolDefinitionParametersSchema,
  UpdateResourceStatusToolSchema,
} from './validation';

export type BuildUpdateResourceStatusToolInput = {
  description?: string;
  parameters?: UpdateResourceStatusToolDefinitionParameters;
};

export const buildUpdateResourceStatusTool = (
  input: BuildUpdateResourceStatusToolInput = {},
): UpdateResourceStatusToolContract => {
  const parameters = input.parameters
    ? UpdateResourceStatusToolDefinitionParametersSchema.parse(input.parameters)
    : UpdateResourceStatusToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be updated.' },
          value: { type: 'string', description: 'Unique selector value for target record.' },
          status: { type: 'string', description: 'New status value for the target record.' },
          note: { type: 'string', description: 'Optional status update note.' },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'value', 'status'],
      });
  return UpdateResourceStatusToolSchema.parse({
    name: 'update_resource_status',
    description: input.description ?? 'Update status of a single resource record.',
    parameters,
  });
};

