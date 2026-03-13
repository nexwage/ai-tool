import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, "..");
const distDir = resolve(rootDir, "dist");
const readmeSource = resolve(rootDir, "src", "readme.md");
const readmeTarget = resolve(rootDir, "README.md");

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

function build() {
  clean();
  mkdirSync(distDir, { recursive: true });
  syncReadme();
  run("npx", ["tsc", "-p", "tsconfig.build.json"]);
}

function verify() {
  build();

  if (!existsSync(resolve(distDir, "index.js"))) {
    console.error("Build failed: dist/index.js was not generated.");
    process.exit(1);
  }

  if (!existsSync(resolve(distDir, "index.d.ts"))) {
    console.error("Build failed: dist/index.d.ts was not generated.");
    process.exit(1);
  }

  cpSync(readmeSource, readmeTarget);
}

switch (action) {
  case "clean":
    clean();
    break;
  case "build":
    build();
    break;
  case "verify":
    verify();
    break;
  default:
    console.error(`Unknown action: ${action}`);
    process.exit(1);
}
