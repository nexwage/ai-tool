import type { TrackResourceToolArgs } from './types';
import { TrackResourceToolArgsSchema } from './validation';

const toObject = (input: unknown): unknown => {
  if (typeof input !== 'string') return input;
  const trimmed = input.trim();
  if (!trimmed) return {};
  try {
    return JSON.parse(trimmed);
  } catch {
    return {};
  }
};

export const parseTrackResourceToolArgs = (input: unknown): TrackResourceToolArgs => {
  return TrackResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseTrackResourceToolArgsResult = ReturnType<
  typeof TrackResourceToolArgsSchema.safeParse
>;

export const safeParseTrackResourceToolArgs = (
  input: unknown,
): SafeParseTrackResourceToolArgsResult => {
  return TrackResourceToolArgsSchema.safeParse(toObject(input));
};

