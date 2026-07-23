import { readHtml } from "@/lib/rawHtml";

/**
 * Homepage header — renders the original Webflow navigation markup verbatim
 * (pixel-perfect against the Webflow CSS) and hydrates the mega-menu dropdown
 * behaviour via the extracted vanilla-JS module.
 *
 * This is intentionally separate from the Tailwind <Header /> used by other
 * routes so the homepage migration does not disturb them.
 */
export default function WebflowHeader() {
  const navHtml = readHtml("nav");
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: navHtml }} />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src="/js/nav-dropdown.js" defer />
    </>
  );
}
