import type { DeleteResourceToolArgs } from './types';
import { DeleteResourceToolArgsSchema } from './validation';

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

export const parseDeleteResourceToolArgs = (input: unknown): DeleteResourceToolArgs => {
  return DeleteResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseDeleteResourceToolArgsResult = ReturnType<
  typeof DeleteResourceToolArgsSchema.safeParse
>;

export const safeParseDeleteResourceToolArgs = (
  input: unknown,
): SafeParseDeleteResourceToolArgsResult => {
  return DeleteResourceToolArgsSchema.safeParse(toObject(input));
};

