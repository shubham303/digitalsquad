import fs from "fs";
import path from "path";

/**
 * Read a raw HTML chunk from src/data and return it as a string.
 *
 * These chunks are exported directly from the original Webflow site so that
 * the homepage renders pixel-for-pixel against the original 576KB
 * digitalsquad.webflow.shared CSS. Server-only.
 */
export function readHtml(chunk: string): string {
  const file = path.join(process.cwd(), "src", "data", "home", `${chunk}.html`);
  return fs.readFileSync(file, "utf8");
}
