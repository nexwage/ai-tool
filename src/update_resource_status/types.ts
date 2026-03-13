import { z } from 'zod';
import {
  UpdateResourceStatusToolArgsSchema,
  UpdateResourceStatusToolDefinitionParametersSchema,
  UpdateResourceStatusToolNameSchema,
  UpdateResourceStatusToolSchema,
} from './validation';

export type UpdateResourceStatusToolName = z.infer<typeof UpdateResourceStatusToolNameSchema>;
export type UpdateResourceStatusToolArgs = z.infer<typeof UpdateResourceStatusToolArgsSchema>;
export type UpdateResourceStatusToolDefinitionParameters = z.infer<
  typeof UpdateResourceStatusToolDefinitionParametersSchema
>;
export type UpdateResourceStatusToolContract = z.infer<typeof UpdateResourceStatusToolSchema>;

