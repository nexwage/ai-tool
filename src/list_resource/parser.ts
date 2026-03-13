import type { ListResourceToolArgs } from './types';
import { ListResourceToolArgsSchema } from './validation';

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

export const parseListResourceToolArgs = (
  input: unknown,
): ListResourceToolArgs => {
  return ListResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseListResourceToolArgsResult = ReturnType<
  typeof ListResourceToolArgsSchema.safeParse
>;

export const safeParseListResourceToolArgs = (
  input: unknown,
): SafeParseListResourceToolArgsResult => {
  return ListResourceToolArgsSchema.safeParse(toObject(input));
};
