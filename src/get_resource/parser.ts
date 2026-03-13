import type { GetResourceToolArgs } from './types';
import { GetResourceToolArgsSchema } from './validation';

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

export const parseGetResourceToolArgs = (
  input: unknown,
): GetResourceToolArgs => {
  return GetResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseGetResourceToolArgsResult = ReturnType<
  typeof GetResourceToolArgsSchema.safeParse
>;

export const safeParseGetResourceToolArgs = (
  input: unknown,
): SafeParseGetResourceToolArgsResult => {
  return GetResourceToolArgsSchema.safeParse(toObject(input));
};
