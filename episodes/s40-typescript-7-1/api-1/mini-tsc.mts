import { API, formatDiagnosticsWithColorAndContext, type Diagnostic } from "typescript/sync";

using api = new API();
const reportErrors = (diagnostics: readonly Diagnostic[]) => {
  console.log(formatDiagnosticsWithColorAndContext(diagnostics, api));
};

const commandLineArgs = process.argv.slice(2);
const parsedCommandLine = api.parseCommandLine(commandLineArgs);
if (parsedCommandLine.errors.length > 0) {
  reportErrors(parsedCommandLine.errors);
  process.exit(1);
}

using program = api.createProgram(parsedCommandLine.fileNames, parsedCommandLine.options);

const diagnostics = [
  ...program.getGlobalDiagnostics(),
  ...program.getProgramDiagnostics(),
  ...program.getSyntacticDiagnostics(),
  ...program.getSemanticDiagnostics(),
];
if (diagnostics.length > 0) {
  reportErrors(diagnostics);
}

const emitResult = program.emit();
if (emitResult.diagnostics.length > 0) {
  reportErrors(emitResult.diagnostics);
}
