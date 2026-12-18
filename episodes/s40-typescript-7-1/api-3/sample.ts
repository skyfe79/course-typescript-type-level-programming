declare function loadConfig(): any;

const config = loadConfig();
const port: number = config.port;
const parsed = JSON.parse("{}");
const names = ["a", "b"].map((n) => n.toUpperCase());

export { port, parsed, names };
