import type { UpdateResourceStatusToolArgs } from './types';
import { UpdateResourceStatusToolArgsSchema } from './validation';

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

export const parseUpdateResourceStatusToolArgs = (
  input: unknown,
): UpdateResourceStatusToolArgs => {
  return UpdateResourceStatusToolArgsSchema.parse(toObject(input));
};

export type SafeParseUpdateResourceStatusToolArgsResult = ReturnType<
  typeof UpdateResourceStatusToolArgsSchema.safeParse
>;

export const safeParseUpdateResourceStatusToolArgs = (
  input: unknown,
): SafeParseUpdateResourceStatusToolArgsResult => {
  return UpdateResourceStatusToolArgsSchema.safeParse(toObject(input));
};

