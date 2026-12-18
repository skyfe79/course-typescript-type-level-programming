import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

registerHooks({
  load(url, context, nextLoad) {
    const type = context.importAttributes.type;
    if (type === "text") {
      const text = readFileSync(fileURLToPath(url), "utf8");
      return { format: "module", source: `export default ${JSON.stringify(text)};`, shortCircuit: true };
    }
    if (type === "bytes") {
      const bytes = [...readFileSync(fileURLToPath(url))];
      return { format: "module", source: `export default new Uint8Array(${JSON.stringify(bytes)});`, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
