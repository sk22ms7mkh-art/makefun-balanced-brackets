import { readFileSync, writeSync } from "node:fs";
const text = readFileSync(0, "utf8");
if (text.length === 0) process.exit(0);
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const close: Record<string,string> = {")":"(", "]":"[", "}":"{"};
const out: string[] = [];
for (const line of lines) {
  const stack: string[] = [];
  let ok = true;
  for (const ch of line) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (ch in close) {
      if (stack.pop() !== close[ch]) { ok = false; break; }
    }
  }
  out.push(ok && stack.length === 0 ? "true" : "false");
}
writeSync(1, out.join("\n") + "\n");
