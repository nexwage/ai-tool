import { parseUpdateResourceToolArgs } from './parser';
import type { UpdateResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

export type UpdateResourceExecutor<T = Record<string, unknown>> = (
  args: UpdateResourceToolArgs,
) => Promise<T | null>;

export const createUpdateResourceHandler = <T = Record<string, unknown>>(
  executor: UpdateResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T | null>> => {
    const args = parseUpdateResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: Boolean(data),
      message: data ? 'Resource updated.' : 'Resource not found.',
      data,
    };
  };
};
