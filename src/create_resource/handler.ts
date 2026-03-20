import { parseCreateResourceToolArgs } from './parser';
import type { CreateResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';
import { mapToolHandlerResultToRemoteToolResponse } from '../remote_host';
import type { RemoteToolResponse } from '../remote_host';

export type CreateResourceExecutor<T = Record<string, unknown>> = (
  args: CreateResourceToolArgs,
) => Promise<T>;

export const createCreateResourceHandler = <T = Record<string, unknown>>(
  executor: CreateResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T>> => {
    const args = parseCreateResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: true,
      message: 'Resource created.',
      data,
    };
  };
};

export const createCreateResourceRemoteHandler = <T = Record<string, unknown>>(
  executor: CreateResourceExecutor<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createCreateResourceHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
