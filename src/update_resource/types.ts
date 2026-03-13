import { z } from 'zod';
import {
  UpdateResourceToolArgsSchema,
  UpdateResourceToolDefinitionParametersSchema,
  UpdateResourceToolNameSchema,
  UpdateResourceToolSchema,
} from './validation';

export type UpdateResourceToolName = z.infer<typeof UpdateResourceToolNameSchema>;
export type UpdateResourceToolArgs = z.infer<typeof UpdateResourceToolArgsSchema>;
export type UpdateResourceToolDefinitionParameters = z.infer<
  typeof UpdateResourceToolDefinitionParametersSchema
>;
export type UpdateResourceToolContract = z.infer<typeof UpdateResourceToolSchema>;

