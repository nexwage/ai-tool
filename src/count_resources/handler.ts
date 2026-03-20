import type { ToolHandlerResult } from "../handler.types";
import { mapToolHandlerResultToRemoteToolResponse } from "../remote_host";
import type { RemoteToolResponse } from "../remote_host";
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

export const createCountResourcesRemoteHandler = (
  executor: CountResourcesExecutor,
  options?: {
    errorCode?: string;
    retriable?: boolean;
  },
) => {
  const handler = createCountResourcesHandler(executor);
  return async (input: unknown): Promise<RemoteToolResponse> => {
    const result = await handler(input);
    return mapToolHandlerResultToRemoteToolResponse(result, options);
  };
};
