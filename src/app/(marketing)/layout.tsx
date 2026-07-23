import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * Layout for the (marketing) route group — the Tailwind-based migration pages
 * (about, services, blog, case-studies, contact, etc.). These keep the
 * hand-built Tailwind header/footer.
 *
 * The homepage (/) is rendered outside this group with the original Webflow
 * header/footer so it can be migrated to pixel-perfect parity independently.
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-red focus:px-4 focus:py-2 focus:text-cream-100"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
