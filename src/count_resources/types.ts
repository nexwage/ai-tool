import { z } from 'zod';
import {
  CountResourcesToolArgsSchema,
  CountResourcesToolDefinitionParametersSchema,
  CountResourcesToolNameSchema,
  CountResourcesToolSchema,
} from './validation';

export type CountResourcesToolName = z.infer<typeof CountResourcesToolNameSchema>;
export type CountResourcesToolArgs = z.infer<typeof CountResourcesToolArgsSchema>;
export type CountResourcesToolDefinitionParameters = z.infer<
  typeof CountResourcesToolDefinitionParametersSchema
>;
export type CountResourcesToolContract = z.infer<typeof CountResourcesToolSchema>;

