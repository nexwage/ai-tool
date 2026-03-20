import { parseListResourceToolArgs } from './parser';
import type { ListResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';
import { mapToolHandlerResultToRemoteToolResponse } from '../remote_host';
import type { RemoteToolResponse } from '../remote_host';

export type ListResourceExecutor<T = Record<string, unknown>> = (
  args: ListResourceToolArgs,
) => Promise<T[]>;

export const createListResourceHandler = <T = Record<string, unknown>>(
  executor: ListResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T[]>> => {
    const args = parseListResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: true,
      message: 'Resource list fetched.',
      data,
    };
  };
};

export const createListResourceRemoteHandler = <T = Record<string, unknown>>(
  executor: ListResourceExecutor<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createListResourceHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
