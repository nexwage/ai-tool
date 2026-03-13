import type { SearchResourcesToolArgs } from './types';
import { SearchResourcesToolArgsSchema } from './validation';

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

export const parseSearchResourcesToolArgs = (input: unknown): SearchResourcesToolArgs => {
  return SearchResourcesToolArgsSchema.parse(toObject(input));
};

export type SafeParseSearchResourcesToolArgsResult = ReturnType<
  typeof SearchResourcesToolArgsSchema.safeParse
>;

export const safeParseSearchResourcesToolArgs = (
  input: unknown,
): SafeParseSearchResourcesToolArgsResult => {
  return SearchResourcesToolArgsSchema.safeParse(toObject(input));
};

