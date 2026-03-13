import { z } from 'zod';

export const UpdateResourceToolNameSchema = z.literal('update_resource');

export const UpdateResourceToolArgsSchema = z.object({
  resource: z.string().min(1),
  value: z.string().min(1),
  payload: z.record(z.string(), z.unknown()).default({}),
  issuer: z.string().min(1).optional(),
});

export const UpdateResourceToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    value: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    payload: z.object({ type: z.literal('object'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'value', 'payload']),
});

export const UpdateResourceToolSchema = z.object({
  name: UpdateResourceToolNameSchema,
  description: z.string().min(1),
  parameters: UpdateResourceToolDefinitionParametersSchema,
});

