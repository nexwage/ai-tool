import { z } from 'zod';

export const TrackResourceToolNameSchema = z.literal('track_resource');

export const TrackResourceToolArgsSchema = z.object({
  resource: z.string().min(1),
  value: z.string().min(1),
  event: z.string().min(1).optional(),
  issuer: z.string().min(1).optional(),
});

export const TrackResourceToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    value: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    event: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'value']),
});

export const TrackResourceToolSchema = z.object({
  name: TrackResourceToolNameSchema,
  description: z.string().min(1),
  parameters: TrackResourceToolDefinitionParametersSchema,
});

