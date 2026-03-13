import { z } from 'zod';

export const UpdateResourceStatusToolNameSchema = z.literal('update_resource_status');

export const UpdateResourceStatusToolArgsSchema = z.object({
  resource: z.string().min(1),
  value: z.string().min(1),
  status: z.string().min(1),
  note: z.string().min(1).optional(),
  issuer: z.string().min(1).optional(),
});

export const UpdateResourceStatusToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    value: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    status: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    note: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'value', 'status']),
});

export const UpdateResourceStatusToolSchema = z.object({
  name: UpdateResourceStatusToolNameSchema,
  description: z.string().min(1),
  parameters: UpdateResourceStatusToolDefinitionParametersSchema,
});

