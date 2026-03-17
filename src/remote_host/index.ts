import type { ToolHandlerResult } from '../handler.types';

import {
  REMOTE_TOOL_CONTRACT_VERSION,
  RemoteToolNameSchema,
  RemoteToolRequestSchema,
  RemoteToolResponseSchema,
  type RemoteToolName,
  type RemoteToolRequest,
  type RemoteToolResponse,
  type RemoteToolScope,
} from './validation';

export * from './validation';

export const parseRemoteToolRequest = (input: unknown): RemoteToolRequest =>
  RemoteToolRequestSchema.parse(input);

export const safeParseRemoteToolRequest = (input: unknown) =>
  RemoteToolRequestSchema.safeParse(input);

export const buildRemoteToolRequest = (params: {
  requestId: string;
  toolName: RemoteToolName;
  scope: RemoteToolScope;
  args?: Record<string, unknown>;
}): RemoteToolRequest =>
  RemoteToolRequestSchema.parse({
    version: REMOTE_TOOL_CONTRACT_VERSION,
    requestId: params.requestId,
    toolName: params.toolName,
    scope: params.scope,
    args: params.args ?? {},
  });

export const mapToolHandlerResultToRemoteToolResponse = <T>(
  result: ToolHandlerResult<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
): RemoteToolResponse => {
  if (result.ok) {
    return RemoteToolResponseSchema.parse({
      ok: true,
      message: result.message,
      data: (result.data ?? {}) as Record<string, unknown>,
    });
  }

  return RemoteToolResponseSchema.parse({
    ok: false,
    message: result.message,
    error: {
      code: options?.errorCode ?? 'tool_business_error',
      retriable: options?.retriable ?? false,
    },
  });
};

export const isRemoteToolName = (value: unknown): value is RemoteToolName =>
  RemoteToolNameSchema.safeParse(value).success;
