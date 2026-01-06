import fs from "fs";
import path from "path";
import tokens from "../styles/tokens.source.json" with { type: "json" };

const outputPath = path.resolve("src/styles/tokens/tokens.css");

function toKebabCase(str) {
  return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

let css = ":root {\n";

for (const [group, values] of Object.entries(tokens)) {
  const groupName = toKebabCase(group);

  for (const [key, value] of Object.entries(values)) {
    css += `  --${groupName}-${key}: ${value};\n`;
  }
}

css += "}\n";

fs.writeFileSync(outputPath, css);

console.log("✔ tokens.css successfully generated in the expected format");
