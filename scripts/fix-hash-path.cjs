const fs = require("fs");

const linkRoot = process.env.AML_LINK_ROOT || "";
const realRoot = process.env.AML_REAL_ROOT || "";

function clean(value) {
  if (typeof value !== "string") return value;
  let next = value.includes("\0") ? value.replaceAll("\0", "") : value;
  if (linkRoot && realRoot) {
    const lower = next.toLowerCase();
    const real = realRoot.toLowerCase();
    if (lower === real || lower.startsWith(real + "\\") || lower.startsWith(real + "/")) {
      next = linkRoot + next.slice(realRoot.length);
    }
  }
  return next;
}

const names = [
  "access","accessSync","appendFile","appendFileSync","copyFile","copyFileSync",
  "existsSync","lstat","lstatSync","mkdir","mkdirSync","open","openSync",
  "opendir","opendirSync","readdir","readdirSync","readFile","readFileSync",
  "rm","rmSync","stat","statSync","unlink","unlinkSync","watch","writeFile","writeFileSync",
];

for (const name of names) {
  const original = fs[name];
  if (typeof original !== "function") continue;
  fs[name] = function patched(filePath, ...args) {
    return original.call(this, clean(filePath), ...args);
  };
}

const nativeRealpathSync = fs.realpathSync.native || fs.realpathSync;
function patchedRealpathSync(filePath, options) {
  return clean(nativeRealpathSync.call(fs, clean(filePath), options));
}
patchedRealpathSync.native = patchedRealpathSync;
fs.realpathSync = patchedRealpathSync;

const realpath = fs.realpath;
fs.realpath = function patched(filePath, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = undefined;
  }
  return realpath.call(fs, clean(filePath), options, (error, result) => {
    callback(error, typeof result === "string" ? clean(result) : result);
  });
};
fs.realpath.native = patchedRealpathSync;

for (const name of names) {
  const original = fs.promises[name];
  if (typeof original !== "function") continue;
  fs.promises[name] = function patched(filePath, ...args) {
    return original.call(this, clean(filePath), ...args);
  };
}

if (typeof fs.promises.realpath === "function") {
  const original = fs.promises.realpath;
  fs.promises.realpath = async function patched(filePath, ...args) {
    return clean(await original.call(this, clean(filePath), ...args));
  };
}
