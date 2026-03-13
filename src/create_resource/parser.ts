import type { CreateResourceToolArgs } from './types';
import { CreateResourceToolArgsSchema } from './validation';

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

export const parseCreateResourceToolArgs = (input: unknown): CreateResourceToolArgs => {
  return CreateResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseCreateResourceToolArgsResult = ReturnType<
  typeof CreateResourceToolArgsSchema.safeParse
>;

export const safeParseCreateResourceToolArgs = (
  input: unknown,
): SafeParseCreateResourceToolArgsResult => {
  return CreateResourceToolArgsSchema.safeParse(toObject(input));
};

