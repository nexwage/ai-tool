import { parseDeleteResourceToolArgs } from './parser';
import type { DeleteResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

export type DeleteResourceExecutor<T = Record<string, unknown>> = (
  args: DeleteResourceToolArgs,
) => Promise<T | null>;

export const createDeleteResourceHandler = <T = Record<string, unknown>>(
  executor: DeleteResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T | null>> => {
    const args = parseDeleteResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: Boolean(data),
      message: data ? 'Resource deleted.' : 'Resource not found.',
      data,
    };
  };
};
