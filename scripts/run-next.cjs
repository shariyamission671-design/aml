const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

require("./apply-hash-fix.cjs");

const projectRoot = path.resolve(__dirname, "..");
const command = process.argv[2] || "dev";

function runNext(cwd, extraArgs) {
  const nextBin = path.join(cwd, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, extraArgs.concat([nextBin, command]), {
    cwd,
    stdio: "inherit",
    env: process.env,
  });
  child.on("exit", (code) => process.exit(code ?? 1));
}

if (process.platform !== "win32" || process.env.VERCEL) {
  runNext(projectRoot, []);
  return;
}

const linkRoot = path.join(process.env.LOCALAPPDATA || "", "aml-web");

function ensureJunction() {
  if (fs.existsSync(linkRoot)) {
    try {
      const native = fs.realpathSync.native || fs.realpathSync;
      if (native(linkRoot).toLowerCase() === projectRoot.toLowerCase()) return;
    } catch {}
    try { fs.rmSync(linkRoot, { recursive: true, force: true }); } catch {
      execFileSync("cmd.exe", ["/d", "/c", "rmdir", linkRoot], { stdio: "ignore" });
    }
  }
  execFileSync("cmd.exe", ["/d", "/c", "mklink", "/J", linkRoot, projectRoot], { stdio: "inherit" });
}

ensureJunction();

const preload = path.join(process.env.SystemRoot || "C:\\Windows", "Temp", "aml-fix-hash-path.cjs");
fs.copyFileSync(path.join(__dirname, "fix-hash-path.cjs"), preload);

const nextBin = path.join(linkRoot, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, ["--require", preload, nextBin, command], {
  cwd: linkRoot,
  stdio: "inherit",
  env: {
    ...process.env,
    AML_LINK_ROOT: linkRoot,
    AML_REAL_ROOT: projectRoot,
    NODE_OPTIONS: [`--require ${preload}`, process.env.NODE_OPTIONS].filter(Boolean).join(" "),
  },
});

child.on("exit", (code) => process.exit(code ?? 1));
