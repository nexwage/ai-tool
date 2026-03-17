import { z } from 'zod';

import { CountResourcesToolNameSchema } from '../count_resources/validation';
import { CreateResourceToolNameSchema } from '../create_resource/validation';
import { DeleteResourceToolNameSchema } from '../delete_resource/validation';
import { GetResourceToolNameSchema } from '../get_resource/validation';
import { ListResourceToolNameSchema } from '../list_resource/validation';
import { SearchResourcesToolNameSchema } from '../search_resources/validation';
import { TrackResourceToolNameSchema } from '../track_resource/validation';
import { UpdateResourceStatusToolNameSchema } from '../update_resource_status/validation';
import { UpdateResourceToolNameSchema } from '../update_resource/validation';

// Enum-like contract versions for remote tool hosts.
// Add a new version only when the request/response envelope is actually supported.
export const REMOTE_TOOL_VERSION = {
  V1: '2026-03-14',
} as const;

export type RemoteToolContractVersion =
  (typeof REMOTE_TOOL_VERSION)[keyof typeof REMOTE_TOOL_VERSION];

export const SUPPORTED_REMOTE_TOOL_CONTRACT_VERSIONS = [
  REMOTE_TOOL_VERSION.V1,
] as const;

export const RemoteToolContractVersionSchema = z.enum(
  SUPPORTED_REMOTE_TOOL_CONTRACT_VERSIONS,
);

// Backward-compatible alias for existing users.
export const REMOTE_TOOL_CONTRACT_VERSION: RemoteToolContractVersion =
  REMOTE_TOOL_VERSION.V1;

export const RemoteToolNameSchema = z.union([
  CountResourcesToolNameSchema,
  CreateResourceToolNameSchema,
  DeleteResourceToolNameSchema,
  GetResourceToolNameSchema,
  ListResourceToolNameSchema,
  SearchResourcesToolNameSchema,
  TrackResourceToolNameSchema,
  UpdateResourceStatusToolNameSchema,
  UpdateResourceToolNameSchema,
]);

export const RemoteToolScopeSchema = z.object({
  userId: z.string().min(1),
  deviceId: z.string().min(1).optional(),
});

export const RemoteToolRequestSchema = z.object({
  version: RemoteToolContractVersionSchema,
  requestId: z.string().min(1),
  toolName: RemoteToolNameSchema,
  scope: RemoteToolScopeSchema,
  args: z.record(z.string(), z.unknown()).default({}),
});

export const RemoteToolErrorSchema = z.object({
  code: z.string().min(1),
  retriable: z.boolean().default(false),
});

export const RemoteToolSuccessResponseSchema = z.object({
  ok: z.literal(true),
  message: z.string().min(1),
  data: z.record(z.string(), z.unknown()).default({}),
});

export const RemoteToolFailureResponseSchema = z.object({
  ok: z.literal(false),
  message: z.string().min(1),
  error: RemoteToolErrorSchema,
});

export const RemoteToolResponseSchema = z.union([
  RemoteToolSuccessResponseSchema,
  RemoteToolFailureResponseSchema,
]);

export type RemoteToolName = z.infer<typeof RemoteToolNameSchema>;
export type RemoteToolScope = z.infer<typeof RemoteToolScopeSchema>;
export type RemoteToolRequest = z.infer<typeof RemoteToolRequestSchema>;
export type RemoteToolError = z.infer<typeof RemoteToolErrorSchema>;
export type RemoteToolResponse = z.infer<typeof RemoteToolResponseSchema>;
