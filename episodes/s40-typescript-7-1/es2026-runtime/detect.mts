const checks = {
  "Promise.allKeyed": typeof Promise.allKeyed === "function",
  "Iterator.zip": typeof Iterator.zip === "function",
  "Iterator.prototype.chunks": typeof Iterator.prototype.chunks === "function",
};

for (const [name, present] of Object.entries(checks)) {
  console.log(`${name}: ${present}`);
}

function zipPairs<A, B>(left: readonly A[], right: readonly B[]): [A, B][] {
  if (typeof Iterator.zip === "function") {
    return [...Iterator.zip([left, right])] as [A, B][];
  }
  const length = Math.min(left.length, right.length);
  return Array.from({ length }, (_, index) => [left[index], right[index]]);
}

console.log(JSON.stringify(zipPairs([1, 2, 3], ["a", "b", "c"])));
