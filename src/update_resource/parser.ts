import type { UpdateResourceToolArgs } from './types';
import { UpdateResourceToolArgsSchema } from './validation';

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

export const parseUpdateResourceToolArgs = (input: unknown): UpdateResourceToolArgs => {
  return UpdateResourceToolArgsSchema.parse(toObject(input));
};

export type SafeParseUpdateResourceToolArgsResult = ReturnType<
  typeof UpdateResourceToolArgsSchema.safeParse
>;

export const safeParseUpdateResourceToolArgs = (
  input: unknown,
): SafeParseUpdateResourceToolArgsResult => {
  return UpdateResourceToolArgsSchema.safeParse(toObject(input));
};

