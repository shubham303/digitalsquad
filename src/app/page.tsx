import Script from "next/script";
import WebflowHeader from "@/components/home/WebflowHeader";
import WebflowFooter from "@/components/home/WebflowFooter";
import RawSection from "@/components/home/RawSection";

export const metadata = {
  title: "Digital Squad | Singapore Digital Marketing and AI Agency",
  description:
    "Digital Squad is an award-winning digital marketing agency in Singapore. Services include SEO, Google Ads, Social Media Marketing, AI development and consultancy.",
};

/**
 * Homepage — renders the original Webflow markup section-by-section verbatim,
 * styled entirely by the shared digitalsquad.webflow.shared CSS
 * (src/styles/webflow.css) so the page matches the live site pixel-for-pixel.
 *
 * Interactivity (mega-menu dropdowns, smooth scroll, strategy-form multi-select)
 * is provided by the vanilla-JS modules extracted into /public/js and loaded
 * below; GSAP powers the scroll/entrance animations from the original build.
 */
export default function HomePage() {
  return (
    <>
      <WebflowHeader />

      <main id="main">
        {/* 1 — Hero: rotating headline, founder headshot, floating case card */}
        <RawSection chunk="01-hero" />
        {/* 2 — Intro statement ("The next decade of growth…") */}
        <RawSection chunk="02-intro" />
        {/* 3 — Trusted-by logo marquee */}
        <RawSection chunk="03-logos" />
        {/* 4 — The Integrated Growth Agency (services carousel) */}
        <RawSection chunk="04-about" />
        {/* 5 — What makes us different (differentiator cards) */}
        <RawSection chunk="05-different" />
        {/* 6 — Fine-tuned project management process (4 steps) */}
        <RawSection chunk="06-process" />
        {/* 7 — Timeline (3 phases) */}
        <RawSection chunk="07-timeline" />
        {/* 8 — Measurable Marketing Excellence (stats) */}
        <RawSection chunk="08-stats" />
        {/* 9 — Explore our services */}
        <RawSection chunk="09-services" />
        {/* 10 — Testimonials */}
        <RawSection chunk="10-testimonials" />
        {/* 11 — Trusted brands + strategy contact form */}
        <RawSection chunk="11-trusted" />
        {/* 12 — Contact / discovery-call form */}
        <RawSection chunk="12-form" />
        {/* 13 — FAQ */}
        <RawSection chunk="13-faq" />
      </main>

      <WebflowFooter />

      {/* Original animation + UX libraries, loaded with defer for parity.
          strategy-form.js must run after the form markup is present. */}
      <Script
        src="https://cdn.prod.website-files.com/gsap/3.15.0/gsap.min.js"
        strategy="beforeInteractive"
      />
      <Script
        src="https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js"
        strategy="beforeInteractive"
      />
      <Script
        src="https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js"
        strategy="beforeInteractive"
      />
      <Script
        src="https://unpkg.com/lenis@1.2.3/dist/lenis.min.js"
        strategy="beforeInteractive"
      />

      {/* Section behaviour extracted from the original inline scripts */}
      <Script src="/js/about-cards.js" strategy="lazyOnload" />
      <Script src="/js/strategy-form.js" strategy="lazyOnload" />
      <Script src="/js/page-enhancements.js" strategy="lazyOnload" />
    </>
  );
}
