import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const page = new URL("../index.html", import.meta.url);
const port = process.env.PORT ?? 3000;

createServer(async (req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(await readFile(page));
}).listen(port, () => {
  console.log(`http://localhost:${port}`);
});
