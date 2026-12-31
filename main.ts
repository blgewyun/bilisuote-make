import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const posts: string[] = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));

for (const [index, url] of posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}
