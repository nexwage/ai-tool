import { z } from 'zod';

export const CountResourcesToolNameSchema = z.literal('count_resources');

export const CountResourcesToolArgsSchema = z.object({
  resource: z.string().min(1),
  filters: z.string().min(1).optional(),
  issuer: z.string().min(1).optional(),
});

export const CountResourcesToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    filters: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource']),
});

export const CountResourcesToolSchema = z.object({
  name: CountResourcesToolNameSchema,
  description: z.string().min(1),
  parameters: CountResourcesToolDefinitionParametersSchema,
});
