import type {
  CountResourcesToolContract,
  CountResourcesToolDefinitionParameters,
} from './types';
import {
  CountResourcesToolDefinitionParametersSchema,
  CountResourcesToolSchema,
} from './validation';

export type BuildCountResourcesToolInput = {
  description?: string;
  parameters?: CountResourcesToolDefinitionParameters;
};

export const buildCountResourcesTool = (
  input: BuildCountResourcesToolInput = {},
): CountResourcesToolContract => {
  const parameters = input.parameters
    ? CountResourcesToolDefinitionParametersSchema.parse(input.parameters)
    : CountResourcesToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be counted.' },
          filters: { type: 'string', description: 'Optional plain-text filter expression.' },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource'],
      });
  return CountResourcesToolSchema.parse({
    name: 'count_resources',
    description: input.description ?? 'Count resources matching optional filters.',
    parameters,
  });
};
