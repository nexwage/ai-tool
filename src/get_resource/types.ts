import { z } from 'zod';
import {
  GetResourceToolArgsSchema,
  GetResourceToolDefinitionParametersSchema,
  GetResourceToolNameSchema,
  GetResourceToolSchema,
} from './validation';

export type GetResourceToolName = z.infer<typeof GetResourceToolNameSchema>;
export type GetResourceToolArgs = z.infer<typeof GetResourceToolArgsSchema>;
export type GetResourceToolDefinitionParameters = z.infer<
  typeof GetResourceToolDefinitionParametersSchema
>;
export type GetResourceToolContract = z.infer<typeof GetResourceToolSchema>;
