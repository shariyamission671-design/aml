const fs = require("fs");
const path = require("path");

const slash = "\\";
const nul = `${slash}0`;
const escapeSnippet =
  `if(/^[A-Za-z]:[${slash}${slash}/]/.test(v)&&v.includes("#")){` +
  `const q=v.indexOf("?");` +
  `const before=q===-1?v:v.slice(0,q);` +
  `const after=q===-1?"":v.slice(q);` +
  `const sep=Math.max(before.lastIndexOf("${slash}${slash}"),before.lastIndexOf("/"));` +
  `if(sep!==-1){v=before.slice(0,sep+1).replace(/(^|[^${nul}])#/g,"$1${nul}#")+before.slice(sep+1)+after}` +
  `}`;

function patchEnhancedResolve() {
  const file = path.join(__dirname, "..", "node_modules", "enhanced-resolve", "lib", "util", "identifier.js");
  if (!fs.existsSync(file)) return;
  let source = fs.readFileSync(file, "utf8");
  if (source.includes("Escape # that appear only in the directory")) return;
  const needle = "\tif (isFileURL(identifier)) {\n\t\tidentifier = fileURLToPath(identifier);\n\t}\n\n\tconst firstEscape = identifier.indexOf(\"\\0\");";
  const insert =
    "\tif (isFileURL(identifier)) {\n" +
    "\t\tidentifier = fileURLToPath(identifier);\n" +
    "\t}\n\n" +
    "\t// Escape # that appear only in the directory part of a Windows path.\n" +
    "\tif (/^[A-Za-z]:[\\\\/]/.test(identifier) && identifier.includes(\"#\")) {\n" +
    "\t\tconst q = identifier.indexOf(\"?\");\n" +
    "\t\tconst before = q === -1 ? identifier : identifier.slice(0, q);\n" +
    "\t\tconst after = q === -1 ? \"\" : identifier.slice(q);\n" +
    "\t\tconst sep = Math.max(before.lastIndexOf(\"\\\\\"), before.lastIndexOf(\"/\"));\n" +
    "\t\tif (sep !== -1) {\n" +
    "\t\t\tidentifier =\n" +
    "\t\t\t\tbefore.slice(0, sep + 1).replace(/(^|[^\\0])#/g, \"$1\\0#\") +\n" +
    "\t\t\t\tbefore.slice(sep + 1) +\n" +
    "\t\t\t\tafter;\n" +
    "\t\t}\n" +
    "\t}\n\n" +
    "\tconst firstEscape = identifier.indexOf(\"\\0\");";
  if (!source.includes(needle)) {
    console.warn("enhanced-resolve parser shape changed; skipped");
    return;
  }
  fs.writeFileSync(file, source.replace(needle, insert));
  console.log("patched enhanced-resolve");
}

function patchWebpackBundle() {
  const file = path.join(__dirname, "..", "node_modules", "next", "dist", "compiled", "webpack", "bundle5.js");
  const source = fs.readFileSync(file, "utf8");
  if (source.includes(escapeSnippet)) {
    console.log("webpack parser already patched");
    return;
  }
  const original =
    `function parseIdentifier(v){const P=I.exec(v);if(!P)return null;return[P[1].replace(/${nul}(.)/g,"$1"),P[2]?P[2].replace(/${nul}(.)/g,"$1"):"",P[3]||""]}`;
  const patched =
    `function parseIdentifier(v){${escapeSnippet}const P=I.exec(v);if(!P)return null;return[P[1].replace(/${nul}(.)/g,"$1"),P[2]?P[2].replace(/${nul}(.)/g,"$1"):"",P[3]||""]}`;
  if (!source.includes(original)) {
    console.error("Could not find webpack parseIdentifier to patch");
    process.exit(1);
  }
  fs.writeFileSync(file, source.replace(original, patched));
  console.log("patched webpack path parser");
}

patchEnhancedResolve();
patchWebpackBundle();
