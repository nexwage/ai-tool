import { z } from 'zod';
import {
  CreateResourceToolArgsSchema,
  CreateResourceToolDefinitionParametersSchema,
  CreateResourceToolNameSchema,
  CreateResourceToolSchema,
} from './validation';

export type CreateResourceToolName = z.infer<typeof CreateResourceToolNameSchema>;
export type CreateResourceToolArgs = z.infer<typeof CreateResourceToolArgsSchema>;
export type CreateResourceToolDefinitionParameters = z.infer<
  typeof CreateResourceToolDefinitionParametersSchema
>;
export type CreateResourceToolContract = z.infer<typeof CreateResourceToolSchema>;

