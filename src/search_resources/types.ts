import { z } from 'zod';
import {
  SearchResourcesToolArgsSchema,
  SearchResourcesToolDefinitionParametersSchema,
  SearchResourcesToolNameSchema,
  SearchResourcesToolSchema,
} from './validation';

export type SearchResourcesToolName = z.infer<typeof SearchResourcesToolNameSchema>;
export type SearchResourcesToolArgs = z.infer<typeof SearchResourcesToolArgsSchema>;
export type SearchResourcesToolDefinitionParameters = z.infer<
  typeof SearchResourcesToolDefinitionParametersSchema
>;
export type SearchResourcesToolContract = z.infer<typeof SearchResourcesToolSchema>;

