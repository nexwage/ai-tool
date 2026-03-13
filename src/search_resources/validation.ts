import { z } from 'zod';

export const SearchResourcesToolNameSchema = z.literal('search_resources');

export const SearchResourcesToolArgsSchema = z.object({
  resource: z.string().min(1),
  query: z.string().min(1),
  filters: z.string().min(1).optional(),
  fieldsCsv: z.string().min(1).optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sortBy: z.string().min(1).optional(),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  issuer: z.string().min(1).optional(),
});

export const SearchResourcesToolDefinitionParametersSchema = z.object({
  type: z.literal('object'),
  properties: z.object({
    resource: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    query: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    filters: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    fieldsCsv: z.object({
      type: z.literal('string'),
      description: z.string().min(1),
    }),
    page: z.object({ type: z.literal('number'), description: z.string().min(1) }),
    limit: z.object({ type: z.literal('number'), description: z.string().min(1) }),
    sortBy: z.object({ type: z.literal('string'), description: z.string().min(1) }),
    sortOrder: z.object({
      type: z.literal('string'),
      description: z.string().min(1),
      enum: z.array(z.enum(['asc', 'desc'])),
    }),
    issuer: z.object({ type: z.literal('string'), description: z.string().min(1) }),
  }),
  required: z.array(z.string()).default(['resource', 'query']),
});

export const SearchResourcesToolSchema = z.object({
  name: SearchResourcesToolNameSchema,
  description: z.string().min(1),
  parameters: SearchResourcesToolDefinitionParametersSchema,
});
