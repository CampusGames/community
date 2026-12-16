import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  lstatSync,
} from "node:fs";
import { catalog, checkEntry } from "./catalog.js";

const entries = [];
for (const kind of ["map", "mode"]) {
  const root = "entries/" + kind + "s";
  for (const name of readdirSync(root, { recursive: true }).sort()) {
    const file = root + "/" + name;
    const stat = lstatSync(file);
    if (stat.isDirectory() || name === ".gitkeep") continue;
    if (!stat.isFile() || stat.size > 8192 || !name.endsWith(".json"))
      throw Error("只接收小型 JSON 登记文件 " + name);
    const entry = checkEntry(JSON.parse(readFileSync(file, "utf8")));
    if (entry.kind !== kind || name !== entry.owner + "/" + entry.id + ".json")
      throw Error("作品登记路径不匹配 " + file);
    entries.push(entry);
  }
}
const data = { apiVersion: 1, entries: catalog(entries) };
if (!process.argv.includes("--check")) {
  mkdirSync("dist", { recursive: true });
  writeFileSync("dist/catalog.json", JSON.stringify(data, null, 2) + "\n");
}
console.log("通过检查，共 " + entries.length + " 件社区作品");
