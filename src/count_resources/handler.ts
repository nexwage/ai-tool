import type { ToolHandlerResult } from "../handler.types";
import { parseCountResourcesToolArgs } from "./parser";
import type { CountResourcesToolArgs } from "./types";

export type CountResourcesExecutor = (
  args: CountResourcesToolArgs,
) => Promise<number>;

export const createCountResourcesHandler = (
  executor: CountResourcesExecutor,
) => {
  return async (
    input: unknown,
  ): Promise<ToolHandlerResult<{ total: number }>> => {
    const args = parseCountResourcesToolArgs(input);
    const total = await executor(args);
    return {
      ok: true,
      message: "Count calculated.",
      data: { total },
    };
  };
};
