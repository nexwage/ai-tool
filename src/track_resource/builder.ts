import type {
  TrackResourceToolContract,
  TrackResourceToolDefinitionParameters,
} from './types';
import {
  TrackResourceToolDefinitionParametersSchema,
  TrackResourceToolSchema,
} from './validation';

export type BuildTrackResourceToolInput = {
  description?: string;
  parameters?: TrackResourceToolDefinitionParameters;
};

export const buildTrackResourceTool = (
  input: BuildTrackResourceToolInput = {},
): TrackResourceToolContract => {
  const parameters = input.parameters
    ? TrackResourceToolDefinitionParametersSchema.parse(input.parameters)
    : TrackResourceToolDefinitionParametersSchema.parse({
        type: 'object',
        properties: {
          resource: { type: 'string', description: 'Resource name to be tracked.' },
          value: { type: 'string', description: 'Unique selector value for target record.' },
          event: { type: 'string', description: 'Optional tracking event or stage.' },
          issuer: { type: 'string', description: 'Requester identity for logging.' },
        },
        required: ['resource', 'value'],
      });
  return TrackResourceToolSchema.parse({
    name: 'track_resource',
    description: input.description ?? 'Track a resource lifecycle by unique value.',
    parameters,
  });
};

