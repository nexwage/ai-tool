import { parseUpdateResourceStatusToolArgs } from './parser';
import type { UpdateResourceStatusToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';
import { mapToolHandlerResultToRemoteToolResponse } from '../remote_host';
import type { RemoteToolResponse } from '../remote_host';

export type UpdateResourceStatusExecutor<T = Record<string, unknown>> = (
  args: UpdateResourceStatusToolArgs,
) => Promise<T | null>;

export const createUpdateResourceStatusHandler = <T = Record<string, unknown>>(
  executor: UpdateResourceStatusExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T | null>> => {
    const args = parseUpdateResourceStatusToolArgs(input);
    const data = await executor(args);
    return {
      ok: Boolean(data),
      message: data ? 'Resource status updated.' : 'Resource not found.',
      data,
    };
  };
};

export const createUpdateResourceStatusRemoteHandler = <T = Record<string, unknown>>(
  executor: UpdateResourceStatusExecutor<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createUpdateResourceStatusHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
