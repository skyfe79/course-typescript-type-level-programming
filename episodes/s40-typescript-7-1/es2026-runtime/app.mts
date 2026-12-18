function attempt(label: string, action: () => unknown): void {
  try {
    console.log(`${label}: ${String(action())}`);
  } catch (error) {
    const message = Error.isError(error) ? `${error.name}: ${error.message}` : String(error);
    console.log(`${label}: ${message}`);
  }
}

const counts = new Map<string, number>();

attempt("getOrInsert", () => counts.getOrInsert("apple", 0));
attempt("Iterator.concat", () => [...Iterator.concat([1, 2], [3])].join(","));
attempt("Math.sumPrecise", () => Math.sumPrecise([0.1, 0.2, 0.3]));
attempt("toHex", () => new Uint8Array([255]).toHex());
attempt("Error.isError", () => Error.isError(new TypeError("x")));
