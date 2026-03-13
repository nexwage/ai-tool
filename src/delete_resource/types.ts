import { z } from 'zod';
import {
  DeleteResourceToolArgsSchema,
  DeleteResourceToolDefinitionParametersSchema,
  DeleteResourceToolNameSchema,
  DeleteResourceToolSchema,
} from './validation';

export type DeleteResourceToolName = z.infer<typeof DeleteResourceToolNameSchema>;
export type DeleteResourceToolArgs = z.infer<typeof DeleteResourceToolArgsSchema>;
export type DeleteResourceToolDefinitionParameters = z.infer<
  typeof DeleteResourceToolDefinitionParametersSchema
>;
export type DeleteResourceToolContract = z.infer<typeof DeleteResourceToolSchema>;

