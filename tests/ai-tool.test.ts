import * as rootModule from "../src/index";
import * as handlerTypesModule from "../src/handler.types";

import * as countResources from "../src/count_resources";
import * as createResource from "../src/create_resource";
import * as deleteResource from "../src/delete_resource";
import * as getResource from "../src/get_resource";
import * as listResource from "../src/list_resource";
import * as searchResources from "../src/search_resources";
import * as trackResource from "../src/track_resource";
import * as updateResource from "../src/update_resource";
import * as updateResourceStatus from "../src/update_resource_status";
import * as remoteHost from "../src/remote_host";

type ToolModule = {
  toolName: string;
  defaultDescription: string;
  required: string[];
  builder: any;
  parser: any;
  safeParser: any;
  handlerFactory: any;
  remoteHandlerFactory: any;
  toolConstant: {
    name: string;
    description: string;
    parameters: {
      type: "object";
      properties: Record<string, unknown>;
      required: string[];
    };
  };
  argsSchema: any;
  definitionParametersSchema: any;
  toolSchema: any;
  argsObject: Record<string, unknown>;
  jsonInput: string;
  notFoundResult?: unknown;
  foundResult: unknown;
  expectedSuccessData?: unknown;
  successMessage: string;
  notFoundMessage?: string;
  successOk?: boolean;
  notFoundOk?: boolean;
  invalidParameters: Record<string, unknown>;
  customParameters: {
    type: "object";
    properties: Record<string, unknown>;
    required: string[];
  };
};

const modules: ToolModule[] = [
  {
    toolName: "count_resources",
    defaultDescription: "Count resources matching optional filters.",
    required: ["resource"],
    builder: countResources.buildCountResourcesTool,
    parser: countResources.parseCountResourcesToolArgs,
    safeParser: countResources.safeParseCountResourcesToolArgs,
    handlerFactory: countResources.createCountResourcesHandler,
    remoteHandlerFactory: countResources.createCountResourcesRemoteHandler,
    toolConstant: countResources.COUNT_RESOURCES_TOOL,
    argsSchema: countResources.CountResourcesToolArgsSchema,
    definitionParametersSchema: countResources.CountResourcesToolDefinitionParametersSchema,
    toolSchema: countResources.CountResourcesToolSchema,
    argsObject: { resource: "products", filters: "status=active", issuer: "crm-worker" },
    jsonInput: '{"resource":"products","filters":"status=active","issuer":"crm-worker"}',
    foundResult: 5,
    expectedSuccessData: { total: 5 },
    successMessage: "Count calculated.",
    invalidParameters: { type: "object", properties: {}, required: ["resource"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        filters: { type: "string", description: "Optional filters." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource"],
    },
  },
  {
    toolName: "create_resource",
    defaultDescription: "Create a single resource record.",
    required: ["resource", "payload"],
    builder: createResource.buildCreateResourceTool,
    parser: createResource.parseCreateResourceToolArgs,
    safeParser: createResource.safeParseCreateResourceToolArgs,
    handlerFactory: createResource.createCreateResourceHandler,
    remoteHandlerFactory: createResource.createCreateResourceRemoteHandler,
    toolConstant: createResource.CREATE_RESOURCE_TOOL,
    argsSchema: createResource.CreateResourceToolArgsSchema,
    definitionParametersSchema: createResource.CreateResourceToolDefinitionParametersSchema,
    toolSchema: createResource.CreateResourceToolSchema,
    argsObject: {
      resource: "products",
      payload: { code: "PRD-001", price: 95000 },
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"products","payload":{"code":"PRD-001","price":95000},"issuer":"crm-worker"}',
    foundResult: { id: "prd-1" },
    successMessage: "Resource created.",
    invalidParameters: { type: "object", properties: {}, required: ["resource", "payload"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        payload: { type: "object", description: "Payload body." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "payload"],
    },
  },
  {
    toolName: "delete_resource",
    defaultDescription: "Delete a single resource record.",
    required: ["resource", "value"],
    builder: deleteResource.buildDeleteResourceTool,
    parser: deleteResource.parseDeleteResourceToolArgs,
    safeParser: deleteResource.safeParseDeleteResourceToolArgs,
    handlerFactory: deleteResource.createDeleteResourceHandler,
    remoteHandlerFactory: deleteResource.createDeleteResourceRemoteHandler,
    toolConstant: deleteResource.DELETE_RESOURCE_TOOL,
    argsSchema: deleteResource.DeleteResourceToolArgsSchema,
    definitionParametersSchema: deleteResource.DeleteResourceToolDefinitionParametersSchema,
    toolSchema: deleteResource.DeleteResourceToolSchema,
    argsObject: {
      resource: "products",
      value: "PRD-001",
      hardDelete: true,
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"products","value":"PRD-001","hardDelete":true,"issuer":"crm-worker"}',
    foundResult: { id: "prd-1", deleted: true },
    notFoundResult: null,
    successMessage: "Resource deleted.",
    notFoundMessage: "Resource not found.",
    notFoundOk: false,
    invalidParameters: { type: "object", properties: {}, required: ["resource", "value"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        value: { type: "string", description: "Selector value." },
        hardDelete: { type: "boolean", description: "Hard delete flag." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "value"],
    },
  },
  {
    toolName: "get_resource",
    defaultDescription: "Retrieve a single record using a resource name and a unique value.",
    required: ["resource", "value"],
    builder: getResource.buildGetResourceTool,
    parser: getResource.parseGetResourceToolArgs,
    safeParser: getResource.safeParseGetResourceToolArgs,
    handlerFactory: getResource.createGetResourceHandler,
    remoteHandlerFactory: getResource.createGetResourceRemoteHandler,
    toolConstant: getResource.GET_RESOURCE_TOOL,
    argsSchema: getResource.GetResourceToolArgsSchema,
    definitionParametersSchema: getResource.GetResourceToolDefinitionParametersSchema,
    toolSchema: getResource.GetResourceToolSchema,
    argsObject: { resource: "products", value: "PRD-001", issuer: "crm-worker" },
    jsonInput: '{"resource":"products","value":"PRD-001","issuer":"crm-worker"}',
    foundResult: { id: "prd-1", code: "PRD-001" },
    notFoundResult: null,
    successMessage: "Resource found.",
    notFoundMessage: "Resource not found.",
    notFoundOk: false,
    invalidParameters: { type: "object", properties: {}, required: ["resource", "value"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        value: { type: "string", description: "Selector value." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "value"],
    },
  },
  {
    toolName: "list_resource",
    defaultDescription: "List resource records with optional filters, pagination, and sorting.",
    required: ["resource"],
    builder: listResource.buildListResourceTool,
    parser: listResource.parseListResourceToolArgs,
    safeParser: listResource.safeParseListResourceToolArgs,
    handlerFactory: listResource.createListResourceHandler,
    remoteHandlerFactory: listResource.createListResourceRemoteHandler,
    toolConstant: listResource.LIST_RESOURCE_TOOL,
    argsSchema: listResource.ListResourceToolArgsSchema,
    definitionParametersSchema: listResource.ListResourceToolDefinitionParametersSchema,
    toolSchema: listResource.ListResourceToolSchema,
    argsObject: {
      resource: "products",
      filters: "status=active",
      fieldsCsv: "id,code",
      page: 2,
      limit: 10,
      sortBy: "name",
      sortOrder: "desc",
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"products","filters":"status=active","fieldsCsv":"id,code","page":2,"limit":10,"sortBy":"name","sortOrder":"desc","issuer":"crm-worker"}',
    foundResult: [{ id: "prd-1" }],
    successMessage: "Resource list fetched.",
    invalidParameters: { type: "object", properties: {}, required: ["resource"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        filters: { type: "string", description: "Filters." },
        fieldsCsv: { type: "string", description: "Fields." },
        page: { type: "number", description: "Page." },
        limit: { type: "number", description: "Limit." },
        sortBy: { type: "string", description: "Sort by." },
        sortOrder: { type: "string", description: "Sort order.", enum: ["asc", "desc"] },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource"],
    },
  },
  {
    toolName: "search_resources",
    defaultDescription: "Search resources using text query and filters.",
    required: ["resource", "query"],
    builder: searchResources.buildSearchResourcesTool,
    parser: searchResources.parseSearchResourcesToolArgs,
    safeParser: searchResources.safeParseSearchResourcesToolArgs,
    handlerFactory: searchResources.createSearchResourcesHandler,
    remoteHandlerFactory: searchResources.createSearchResourcesRemoteHandler,
    toolConstant: searchResources.SEARCH_RESOURCES_TOOL,
    argsSchema: searchResources.SearchResourcesToolArgsSchema,
    definitionParametersSchema: searchResources.SearchResourcesToolDefinitionParametersSchema,
    toolSchema: searchResources.SearchResourcesToolSchema,
    argsObject: {
      resource: "products",
      query: "oli",
      filters: "status=active",
      fieldsCsv: "id,code",
      page: 2,
      limit: 10,
      sortBy: "name",
      sortOrder: "desc",
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"products","query":"oli","filters":"status=active","fieldsCsv":"id,code","page":2,"limit":10,"sortBy":"name","sortOrder":"desc","issuer":"crm-worker"}',
    foundResult: [{ id: "prd-1" }],
    successMessage: "Search completed.",
    invalidParameters: { type: "object", properties: {}, required: ["resource", "query"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        query: { type: "string", description: "Search query." },
        filters: { type: "string", description: "Filters." },
        fieldsCsv: { type: "string", description: "Fields." },
        page: { type: "number", description: "Page." },
        limit: { type: "number", description: "Limit." },
        sortBy: { type: "string", description: "Sort by." },
        sortOrder: { type: "string", description: "Sort order.", enum: ["asc", "desc"] },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "query"],
    },
  },
  {
    toolName: "track_resource",
    defaultDescription: "Track a resource lifecycle by unique value.",
    required: ["resource", "value"],
    builder: trackResource.buildTrackResourceTool,
    parser: trackResource.parseTrackResourceToolArgs,
    safeParser: trackResource.safeParseTrackResourceToolArgs,
    handlerFactory: trackResource.createTrackResourceHandler,
    remoteHandlerFactory: trackResource.createTrackResourceRemoteHandler,
    toolConstant: trackResource.TRACK_RESOURCE_TOOL,
    argsSchema: trackResource.TrackResourceToolArgsSchema,
    definitionParametersSchema: trackResource.TrackResourceToolDefinitionParametersSchema,
    toolSchema: trackResource.TrackResourceToolSchema,
    argsObject: {
      resource: "orders",
      value: "ORD-001",
      event: "paid",
      issuer: "crm-worker",
    },
    jsonInput: '{"resource":"orders","value":"ORD-001","event":"paid","issuer":"crm-worker"}',
    foundResult: { id: "trk-1", status: "paid" },
    notFoundResult: null,
    successMessage: "Tracking data found.",
    notFoundMessage: "Tracking data not found.",
    notFoundOk: false,
    invalidParameters: { type: "object", properties: {}, required: ["resource", "value"] },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        value: { type: "string", description: "Selector value." },
        event: { type: "string", description: "Event." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "value"],
    },
  },
  {
    toolName: "update_resource",
    defaultDescription: "Update a single resource record.",
    required: ["resource", "value", "payload"],
    builder: updateResource.buildUpdateResourceTool,
    parser: updateResource.parseUpdateResourceToolArgs,
    safeParser: updateResource.safeParseUpdateResourceToolArgs,
    handlerFactory: updateResource.createUpdateResourceHandler,
    remoteHandlerFactory: updateResource.createUpdateResourceRemoteHandler,
    toolConstant: updateResource.UPDATE_RESOURCE_TOOL,
    argsSchema: updateResource.UpdateResourceToolArgsSchema,
    definitionParametersSchema: updateResource.UpdateResourceToolDefinitionParametersSchema,
    toolSchema: updateResource.UpdateResourceToolSchema,
    argsObject: {
      resource: "products",
      value: "PRD-001",
      payload: { price: 98000 },
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"products","value":"PRD-001","payload":{"price":98000},"issuer":"crm-worker"}',
    foundResult: { id: "prd-1", updated: true },
    notFoundResult: null,
    successMessage: "Resource updated.",
    notFoundMessage: "Resource not found.",
    notFoundOk: false,
    invalidParameters: {
      type: "object",
      properties: {},
      required: ["resource", "value", "payload"],
    },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        value: { type: "string", description: "Selector value." },
        payload: { type: "object", description: "Payload body." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "value", "payload"],
    },
  },
  {
    toolName: "update_resource_status",
    defaultDescription: "Update status of a single resource record.",
    required: ["resource", "value", "status"],
    builder: updateResourceStatus.buildUpdateResourceStatusTool,
    parser: updateResourceStatus.parseUpdateResourceStatusToolArgs,
    safeParser: updateResourceStatus.safeParseUpdateResourceStatusToolArgs,
    handlerFactory: updateResourceStatus.createUpdateResourceStatusHandler,
    remoteHandlerFactory: updateResourceStatus.createUpdateResourceStatusRemoteHandler,
    toolConstant: updateResourceStatus.UPDATE_RESOURCE_STATUS_TOOL,
    argsSchema: updateResourceStatus.UpdateResourceStatusToolArgsSchema,
    definitionParametersSchema:
      updateResourceStatus.UpdateResourceStatusToolDefinitionParametersSchema,
    toolSchema: updateResourceStatus.UpdateResourceStatusToolSchema,
    argsObject: {
      resource: "orders",
      value: "ORD-001",
      status: "paid",
      note: "payment confirmed",
      issuer: "crm-worker",
    },
    jsonInput:
      '{"resource":"orders","value":"ORD-001","status":"paid","note":"payment confirmed","issuer":"crm-worker"}',
    foundResult: { id: "ord-1", status: "paid" },
    notFoundResult: null,
    successMessage: "Resource status updated.",
    notFoundMessage: "Resource not found.",
    notFoundOk: false,
    invalidParameters: {
      type: "object",
      properties: {},
      required: ["resource", "value", "status"],
    },
    customParameters: {
      type: "object",
      properties: {
        resource: { type: "string", description: "Resource target." },
        value: { type: "string", description: "Selector value." },
        status: { type: "string", description: "Status." },
        note: { type: "string", description: "Note." },
        issuer: { type: "string", description: "Issuer." },
      },
      required: ["resource", "value", "status"],
    },
  },
];

describe("root exports", () => {
  it("re-exports every public module", () => {
    expect(rootModule.buildCreateResourceTool).toBe(createResource.buildCreateResourceTool);
    expect(rootModule.buildGetResourceTool).toBe(getResource.buildGetResourceTool);
    expect(rootModule.buildListResourceTool).toBe(listResource.buildListResourceTool);
    expect(rootModule.buildUpdateResourceTool).toBe(updateResource.buildUpdateResourceTool);
    expect(rootModule.buildDeleteResourceTool).toBe(deleteResource.buildDeleteResourceTool);
    expect(rootModule.buildSearchResourcesTool).toBe(searchResources.buildSearchResourcesTool);
    expect(rootModule.buildCountResourcesTool).toBe(countResources.buildCountResourcesTool);
    expect(rootModule.buildTrackResourceTool).toBe(trackResource.buildTrackResourceTool);
    expect(rootModule.buildUpdateResourceStatusTool).toBe(
      updateResourceStatus.buildUpdateResourceStatusTool,
    );
  });

  it("loads handler types module", () => {
    expect(handlerTypesModule).toBeDefined();
  });
});

describe.each(modules)("$toolName", (tool) => {
  it("builds default tool definition", () => {
    const result = tool.builder();

    expect(result.name).toBe(tool.toolName);
    expect(result.description).toBe(tool.defaultDescription);
    expect(result.parameters.type).toBe("object");
    expect(result.parameters.required).toEqual(tool.required);
  });

  it("builds custom tool definition and validates it", () => {
    const result = tool.builder({
      description: `Custom ${tool.toolName}`,
      parameters: tool.customParameters,
    });

    expect(result.description).toBe(`Custom ${tool.toolName}`);
    expect(result.parameters).toEqual(tool.customParameters);
    expect(tool.toolSchema.parse(result)).toEqual(result);
  });

  it("rejects invalid custom parameters", () => {
    expect(() => tool.builder({ parameters: tool.invalidParameters })).toThrow();
  });

  it("parses object input", () => {
    expect(tool.parser(tool.argsObject)).toEqual(tool.argsSchema.parse(tool.argsObject));
  });

  it("parses JSON string input", () => {
    expect(tool.parser(tool.jsonInput)).toEqual(tool.argsSchema.parse(tool.argsObject));
  });

  it("safeParse returns failure for empty string input", () => {
    const result = tool.safeParser("   ");

    expect(result.success).toBe(false);
  });

  it("safeParse returns failure for malformed JSON input", () => {
    const result = tool.safeParser("not-json");

    expect(result.success).toBe(false);
  });

  it("parse throws for empty string input", () => {
    expect(() => tool.parser("")).toThrow();
  });

  it("parse throws for malformed JSON input", () => {
    expect(() => tool.parser("not-json")).toThrow();
  });

  it("uses schema defaults when args are partially omitted", () => {
    const minimalInput = Object.fromEntries(
      Object.entries(tool.argsObject).filter(([key]) => tool.required.includes(key)),
    );

    const parsed = tool.argsSchema.parse(minimalInput);

    for (const key of tool.required) {
      expect(parsed[key]).toEqual(minimalInput[key]);
    }
  });

  it("applies default required fields on parameter schema when omitted", () => {
    const withoutRequired = {
      type: tool.customParameters.type,
      properties: tool.customParameters.properties,
    };

    expect(tool.definitionParametersSchema.parse(withoutRequired).required).toEqual(tool.required);
  });

  it("exports a tool constant built from defaults", () => {
    expect(tool.toolConstant).toEqual(tool.builder());
  });

  it("creates a successful handler response", async () => {
    const executor = jest.fn(async (args: Record<string, unknown>) => {
      expect(args).toEqual(tool.argsSchema.parse(tool.argsObject));
      return tool.foundResult;
    });

    const handler = tool.handlerFactory(executor);
    const result = await handler(tool.jsonInput);

    expect(executor).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      ok: tool.successOk ?? true,
      message: tool.successMessage,
      data: tool.expectedSuccessData ?? tool.foundResult,
    });
  });

  it("creates a successful remote handler response", async () => {
    const executor = jest.fn(async () => tool.foundResult);
    const remoteHandler = tool.remoteHandlerFactory(executor, {
      errorCode: "tool_business_error",
      retriable: false,
    });

    const response = await remoteHandler(tool.jsonInput);

    expect(response).toEqual(
      remoteHost.mapToolHandlerResultToRemoteToolResponse(
        {
          ok: tool.successOk ?? true,
          message: tool.successMessage,
          data: tool.expectedSuccessData ?? tool.foundResult,
        },
        { errorCode: "tool_business_error", retriable: false },
      ),
    );
  });

  if (tool.notFoundMessage) {
    it("creates a not-found handler response when executor returns null", async () => {
      const executor = jest.fn(async () => tool.notFoundResult ?? null);

      const handler = tool.handlerFactory(executor);
      const result = await handler(tool.argsObject);

      expect(result).toEqual({
        ok: tool.notFoundOk ?? false,
        message: tool.notFoundMessage,
        data: tool.notFoundResult ?? null,
      });
    });

    it("creates a not-found remote handler response", async () => {
      const executor = jest.fn(async () => tool.notFoundResult ?? null);
      const remoteHandler = tool.remoteHandlerFactory(executor, {
        errorCode: "resource_not_found",
        retriable: false,
      });

      const response = await remoteHandler(tool.argsObject);

      expect(response).toEqual({
        ok: false,
        message: tool.notFoundMessage,
        error: { code: "resource_not_found", retriable: false },
      });
    });
  }
});

describe('remote_host', () => {
  it('accepts only known tool names', () => {
    expect(remoteHost.isRemoteToolName('get_resource')).toBe(true);
    expect(remoteHost.isRemoteToolName('unknown_tool')).toBe(false);
  });

  it('parses remote tool request envelope', () => {
    const request = remoteHost.parseRemoteToolRequest({
      version: remoteHost.REMOTE_TOOL_CONTRACT_VERSION,
      requestId: 'req_1',
      toolName: 'get_resource',
      scope: { userId: 'u_1', deviceId: 'd_1' },
      args: { resource: 'products', value: 'PRD-001' },
    });

    expect(request).toEqual({
      version: remoteHost.REMOTE_TOOL_CONTRACT_VERSION,
      requestId: 'req_1',
      toolName: 'get_resource',
      scope: { userId: 'u_1', deviceId: 'd_1' },
      args: { resource: 'products', value: 'PRD-001' },
    });
  });

  it('rejects request with unsupported version', () => {
    const parsed = remoteHost.safeParseRemoteToolRequest({
      version: '2099-01-01',
      requestId: 'req_1',
      toolName: 'get_resource',
      scope: { userId: 'u_1' },
      args: {},
    });

    expect(parsed.success).toBe(false);
  });

  it('builds a remote tool request payload', () => {
    const request = remoteHost.buildRemoteToolRequest({
      requestId: 'req_2',
      toolName: 'list_resource',
      scope: { userId: 'u_2' },
      args: { resource: 'products' },
    });

    expect(request.version).toBe(remoteHost.REMOTE_TOOL_CONTRACT_VERSION);
    expect(request.requestId).toBe('req_2');
    expect(request.toolName).toBe('list_resource');
    expect(request.scope).toEqual({ userId: 'u_2' });
    expect(request.args).toEqual({ resource: 'products' });
  });

  it('maps tool handler result into remote response', () => {
    const success = remoteHost.mapToolHandlerResultToRemoteToolResponse({
      ok: true,
      message: 'ok',
      data: { id: 'x' },
    });

    expect(remoteHost.RemoteToolResponseSchema.safeParse(success).success).toBe(true);
    expect(success).toEqual({ ok: true, message: 'ok', data: { id: 'x' } });

    const failure = remoteHost.mapToolHandlerResultToRemoteToolResponse(
      {
        ok: false,
        message: 'not found',
        data: null,
      },
      { errorCode: 'resource_not_found', retriable: false },
    );

    expect(remoteHost.RemoteToolResponseSchema.safeParse(failure).success).toBe(true);
    expect(failure).toEqual({
      ok: false,
      message: 'not found',
      error: { code: 'resource_not_found', retriable: false },
    });
  });

  it('re-exports remote host module from root index', () => {
    expect((rootModule as any).REMOTE_TOOL_CONTRACT_VERSION).toBe(
      remoteHost.REMOTE_TOOL_CONTRACT_VERSION,
    );
    expect(typeof (rootModule as any).parseRemoteToolRequest).toBe('function');
  });
});

describe('remote_host defaults', () => {
  it('safeParse succeeds for valid request', () => {
    const parsed = remoteHost.safeParseRemoteToolRequest({
      version: remoteHost.REMOTE_TOOL_CONTRACT_VERSION,
      requestId: 'req_ok',
      toolName: 'count_resources',
      scope: { userId: 'u_ok' },
      args: { resource: 'products' },
    });

    expect(parsed.success).toBe(true);
  });

  it('defaults args to {} when omitted', () => {
    const request = remoteHost.buildRemoteToolRequest({
      requestId: 'req_3',
      toolName: 'track_resource',
      scope: { userId: 'u_3' },
    });

    expect(request.args).toEqual({});
  });

  it('defaults success data to {} when null', () => {
    const response = remoteHost.mapToolHandlerResultToRemoteToolResponse({
      ok: true,
      message: 'ok',
      data: null as any,
    });

    expect(response).toEqual({ ok: true, message: 'ok', data: {} });
  });

  it('defaults failure code and retriable when options are omitted', () => {
    const response = remoteHost.mapToolHandlerResultToRemoteToolResponse({
      ok: false,
      message: 'failed',
      data: null as any,
    });

    expect(response).toEqual({
      ok: false,
      message: 'failed',
      error: { code: 'tool_business_error', retriable: false },
    });
  });
});
