import { z } from 'zod';

export const DeleteResourceToolNameSchema = z.literal('delete_resource');

export const DeleteResourceToolArgsSchema = z.object({
  resource: z.string().min(1),
  value: z.string().min(1),
  hardDelete: z.boolean().default(false),
  issuer: z.string().min(1).optional(),
});

export const DeleteResourceToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    value: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    hardDelete: z.object({ type: z.literal('boolean'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'value']),
});

export const DeleteResourceToolSchema = z.object({
  name: DeleteResourceToolNameSchema,
  description: z.string().min(1),
  parameters: DeleteResourceToolDefinitionParametersSchema,
});

