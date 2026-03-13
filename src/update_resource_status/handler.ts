import { parseUpdateResourceStatusToolArgs } from './parser';
import type { UpdateResourceStatusToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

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
