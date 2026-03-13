import type {
  UpdateResourceToolContract,
  UpdateResourceToolDefinitionParameters,
} from './types';
import {
  UpdateResourceToolDefinitionParametersSchema,
  UpdateResourceToolSchema,
} from './validation';

export type BuildUpdateResourceToolInput = {
  description?: string;
  parameters?: UpdateResourceToolDefinitionParameters;
};

export const buildUpdateResourceTool = (
  input: BuildUpdateResourceToolInput = {},
): UpdateResourceToolContract => {
  const parameters = input.parameters
    ? UpdateResourceToolDefinitionParametersSchema.parse(input.parameters)
    : UpdateResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be updated.' },
          value: { type: 'string', description: 'Unique selector value for target record.' },
          payload: {
            type: 'object',
            description:
              'Partial fields to update. Real example: {"price":98000,"stock":40,"status":"active"} or {"name":"Servis Lengkap","price":185000}.',
          },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'value', 'payload'],
      });
  return UpdateResourceToolSchema.parse({
    name: 'update_resource',
    description: input.description ?? 'Update a single resource record.',
    parameters,
  });
};
