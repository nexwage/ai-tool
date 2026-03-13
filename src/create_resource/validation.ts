import { z } from 'zod';

export const CreateResourceToolNameSchema = z.literal('create_resource');

export const CreateResourceToolArgsSchema = z.object({
  resource: z.string().min(1),
  payload: z.record(z.string(), z.unknown()).default({}),
  issuer: z.string().min(1).optional(),
});

export const CreateResourceToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    payload: z.object({ type: z.literal('object'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'payload']),
});

export const CreateResourceToolSchema = z.object({
  name: CreateResourceToolNameSchema,
  description: z.string().min(1),
  parameters: CreateResourceToolDefinitionParametersSchema,
});
