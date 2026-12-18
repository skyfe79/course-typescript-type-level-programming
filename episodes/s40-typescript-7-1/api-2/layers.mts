import { ScriptTarget } from "typescript/ast";
import { createFileSystemFromSnapshot, createFileSystemLayer, createFileSystemWithLib } from "typescript/fs";
import { API, ModuleKind, ModuleResolutionKind } from "typescript/sync";

const mainFile = "/v/main.ts";
const generatedFile = "/v/generated.ts";

using api = new API();
using base = api.createSnapshot({
  fileSystem: createFileSystemWithLib([
    [mainFile, 'import { greeting } from "./generated.js";\nexport const message: string = greeting;'],
    [generatedFile, 'export const greeting = "Hello from memory!";'],
  ]),
  createPrograms: [
    {
      rootFiles: [mainFile],
      compilerOptions: {
        strict: true,
        noEmit: true,
        module: ModuleKind.ESNext,
        moduleResolution: ModuleResolutionKind.Bundler,
        target: ScriptTarget.ES2022,
      },
    },
  ],
});
using baseProgram = base.operation.createdPrograms[0];
const show = (label: string, diagnostics: readonly { code: number }[]) => {
  const codes = diagnostics.map((diagnostic) => diagnostic.code);
  console.log([label, diagnostics.length, ...codes].join(" "));
};
show("base:", baseProgram.getSemanticDiagnostics());

using removed = base.update({
  fileSystem: createFileSystemLayer([], { removedPaths: [generatedFile] }),
  ensurePrograms: [baseProgram.id],
});
using removedProgram = removed.getProgram(baseProgram.id);
if (!removedProgram) {
  throw new Error("The updated program was not found.");
}
show("removed:", removedProgram.getSemanticDiagnostics());

using changed = base.update({
  fileSystem: createFileSystemLayer([[generatedFile, "export const greeting = 42;"]]),
  ensurePrograms: [baseProgram.id],
});
using changedProgram = changed.getProgram(baseProgram.id);
if (!changedProgram) {
  throw new Error("The updated program was not found.");
}
show("changed:", changedProgram.getSemanticDiagnostics());

using carried = changed.update({
  fileSystem: createFileSystemFromSnapshot(changed, createFileSystemLayer([
    [mainFile, 'import { greeting } from "./generated.js";\nexport const message: number = greeting;'],
  ])),
  ensurePrograms: [baseProgram.id],
});
using carriedProgram = carried.getProgram(baseProgram.id);
if (!carriedProgram) {
  throw new Error("The updated program was not found.");
}
show("carried:", carriedProgram.getSemanticDiagnostics());
console.log("same id:", carriedProgram.id === baseProgram.id);
