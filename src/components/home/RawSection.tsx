import { readHtml } from "@/lib/rawHtml";

/**
 * Renders a raw Webflow HTML section chunk. Each chunk is a `<section>` (or
 * wrapper) exported verbatim from the original site and styled entirely by the
 * shared digitalsquad.webflow.shared CSS — guaranteeing pixel-perfect parity.
 */
export default function RawSection({ chunk }: { chunk: string }) {
  const html = readHtml(chunk);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
