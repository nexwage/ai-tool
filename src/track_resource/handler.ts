import { parseTrackResourceToolArgs } from './parser';
import type { TrackResourceToolArgs } from './types';
import type { ToolHandlerResult } from '../handler.types';

export type TrackResourceExecutor<T = Record<string, unknown>> = (
  args: TrackResourceToolArgs,
) => Promise<T | null>;

export const createTrackResourceHandler = <T = Record<string, unknown>>(
  executor: TrackResourceExecutor<T>,
) => {
  return async (input: unknown): Promise<ToolHandlerResult<T | null>> => {
    const args = parseTrackResourceToolArgs(input);
    const data = await executor(args);
    return {
      ok: Boolean(data),
      message: data ? 'Tracking data found.' : 'Tracking data not found.',
      data,
    };
  };
};
