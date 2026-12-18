let buffer = Buffer.alloc(0);

process.stdin.on("data", (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  for (;;) {
    const headerEnd = buffer.indexOf("\r\n\r\n");
    if (headerEnd === -1) return;
    const header = buffer.subarray(0, headerEnd).toString("ascii");
    const length = Number(/Content-Length:\s*(\d+)/i.exec(header)[1]);
    const bodyStart = headerEnd + 4;
    if (buffer.length < bodyStart + length) return;
    const request = JSON.parse(buffer.subarray(bodyStart, bodyStart + length).toString("utf8"));
    buffer = buffer.subarray(bodyStart + length);
    if (request.id !== undefined) {
      respond(request.id, handle(request.method, request.params));
    }
  }
});

function handle(method, params) {
  switch (method) {
    case "initialize":
      return { positionEncoding: "utf-16", diagnosticSource: "mdts" };
    case "openProject":
      return {};
    case "closeProject":
      return null;
    case "transform":
      return transform(params.content);
  }
}

function transform(content) {
  const fence = /^```ts\n([\s\S]*?)^```$/gm;
  let text = "";
  const mappings = [];
  for (let m; (m = fence.exec(content)); ) {
    const code = m[1];
    const originalStart = m.index + m[0].indexOf("\n") + 1;
    mappings.push([text.length, code.length, originalStart, code.length, 0]);
    text += code + "\n";
  }
  return { text: text + "export {};\n", extension: ".ts", mappings };
}

function respond(id, result) {
  const payload = Buffer.from(JSON.stringify({ jsonrpc: "2.0", id, result }));
  process.stdout.write(`Content-Length: ${payload.length}\r\n\r\n`);
  process.stdout.write(payload);
}
