import { z } from 'zod';
import {
  ListResourceToolArgsSchema,
  ListResourceToolDefinitionParametersSchema,
  ListResourceToolNameSchema,
  ListResourceToolSchema,
} from './validation';

export type ListResourceToolName = z.infer<typeof ListResourceToolNameSchema>;
export type ListResourceToolArgs = z.infer<typeof ListResourceToolArgsSchema>;
export type ListResourceToolDefinitionParameters = z.infer<
  typeof ListResourceToolDefinitionParametersSchema
>;
export type ListResourceToolContract = z.infer<typeof ListResourceToolSchema>;
