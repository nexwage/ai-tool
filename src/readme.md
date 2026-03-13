# AI Packages: Builders and Handlers

Package npm: `@nexwage/ai-tool`

Install:

```bash
npm install @nexwage/ai-tool zod
```

Import dari root package:

```ts
import { buildGetResourceTool, createGetResourceHandler } from '@nexwage/ai-tool';
```

Import yang direkomendasikan untuk bundle lebih kecil:

```ts
import { buildGetResourceTool, createGetResourceHandler } from '@nexwage/ai-tool/get_resource';
```

Catatan:
- Gunakan subpath import jika hanya butuh satu tool/module.
- Root import `@nexwage/ai-tool` tetap didukung, tetapi bisa membuat bundler menarik lebih banyak code.
- Subpath yang tersedia: `get_resource`, `list_resource`, `create_resource`, `update_resource`, `delete_resource`, `search_resources`, `count_resources`, `track_resource`, `update_resource_status`.

Tujuan folder ini:
- `builder.ts`: membangun JSON tool definition (untuk dikirim ke LLM).
- `parser.ts`: parse + validasi argumen dari function call LLM.
- `handler.ts`: wrapper eksekusi nyata (DB/API/host lain) via `executor`.

## 1) Cara isi builder (contoh real)

### get_resource
```ts
import { buildGetResourceTool } from '@/ai/packages/get_resource';

const tool = buildGetResourceTool({
  description: 'Get one active product/service by id, code, or exact name.',
  parameters: {
    type: 'object',
    properties: {
      resource: { type: 'string', description: 'Table/resource name. Example: products' },
      value: { type: 'string', description: 'Unique selector value (id/code/name)' },
      issuer: { type: 'string', description: 'Caller identity for audit logs' },
    },
    required: ['resource', 'value'],
  },
});
```

### list_resource
```ts
import { buildListResourceTool } from '@/ai/packages/list_resource';

const tool = buildListResourceTool({
  description: 'List resources with optional filter expression and paging.',
  parameters: {
    type: 'object',
    properties: {
      resource: { type: 'string', description: 'Resource name. Example: products' },
      filters: { type: 'string', description: 'Filter expression, example: status=active' },
      fieldsCsv: { type: 'string', description: 'Selected fields CSV, example: id,code,name,price' },
      page: { type: 'number', description: 'Page number' },
      limit: { type: 'number', description: 'Page size' },
      sortBy: { type: 'string', description: 'Sort field' },
      sortOrder: { type: 'string', description: 'asc|desc', enum: ['asc', 'desc'] },
      issuer: { type: 'string', description: 'Caller identity for audit logs' },
    },
    required: ['resource'],
  },
});
```

### create_resource
```ts
import { buildCreateResourceTool } from '@/ai/packages/create_resource';

const tool = buildCreateResourceTool({
  description: 'Create one record in requested resource.',
  parameters: {
    type: 'object',
    properties: {
      resource: { type: 'string', description: 'Resource name. Example: products' },
      payload: {
        type: 'object',
        description:
          'Record payload/body. Example: {"code":"PRD-001","name":"Oli Mesin Full Synthetic","price":95000,"stock":45,"isActive":true}',
      },
      issuer: { type: 'string', description: 'Caller identity for audit logs' },
    },
    required: ['resource', 'payload'],
  },
});
```

### update_resource
```ts
import { buildUpdateResourceTool } from '@/ai/packages/update_resource';

const tool = buildUpdateResourceTool({
  description: 'Update one record by selector value.',
});
```

### delete_resource
```ts
import { buildDeleteResourceTool } from '@/ai/packages/delete_resource';

const tool = buildDeleteResourceTool({
  description: 'Delete one record by selector value.',
});
```

### search_resources
```ts
import { buildSearchResourcesTool } from '@/ai/packages/search_resources';

const tool = buildSearchResourcesTool({
  description: 'Search resources using text query + optional filter expression.',
});
```

### count_resources
```ts
import { buildCountResourcesTool } from '@/ai/packages/count_resources';

const tool = buildCountResourcesTool({
  description: 'Count records with optional filter expression.',
});
```

### track_resource
```ts
import { buildTrackResourceTool } from '@/ai/packages/track_resource';

const tool = buildTrackResourceTool({
  description: 'Track one resource lifecycle by selector value.',
});
```

### update_resource_status
```ts
import { buildUpdateResourceStatusTool } from '@/ai/packages/update_resource_status';

const tool = buildUpdateResourceStatusTool({
  description: 'Update status field for one resource record.',
});
```

## 2) Cara pakai handler (contoh real)

Contoh `get_resource` dengan executor nyata (DB/API).

```ts
import { createGetResourceHandler } from '@/ai/packages/get_resource';

const handler = createGetResourceHandler(async (args) => {
  // Contoh nyata: ganti ke repository/API call
  // return await productRepository.findByCodeOrName(args.resource, args.value);
  return {
    id: 'p-1',
    code: 'OLI-001',
    name: 'Oli Mesin Full Synthetic',
    resource: args.resource,
  };
});

const result = await handler({
  resource: 'products',
  value: 'OLI-001',
  issuer: 'crm-worker',
});

// result = { ok, message, data }
```

Pattern handler lain sama:
- parse + validate input dari LLM
- panggil executor (sumber data real)
- kembalikan `{ ok, message, data }`

## 3) Catatan LLM-friendly

- Hindari nested object pada argumen tool, kecuali `payload` di `create_resource`/`update_resource`.
- Untuk filter kompleks, kirim sebagai string expression di field `filters`.
- Selalu isi `description` tool spesifik domain tenant agar routing LLM lebih akurat.

## 4) Tips saat data kosong (agar AI klarifikasi)

Jika data tidak ditemukan/kosong, kembalikan response handler dengan deskripsi yang memberi konteks tabel/data agar AI bisa bertanya klarifikasi yang tepat ke user.

Contoh:

```json
{
  "ok": false,
  "message": "Resource not found.",
  "data": {
    "resource": "products",
    "description": "Table products berisi katalog produk aktif. Kolom umum: id, code, name, price, stock, isActive.",
    "hint": "Minta user sebutkan kode produk atau nama produk yang lebih spesifik."
  }
}
```

Dengan pola ini, AI bisa lanjut klarifikasi seperti:
- meminta kode/id produk
- meminta nama produk yang lebih spesifik
- menawarkan daftar produk relevan jika user setuju
