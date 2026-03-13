import type {
  CreateResourceToolContract,
  CreateResourceToolDefinitionParameters,
} from './types';
import {
  CreateResourceToolDefinitionParametersSchema,
  CreateResourceToolSchema,
} from './validation';

export type BuildCreateResourceToolInput = {
  description?: string;
  parameters?: CreateResourceToolDefinitionParameters;
};

export const buildCreateResourceTool = (
  input: BuildCreateResourceToolInput = {},
): CreateResourceToolContract => {
  const parameters = input.parameters
    ? CreateResourceToolDefinitionParametersSchema.parse(input.parameters)
    : CreateResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be created.' },
          payload: {
            type: 'object',
            description:
              'Resource body to create. Real example: {"code":"PRD-001","name":"Oli Mesin Full Synthetic","price":95000,"stock":45,"isActive":true}.',
          },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'payload'],
      });
  return CreateResourceToolSchema.parse({
    name: 'create_resource',
    description: input.description ?? 'Create a single resource record.',
    parameters,
  });
};
