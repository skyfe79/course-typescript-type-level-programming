import { readFileSync } from "node:fs";

const lines = readFileSync(new URL("./rpc.log", import.meta.url), "utf8").split("\n");

for (const line of lines) {
  const match = /\] (send|receive): (\{.*\})$/.exec(line);
  if (!match) { continue; }
  const message = JSON.parse(match[2]);
  if (match[1] === "send") {
    console.log(`tsc -> mapper  ${message.id} ${message.method}`);
  } else if (message.result === null) {
    console.log(`mapper -> tsc  ${message.id} null`);
  } else {
    const keys = Object.keys(message.result).join(", ");
    const result = keys ? `{ ${keys} }` : "{ }";
    console.log(`mapper -> tsc  ${message.id} ${result}`);
  }
}
