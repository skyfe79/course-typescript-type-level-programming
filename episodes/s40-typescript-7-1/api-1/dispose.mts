import { API } from "typescript/sync";
import { resolve } from "node:path";

const fileName = resolve(process.argv[2]);

const api = new API();
const program = api.createProgram([fileName], { strict: true, noEmit: true });
try {
  console.log("semantic:", program.getSemanticDiagnostics().length);
} finally {
  program.dispose();
}

try {
  program.getSemanticDiagnostics();
} catch (error) {
  console.log("after dispose:", (error as Error).message);
}

api.close();

try {
  api.createProgram([fileName], { noEmit: true });
} catch (error) {
  console.log("after close:", (error as Error).message);
}
