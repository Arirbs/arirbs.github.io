import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const root = resolve("dist");
if (!(await stat(join(root, "index.html")).catch(() => undefined))?.isFile()) {
  throw new Error("Execute npm run build antes de iniciar a prévia.");
}

const mimeTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";
const indexable = process.argv.includes("--audit");

createServer(async (request, response) => {
  if (!indexable) response.setHeader("X-Robots-Tag", "noindex, nofollow");
  response.setHeader("X-Content-Type-Options", "nosniff");
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(
      new URL(request.url ?? "/", "http://localhost").pathname,
    );
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (
    !pathname.startsWith("/") ||
    pathname.includes("//") ||
    /[%\\\0]/.test(pathname) ||
    pathname.split("/").some((piece) => piece.startsWith("."))
  ) {
    response.writeHead(404).end();
    return;
  }

  let file = join(root, pathname);
  const entry = await stat(file).catch(() => undefined);
  if (entry?.isDirectory() && !pathname.endsWith("/")) {
    response.writeHead(308, { Location: encodeURI(pathname + "/") }).end();
    return;
  }
  if (entry?.isDirectory()) file = join(file, "index.html");
  const metadata = await stat(file).catch(() => undefined);
  const found = metadata?.isFile() ?? false;
  if (!found) file = join(root, "404.html");
  const size = found ? metadata?.size : (await stat(file)).size;
  response.writeHead(found ? 200 : 404, {
    "Content-Type": mimeTypes[extname(file)] ?? "application/octet-stream",
    ...(size === undefined ? {} : { "Content-Length": size }),
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file)
    .on("error", () => response.destroy())
    .pipe(response);
}).listen(port, host, () => console.log(`Prévia em http://${host}:${port}`));
