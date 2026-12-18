import data from "./data.bin" with { type: "bytes" };

console.log(data.length, data instanceof Uint8Array);
