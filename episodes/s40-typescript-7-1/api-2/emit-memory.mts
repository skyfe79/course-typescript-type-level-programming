import { API, ModuleKind, ModuleResolutionKind } from "typescript/sync";
import { createFileSystemWithLib } from "typescript/fs";
import { ScriptTarget } from "typescript/ast";

using api = new API();
using snapshot = api.createSnapshot({
  fileSystem: createFileSystemWithLib([
    ["/v/main.ts", 'import { greeting } from "./generated.js";\nexport const message: string = greeting;'],
    ["/v/generated.ts", 'export const greeting = "Hello from memory!";'],
  ]),
  createPrograms: [
    {
      rootFiles: ["/v/main.ts"],
      compilerOptions: {
        strict: true,
        module: ModuleKind.ESNext,
        moduleResolution: ModuleResolutionKind.Bundler,
        target: ScriptTarget.ES2022,
      },
    },
  ],
});
using program = snapshot.operation.createdPrograms[0];

for (const [name, output] of program.emitToString().outputFiles) {
  console.log(name, "=>", JSON.stringify(output.text));
}
