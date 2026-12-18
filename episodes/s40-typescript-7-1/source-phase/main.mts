import source LogAdd from "./log-add.wasm";

const again = await import.source("./log-add.wasm");
console.log("same source:", LogAdd === again);
console.log(WebAssembly.Module.imports(LogAdd));

const first = await WebAssembly.instantiate(LogAdd, {
  env: { log: (n: number) => console.log("first log:", n) },
});
const second = await WebAssembly.instantiate(LogAdd, {
  env: { log: (n: number) => console.log("second log:", n) },
});

const add1 = first.exports.add as (a: number, b: number) => number;
const add2 = second.exports.add as (a: number, b: number) => number;
console.log(add1(2, 3));
console.log(add2(10, 20));
console.log("same instance:", first === second);
