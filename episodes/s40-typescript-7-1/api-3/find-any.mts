import { API, TypeFlags } from "typescript/sync";
import type { Node } from "typescript/ast";
import { isExpression, isVariableDeclaration } from "typescript/ast/is";
import { resolve } from "node:path";

const fileName = resolve(process.argv[2]);

using api = new API();
using program = api.createProgram([fileName], { strict: true, noEmit: true });
const checker = program.getProject().checker;
const sourceFile = program.getSourceFile(fileName);
if (!sourceFile) {
  throw new Error(`not found: ${fileName}`);
}

const isDeclarationName = (node: Node): boolean =>
  isVariableDeclaration(node.parent) && node.parent.name === node;

const found: string[] = [];
const visit = (node: Node): void => {
  if (isExpression(node) && !isDeclarationName(node)) {
    const type = checker.getTypeAtLocation(node);
    if (!type.isErrorType() && (type.flags & TypeFlags.Any) !== 0) {
      const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
      found.push(`${line + 1}:${character + 1} ${node.getText(sourceFile)}`);
      return;
    }
  }
  node.forEachChild(visit);
};
sourceFile.forEachChild(visit);

for (const entry of found) {
  console.log(entry);
}
console.log(`any expressions: ${found.length}`);
