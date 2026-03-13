import { parseSearchResourcesToolArgs } from './parser';
import type { SearchResourcesToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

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
