export type ToolHandlerResult<T = Record<string, unknown>> = {
  ok: boolean;
  message: string;
  data: T;
};
