import type { CountResourcesToolArgs } from './types';
import { CountResourcesToolArgsSchema } from './validation';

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

export const parseCountResourcesToolArgs = (input: unknown): CountResourcesToolArgs => {
  return CountResourcesToolArgsSchema.parse(toObject(input));
};

export type SafeParseCountResourcesToolArgsResult = ReturnType<
  typeof CountResourcesToolArgsSchema.safeParse
>;

export const safeParseCountResourcesToolArgs = (
  input: unknown,
): SafeParseCountResourcesToolArgsResult => {
  return CountResourcesToolArgsSchema.safeParse(toObject(input));
};

