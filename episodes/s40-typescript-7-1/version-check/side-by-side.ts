type Release = { name: string; version: string };

function describe(release: Release): string {
  return `${release.name}@${release.version}`;
}

console.log(describe({ name: "typescript", version: "7.1.2" }));

export {};
