import { readHtml } from "@/lib/rawHtml";

/**
 * Homepage footer — renders the original Webflow footer markup (which carries
 * its own scoped `.dg-footer-*` CSS inline) verbatim.
 */
export default function WebflowFooter() {
  const footerHtml = readHtml("footer");
  return <div dangerouslySetInnerHTML={{ __html: footerHtml }} />;
}
