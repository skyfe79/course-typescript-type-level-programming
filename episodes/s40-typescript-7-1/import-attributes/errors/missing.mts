import readme from "../README.md" with { type: "text" };
import notes from "../README.md";
import ghost from "../nothing.md" with { type: "text" };

console.log(readme.length, notes, ghost.length);
