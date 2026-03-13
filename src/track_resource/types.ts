import { z } from 'zod';
import {
  TrackResourceToolArgsSchema,
  TrackResourceToolDefinitionParametersSchema,
  TrackResourceToolNameSchema,
  TrackResourceToolSchema,
} from './validation';

export type TrackResourceToolName = z.infer<typeof TrackResourceToolNameSchema>;
export type TrackResourceToolArgs = z.infer<typeof TrackResourceToolArgsSchema>;
export type TrackResourceToolDefinitionParameters = z.infer<
  typeof TrackResourceToolDefinitionParametersSchema
>;
export type TrackResourceToolContract = z.infer<typeof TrackResourceToolSchema>;

