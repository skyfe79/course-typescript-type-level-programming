import { SyntaxKind, type Node } from "typescript/ast";
import { isExpression } from "typescript/ast/is";
import { API } from "typescript/sync";
import { resolve } from "node:path";

const fileName = resolve(process.argv[2]);

using api = new API();
using program = api.createProgram([fileName], { strict: true, noEmit: true });
const sourceFile = program.getSourceFile(fileName);
if (!sourceFile) {
  throw new Error(`not found: ${fileName}`);
}

let count = 0;
const visit = (node: Node): void => {
  if (isExpression(node)) {
    count += 1;
    const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
    console.log(`${line + 1}:${character + 1} ${SyntaxKind[node.kind]} ${node.getText(sourceFile)}`);
  }
  node.forEachChild(visit);
};
sourceFile.forEachChild(visit);
console.log(`expressions: ${count}`);
