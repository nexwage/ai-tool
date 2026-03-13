import { parseGetResourceToolArgs } from './parser';
import type { GetResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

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
