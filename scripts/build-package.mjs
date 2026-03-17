import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { build as esbuild } from "esbuild";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, "..");
const distDir = resolve(rootDir, "dist");
const readmeSource = resolve(rootDir, "src", "readme.md");
const readmeTarget = resolve(rootDir, "README.md");
const entryPoints = {
  index: resolve(rootDir, "src", "index.ts"),
  "count_resources/index": resolve(rootDir, "src", "count_resources", "index.ts"),
  "create_resource/index": resolve(rootDir, "src", "create_resource", "index.ts"),
  "delete_resource/index": resolve(rootDir, "src", "delete_resource", "index.ts"),
  "get_resource/index": resolve(rootDir, "src", "get_resource", "index.ts"),
  "list_resource/index": resolve(rootDir, "src", "list_resource", "index.ts"),
  "search_resources/index": resolve(rootDir, "src", "search_resources", "index.ts"),
  "track_resource/index": resolve(rootDir, "src", "track_resource", "index.ts"),
  "update_resource/index": resolve(rootDir, "src", "update_resource", "index.ts"),
  "update_resource_status/index": resolve(rootDir, "src", "update_resource_status", "index.ts"),
  "remote_host/index": resolve(rootDir, "src", "remote_host", "index.ts"),
};

const action = process.argv[2] ?? "build";

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: rootDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function clean() {
  rmSync(distDir, { recursive: true, force: true });
}

function syncReadme() {
  const readme = readFileSync(readmeSource, "utf8");
  writeFileSync(readmeTarget, readme);
}

async function buildJavaScript() {
  const shared = {
    entryPoints,
    bundle: true,
    splitting: true,
    sourcemap: false,
    minify: false,
    platform: "node",
    target: "node18",
    outdir: distDir,
    external: ["zod"],
    logLevel: "silent",
  };

  await esbuild({
    ...shared,
    format: "esm",
    outExtension: { ".js": ".mjs" },
  });

  await esbuild({
    ...shared,
    format: "cjs",
    splitting: false,
  });
}

async function buildPackage() {
  clean();
  mkdirSync(distDir, { recursive: true });
  syncReadme();
  await buildJavaScript();
  run("npx", ["tsc", "-p", "tsconfig.types.json"]);
}

async function verify() {
  await buildPackage();

  if (!existsSync(resolve(distDir, "index.js"))) {
    console.error("Build failed: dist/index.js was not generated.");
    process.exit(1);
  }

  if (!existsSync(resolve(distDir, "index.mjs"))) {
    console.error("Build failed: dist/index.mjs was not generated.");
    process.exit(1);
  }

  if (!existsSync(resolve(distDir, "index.d.ts"))) {
    console.error("Build failed: dist/index.d.ts was not generated.");
    process.exit(1);
  }

  cpSync(readmeSource, readmeTarget);
}

async function main() {
  switch (action) {
    case "clean":
      clean();
      break;
    case "build":
      await buildPackage();
      break;
    case "verify":
      await verify();
      break;
    default:
      console.error(`Unknown action: ${action}`);
      process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
