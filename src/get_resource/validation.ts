import { z } from 'zod';

export const GetResourceToolNameSchema = z.literal('get_resource');

export const GetResourceToolArgsSchema = z.object({
  resource: z.string().min(1),
  value: z.string().min(1),
  issuer: z.string().min(1).optional(),
});

export const GetResourceToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({
      type: z.literal('string'),
      description: z.string().min(1),
    }),
    value: z.object({
      type: z.literal('string'),
      description: z.string().min(1),
    }),
    issuer: z.object({
      type: z.literal('string'),
      description: z.string().min(1),
    }),
  }),
  required: z.array(z.string()).default(['resource', 'value']),
});

export const GetResourceToolSchema = z.object({
  name: GetResourceToolNameSchema,
  description: z.string().min(1),
  parameters: GetResourceToolDefinitionParametersSchema,
});
