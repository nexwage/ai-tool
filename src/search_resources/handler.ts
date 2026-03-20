import { parseSearchResourcesToolArgs } from './parser';
import type { SearchResourcesToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';
import { mapToolHandlerResultToRemoteToolResponse } from '../remote_host';
import type { RemoteToolResponse } from '../remote_host';

export type SearchResourcesExecutor<T = Record<string, unknown>> = (
  args: SearchResourcesToolArgs,
) => Promise<T[]>;

export const createSearchResourcesHandler = <T = Record<string, unknown>>(
  executor: SearchResourcesExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T[]>> => {
    const args = parseSearchResourcesToolArgs(input);
    const data = await executor(args);
    return {
      ok: true,
      message: 'Search completed.',
      data,
    };
  };
};

export const createSearchResourcesRemoteHandler = <T = Record<string, unknown>>(
  executor: SearchResourcesExecutor<T>,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createSearchResourcesHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
