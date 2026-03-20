import { parseGetResourceToolArgs } from './parser';
import type { GetResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';
import { mapToolHandlerResultToRemoteToolResponse } from '../remote_host';
import type { RemoteToolResponse } from '../remote_host';

export type GetResourceExecutor<T = Record<string, unknown>> = (
  args: GetResourceToolArgs,
) => Promise<T | null>;

export const createGetResourceHandler = <T = Record<string, unknown>>(
  executor: GetResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T | null>> => {
    const args = parseGetResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: Boolean(data),
      message: data ? 'Resource found.' : 'Resource not found.',
      data,
    };
  };
};

export const createGetResourceRemoteHandler = <T = Record<string, unknown>>(
  executor: GetResourceExecutor<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createGetResourceHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
