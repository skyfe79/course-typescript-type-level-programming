import { ScriptTarget } from "typescript/ast";
import { createFileSystemLayer, createFileSystemWithLib } from "typescript/fs";
import { API } from "typescript/sync";
import { resolve } from "node:path";

const fileName = resolve("snapshot-example.ts");

using api = new API();
using before = api.createSnapshot({
  fileSystem: createFileSystemWithLib([
    [fileName, 'export const answer: number = "forty-two";'],
  ]),
  createPrograms: [
    {
      rootFiles: [fileName],
      compilerOptions: {
        strict: true,
        noEmit: true,
        target: ScriptTarget.ES2022,
      },
    },
  ],
});

using beforeProgram = before.operation.createdPrograms[0];
console.log("before:", beforeProgram.getSemanticDiagnostics().length);

using after = before.update({
  fileSystem: createFileSystemLayer([
    [fileName, "export const answer: number = 42;"],
  ]),
  ensurePrograms: [beforeProgram.id],
});

using afterProgram = after.getProgram(beforeProgram.id);
if (!afterProgram) {
  throw new Error("The updated program was not found.");
}

console.log("after:", afterProgram.getSemanticDiagnostics().length);
console.log("before again:", beforeProgram.getSemanticDiagnostics().length);
