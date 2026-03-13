import { parseListResourceToolArgs } from './parser';
import type { ListResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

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
