import { parseCreateResourceToolArgs } from './parser';
import type { CreateResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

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
