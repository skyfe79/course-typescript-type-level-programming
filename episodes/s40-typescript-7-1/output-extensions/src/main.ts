import { x } from "./a.ts";
import "../docs/guide.md";

const name: string = process.argv[2] ?? "guide";

export async function load() {
  return import(`../docs/${name}.md`);
}

console.log(x);
