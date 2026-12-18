import readme from "./README.md" with { type: "text" };
import data from "./data.bin" with { type: "bytes" };

console.log(readme.trim(), data.length, data instanceof Uint8Array);
